import React, {Component} from 'react';
import {View, FlatList, TouchableOpacity, Modal} from 'react-native';
import {
  MasterView,
  Header,
  LeftActionType,
  AppIcon,
  AppText,
  IconType,
  Progressbar,
  logEvent,
  ANALYTICS,
} from '../shared';
import styles from './style';
import {
  HORIZONTALMARGIN,
  SF_PRO_DISPLAY,
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY_MEDIUM,
  SF_PRO_DISPLAY_SEMIBOLD,
  PRIMARY_COLOR,
  PRODUC_COLOR,
} from '../shared/AppTheme';
import Collapsible from 'react-native-collapsible';
import Service from '../../utilities/Service';
import moment from 'moment';

const displayProduct = 2;
export default class Orders extends Component {
  constructor(props) {
    super(props);
    this.state = {
      orders: [], //{id: 0, isOpen: true },{id: 1, isOpen: false},{id: 2, isOpen: false},{id: 3, isOpen: false}
      colapseDatePicker: true,
      isLoading: true,
      isCancel: false,
    };
    this.needHelp = this.needHelp.bind(this);
    this.onOtherPress = this.onOtherPress.bind(this);
    this.orderRenderItem = this.orderRenderItem.bind(this);
  }

  componentDidMount() {
    logEvent(ANALYTICS.OrderList, ANALYTICS.OrderList);
    this.orderList();
  }

  orderList() {
    Service.orderList().then((response) => {
      if (response.success) {
        var orders = [];
        response.data.map((order) => {
          if (order.order) orders.push(order);
        });
        this.setState({orders, isLoading: false, isCancel: false});
      }
    });
  }

  onOtherPress(item, index) {
    var orders = this.state.orders;
    orders[index].isOpen = true;
    this.setState({orders});
  }

  onViewLessPress(item, index) {
    var orders = this.state.orders;
    orders[index].isOpen = false;
    this.setState({orders});
  }

  needHelp(item) {
    this.props.navigation.push('NeedHelp', {order: item});
  }

  onCancelOrder(item) {
    if (!item.order.isCancelled && item.order.isDelivered) {
      var orderId = item.order._id;
      this.setState({isCancel: true}, () => {
        Service.cancelOrder({orderId}).then((response) => {
          if (response.success) {
            this.orderList();
          } else {
            this.setState({isCancel: false});
          }
        });
      });
    }
  }

  orderRenderItem({item, index}) {
    var order = item.order;
    var cartProduct = item.orderItems.map((orderItem, index) =>
      index < displayProduct
        ? `${orderItem.productId.name} (${orderItem.productId.unit}) x ${
            orderItem.quantity
          }${item.orderItems.length >= displayProduct ? ', ' : ' '}`
        : '',
    );
    return (
      <View style={styles.orderItem}>
        <View style={styles.ordertDetailTile}>
          <AppIcon
            iconType={IconType.materialCommunityIcons}
            name="toolbox-outline"
            color="#868686"
            size={22}
          />
          <View style={styles.orderLeftPanel}>
            <AppText fontType={SF_PRO_DISPLAY} style={styles.orderId}>
              Order ID #{order.id}
            </AppText>
            {item.isOpen ? (
              <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                placed {moment(order.createdAt).format('ddd Do MMM')}
              </AppText>
            ) : null}
          </View>
          <View>
            <AppText
              fontType={SF_PRO_DISPLAY_MEDIUM}
              style={styles.orderStatus}>
              {order.isCancelled
                ? 'Cancelled'
                : !order.isCancelled && !order.isDelivered
                ? 'In-transit'
                : !order.isCancelled && order.isDelivered
                ? 'Delivered'
                : 'Cancel'}
              {!item.isOpen ? ' 5th Dec' : ''}
            </AppText>
            {item.isOpen ? (
              <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                Thu 5th Dec
              </AppText>
            ) : null}
          </View>
        </View>
        <View style={styles.divider} />
        {!item.isOpen ? (
          <View style={styles.orderDetaile}>
            <View style={styles.ItemList}>
              <AppText
                fontType={SF_PRO_DISPLAY}
                style={[styles.prdName, {lineHeight: 24, fontSize: 16}]}>
                {cartProduct}
                {item.orderItems.length > displayProduct ? (
                  <TouchableOpacity
                    style={styles.otherContainer}
                    onPress={() => {
                      this.onOtherPress(item, index);
                    }}>
                    <AppText style={styles.others}>
                      +{item.orderItems.length - displayProduct} others
                    </AppText>
                  </TouchableOpacity>
                ) : null}
              </AppText>
            </View>

            <View style={styles.paymentStatus}>
              <AppText
                fontType={SF_PRO_DISPLAY}
                style={[
                  styles.prdName,
                  styles.sunTotal,
                  {marginBottom: 4, marginTop: 2},
                ]}>
                ₹ {parseInt(order.amountTotal)}
              </AppText>
              <AppText
                fontType={SF_PRO_DISPLAY_MEDIUM}
                style={styles.paumentStatusTxt}>
                {order.paymentId.type != 'cod' ? 'Paid' : 'Pay on delivery'}
              </AppText>
            </View>
          </View>
        ) : null}
        <Collapsible collapsed={!item.isOpen}>
          <View style={styles.orderItemList}>
            <View>
              {item.orderItems.map((orderItem) => {
                return (
                  <View style={styles.orderItemInnerList}>
                    <AppText
                      fontType={SF_PRO_DISPLAY}
                      style={[styles.prdName, {flex: 1}]}>
                      {orderItem.productId.name} ({orderItem.productId.unit}) x{' '}
                      {orderItem.quantity}
                    </AppText>
                    <AppText fontType={SF_PRO_DISPLAY} style={styles.prdName}>
                      {!orderItem.productId.isFraction
                        ? `₹ ${
                            parseInt(orderItem.productId.priceDiscounted) *
                            parseInt(orderItem.quantity)
                          }`
                        : `₹ ${
                            parseInt(orderItem.productId.priceDiscounted) *
                            parseInt(orderItem.purchasedQuantity)
                          }`}
                    </AppText>
                  </View>
                );
              })}
              <View style={styles.orderItemInnerList}>
                <AppText
                  fontType={SF_PRO_DISPLAY_SEMIBOLD}
                  style={[styles.prdName, styles.sunTotal]}>
                  Subtotal
                </AppText>
                <AppText
                  fontType={SF_PRO_DISPLAY_SEMIBOLD}
                  style={[styles.prdName, styles.sunTotal]}>
                  ₹ {order.amountTotal}
                </AppText>
              </View>

              <View style={styles.orderItemInnerList}>
                <AppText
                  fontType={SF_PRO_DISPLAY_SEMIBOLD}
                  style={[styles.prdName, styles.discount]}>
                  Discount
                </AppText>
                <AppText
                  fontType={SF_PRO_DISPLAY}
                  style={[styles.prdName, styles.discount]}>
                  {' '}
                  ₹ {order.cartrequest.couponDiscount}
                </AppText>
              </View>

              <View style={styles.orderItemInnerList}>
                <AppText
                  fontType={SF_PRO_DISPLAY_SEMIBOLD}
                  style={[styles.prdName, styles.discount]}>
                  Delivery fee
                </AppText>
                <AppText
                  fontType={SF_PRO_DISPLAY}
                  style={[styles.prdName, styles.discount]}>
                  {' '}
                  ₹ {order.cartrequest.deliveries}
                </AppText>
              </View>

              <View style={styles.orderItemInnerList}>
                <AppText
                  fontType={SF_PRO_DISPLAY_SEMIBOLD}
                  style={[styles.prdName, styles.total]}>
                  Total
                </AppText>
                <AppText
                  fontType={SF_PRO_DISPLAY_SEMIBOLD}
                  style={[styles.prdName, styles.total]}>
                  ₹ {order.cartrequest.total}
                </AppText>
              </View>
            </View>
            <View style={styles.rightPriceContainer}></View>
          </View>
          <View style={styles.reverdPointContainer}>
            <AppText
              fontType={SF_PRO_DISPLAY_MEDIUM}
              style={styles.rewardPointTxt}>
              Reward Points Used
            </AppText>
            <AppText
              fontType={SF_PRO_DISPLAY_MEDIUM}
              style={styles.rewardPointTxt}>
              ₹ 1250
            </AppText>
          </View>
          <TouchableOpacity
            onPress={() => {
              this.onViewLessPress(item, index);
            }}>
            <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.viewLess}>
              view less
            </AppText>
          </TouchableOpacity>
        </Collapsible>
        <View style={styles.helpOrderStatusContainer}>
          <TouchableOpacity onPress={() => this.needHelp(item)}>
            <AppText fontType={SF_PRO_DISPLAY_SEMIBOLD} style={styles.help}>
              Need help?
            </AppText>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => this.onCancelOrder(item)}>
            <AppText
              fontType={SF_PRO_DISPLAY_SEMIBOLD}
              style={styles.orderFinalStatus}>
              {order.isCancelled
                ? 'Cancelled'
                : !order.isCancelled && order.isDelivered
                ? 'Re-order'
                : 'Cancel'}
            </AppText>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  render() {
    return (
      <MasterView>
        <Header
          title="Orders"
          headerTitle={styles.headerTitle}
          leftAction={LeftActionType.back}
          navigation={this.props.navigation}
        />
        {this.state.isLoading ? (
          <View style={styles.progrssBar}>
            <Progressbar color={PRIMARY_COLOR} size="small" />
          </View>
        ) : (
          <View style={styles.container}>
            <FlatList
              data={this.state.orders}
              showsVerticalScrollIndicator={false}
              renderItem={this.orderRenderItem}
              keyExtractor={(item) =>
                item.order ? item.order._id.toString() : 0
              }
            />
          </View>
        )}
        <Modal
          animationType={'fade'}
          transparent={true}
          visible={this.state.isCancel}>
          <View style={styles.outerContainer}>
            <View style={styles.progressContainer}>
              <Progressbar color={PRODUC_COLOR} />
            </View>
          </View>
        </Modal>
      </MasterView>
    );
  }
}
