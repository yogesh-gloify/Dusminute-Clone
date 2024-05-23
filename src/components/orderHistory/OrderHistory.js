import moment from 'moment';
import React, {Component} from 'react';
import {
  AppState,
  DeviceEventEmitter,
  FlatList,
  Image,
  Modal,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import Popover from 'react-native-popover-view';
import Slider from 'react-native-slider';
import SubTime from '../../images/icons/subTime.svg';
import {
  clearAsync,
  getUser,
  setCart,
  setUser,
} from '../../utilities/AppStorage';
import Service, {enums} from '../../utilities/Service';
import {
  ANALYTICS,
  AppIcon,
  AppText,
  CART_CHANGE,
  COMMUNITY_CHANGE,
  CustomAlert,
  Header,
  IconType,
  LeftActionType,
  MasterView,
  Progressbar,
  RightActionType,
  logEvent,
} from '../shared';
import {
  HORIZONTALMARGIN,
  PRIMARY_COLOR,
  PRODUC_COLOR,
  SECONDRY_COLOR,
  SF_PRO_DISPLAY,
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY_MEDIUM,
  SF_PRO_DISPLAY_SEMIBOLD,
} from '../shared/AppTheme';
import styles from './../profile/style';

import {Rating} from '@kolking/react-native-rating';
import Collapsible from 'react-native-collapsible';
import withContext from '../hocs/withContext';
import style from '../shared/header/style';
import {
  DateTitle,
  GroceryBadge,
  ModifiedOrderStmt,
  NoOrderCard,
  ServiceBadge,
  SortTitles,
  SubBadge,
  VacationCard,
} from './HistoryComponent';

var displayProduct = 2;
var pageProps = {};

var show = true;
class Profile extends Component {
  constructor(props) {
    super(props);
    pageProps = props?.route.params;
    this.flatListRef = null;
    this.state = {
      user: {},
      isCancel: true,
      isCancelling: false,
      isOrderLoading: true,
      isServiceLoading: true,
      errorDialog: false,
      isLoadingOrder: false,
      oderHistory: [],
      alertVisible: false,
      selectedOrder: {},
      perPage: 5,
      loaded: true,
      alertMarketVisible: false,
      page: 1,
      orderResponse: [],
      reorderDialog: false,
      serviceHistory: [],
      serviceResponse: [],
      currentServiceId: null,
      serviceDetailsVisible: false,
      walletBalance: 0,
      selectedOrderType: 1,
      initialBuffer: 1,
      ordersCounts: null,
      orderLimit: 5,
      initialFutureBuffer: 6,
    };
    this.needHelp = this.needHelp.bind(this);
    this.okButtonClick = this.okButtonClick.bind(this);
    this.cancelButtonClick = this.cancelButtonClick.bind(this);
    this.renderFotter = this.renderFotter.bind(this);
    this.renderServiceFotter = this.renderServiceFotter.bind(this);
    this.renderServiceItem = this.renderServiceItem.bind(this);
    this.renderItem = this.renderItem.bind(this);
    this.viewMoreServiceOder = this.viewMoreServiceOder.bind(this);
    this.viewMoreOder = this.viewMoreOder.bind(this);
    this.aboutUsPress = this.aboutUsPress.bind(this);
    this.handleAppStateChange = this.handleAppStateChange.bind(this);
    this.onEditPress = this.onEditPress.bind(this);
    this.errorOkClick = this.errorOkClick.bind(this);
    this.marketOrderCancel = this.marketOrderCancel.bind(this);
    this.marketOrderCancelConfirmation =
      this.marketOrderCancelConfirmation.bind(this);
    this.okButtonMarketClick = this.okButtonMarketClick.bind(this);
    this.cancelButtonMarketClick = this.cancelButtonMarketClick.bind(this);
    this.onSelectType = this.onSelectType.bind(this);
    this.renderRegularOrders = this.renderRegularOrders.bind(this);
    this.renderRetailsOrder = this.renderRetailsOrder.bind(this);
  }

  ratings(item) {
    if (item?.isDelivered) {
      return (
        <View style={{flexDirection: 'row'}}>
          {item?.customerRating <= 0 && (
            <View style={{overflow: 'hidden'}}>
              <TouchableOpacity
                onPress={() =>
                  this.props.navigation.navigate('Ratings', {
                    orderId: item?._id,
                  })
                }
                style={[style.dottedBorderColor('#565656')]}>
                <AppText
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={[styles.rateOrderText]}>
                  Rate the order
                </AppText>
              </TouchableOpacity>
            </View>
          )}

          <Rating
            touchColor={SECONDRY_COLOR}
            fillColor={SECONDRY_COLOR}
            size={15}
            rating={item?.customerRating || 0}
            baseColor={SECONDRY_COLOR}
            variant={'stars-outline'}
            disabled
            style={{marginLeft: 10}}
          />
        </View>
      );
    }
  }

  componentDidMount() {
    logEvent(ANALYTICS.Profile, ANALYTICS.Profile);
    this.getUserWallet();
    this.getUserOrder();
    this.getordersCount();
    this.initPage();

    this.changeCommunity = DeviceEventEmitter.addListener(
      COMMUNITY_CHANGE,
      this.onChangeCommunity.bind(this),
    );

    AppState.addEventListener('change', this.handleAppStateChange);
    this.focustPageListner = this.props.navigation.addListener('focus', () => {
      this.setState(
        {
          isOrderLoading: true,
        },
        () => {
          this.getUserWallet();
          this.getUserOrder();
          this.getordersCount();
          this.initPage();
        },
      );
    });
  }

  getordersCount() {
    Service.getordersCount().then((response) => {
      console.log('getordersCount', response);
      if (response.success) {
        this.setState({ordersCounts: response.data});
      }
    });
  }

  componentWillUnmount() {
    if (this.changeCommunity) this.changeCommunity.remove();
    AppState.removeEventListener('change', this.handleAppStateChange);
  }

  handleAppStateChange(nextAppState) {
    if (nextAppState === 'active') {
      this.initPage();
    }
  }

  initPage() {
    getUser().then((dbUser) => {
      if (dbUser != null) {
        var user = JSON.parse(dbUser);
        this.setState({user: user}, () => {
          this.getUserDetail();
        });
      }
    });
  }

  onChangeCommunity() {
    this.initPage();
  }

  getUserDetail() {
    var userId = this.state.user._id;
    Service.getUserDetail({userId}).then((response) => {
      if (response.success) {
        setUser(response.data.user);
      }
    });
  }

  getUserWallet() {
    Service.getUserWallet().then((response) => {
      console.log('userwalletsss', response);
      if (response.success) {
        this.setState({walletBalance: response.data});
      }
    });
  }

  getKey(object, value) {
    return Object.keys(object).find((key) => object[key] === value);
  }
  getUserOrder() {
    // this.setState({isCancelling: true});
    console.log('orderrrrrsshittt');
    // Service.getUserOrders().then((response)=>{

    // const page = 1;

    const bufferFuture = 60 * 60 * 1000 * 24 * this.state.initialFutureBuffer;
    const bufferPast = 60 * 60 * 1000 * 24 * this.state.initialBuffer;
    const past = Date.now() - bufferPast;
    const futuredate = Date.now() + bufferFuture;
    const pastDate = new Date(past);
    const futDate = new Date(futuredate);

    const upCommingDate = new Date(futDate); //to date
    // moment().add(7, 'days').format('MM/DD/YYYY'),
    const pastStartDate = new Date(pastDate); //fromdate

    console.log(
      'PAYLOADORDERHISTORY',
      this.state.orderLimit,
      upCommingDate,
      pastStartDate,
    );

    Service.orderListV3({
      upCommingDate,
      pastStartDate,
      type: this.state.selectedOrderType,
      limit: this.state.orderLimit,
    }).then((response) => {
      console.log('orderListDETAILLSS', response);
      if (response.success) {
        var oderHistory = response.data.orderdata;

        // if (this.state.selectedOrderType == 2) {

        // }
        // } else if (this.state.selectedOrderType == 3) {
        //   oderHistory = oderHistory.filter(function (obj) {
        //     return obj.dates.data.type === 'services';
        //   });
        // }

        console.log('oderHistoryTTTSSS', oderHistory);

        this.setState({
          oderHistory: oderHistory,
          orderResponse: response.data.datalen,
          isOrderLoading: false,
          isCancelling: false,
        });
      } else {
        this.setState({
          isOrderLoading: false,
          isCancelling: false,
          oderHistory: [],
        });
      }
    });

    Service.getServicesListByCategory().then((response) => {
      if (response.success) {
        var serviceHistory = response.data;
        this.setState({
          serviceHistory: serviceHistory.slice(0, this.state.perPage),
          serviceResponse: serviceHistory,
          isServiceLoading: false,
          isCancel: false,
        });
      } else {
        this.setState({isServiceLoading: false, isCancel: false});
      }
    });
  }

  loadMorePastOrders() {
    this.setState(
      {
        initialBuffer: this.state.initialBuffer + 7,
        orderLimit: this.state.orderLimit + 5,
        isOrderLoading: true,
      },
      () => this.getUserOrder(),
    );
  }

  loadMoreFutureOrders() {
    this.setState(
      {
        initialFutureBuffer: this.state.initialFutureBuffer + 7,
        orderLimit: this.state.orderLimit + 5,
        isOrderLoading: true,
      },
      () => this.getUserOrder(),
    );
  }

  onEditPress() {
    this.props.navigation.push('EditUser', {
      user: this.state.user,
      screen: 'Profile',
    });
  }

  viewMoreOder() {
    // this.props.navigation.push("Orders");
    this.setState(
      {
        page: this.state.page + 1,
      },
      () => this.getUserOrder(),
    );
  }

  viewMoreServiceOder() {
    // this.props.navigation.push("Orders");
    this.setState({
      page: this.state.page + 1,
      serviceHistory: this.state.serviceResponse.slice(
        0,
        (this.state.page + 1) * this.state.perPage,
      ),
    });
  }

  goRefer() {
    this.props.navigation.push('ReferScreen');
  }

  goHelpCenter() {
    this.props.navigation.push('HelpCenter');
  }
  goWalletScreen() {
    this.props.navigation.push('Wallet', {
      walletBalance: this.state.walletBalance,
    });
  }
  goSubscriptionScreen() {
    this.props.navigation.push('Subscription');
  }
  goOldServiceOrders() {
    this.props.navigation.push('OldServiceOrders');
  }
  needHelp(item) {
    this.props.navigation.push('NeedHelp', {order: item});
  }

  logout() {
    clearAsync();
    // this.props.navigation.replace("SignIn");
    this.props.navigation.reset({
      routes: [{name: 'SignIn'}],
    });
  }

  cancelOrder(item) {
    // cancel and reOrder
    if (item.isCancelled || item.isDelivered) {
      this.setState({reorderDialog: true, selectedOrder: item});
    } else {
      this.setState({selectedOrder: item, alertVisible: true});
    }
  }

  aboutUsPress() {
    this.props.navigation.push('AboutUs');
  }

  marketOrderCancelConfirmation(item) {
    if (item.isCancelled || item.isDelivered) {
      this.setState({reorderDialog: true, selectedOrder: item});
    } else {
      this.setState({selectedOrder: item, alertMarketVisible: true});
    }
  }

  marketOrderCancel(item) {
    if (!item.isCancelled) {
      this.setState({isCancel: true}, () => {
        let orderId;
        orderId = item._id;
        Service.marketCancel({orderId}).then((response) => {
          if (response.success) {
            // this.setState({ isCancel: false });
            this.getUserOrder();
          } else {
            // this.setState({ isCancel: false });

            this.getUserOrder();
          }
        });
      });
    }
  }
  cancelOrderConfirm(item) {
    if (!item.isCancelled) {
      this.setState({isCancelling: true}, () => {
        let orderId;
        if (item._id === undefined) {
          orderId = item.orderData.id;
          Service.serviceOrderCancel({orderId}).then((response) => {
            console.log('serviceOrderCancelres', response);
            if (response.success) {
              // this.setState({isCancel: false});

              this.getUserOrder();
            } else {
              // this.setState({isCancelling: false});
              // alert(
              //   'Looks like we are unable to cancel this order at the moment. Kindly raise a ticket through "Need Help" & our support team would be able to assist you.',
              // );
              this.setState({errorDialog: true});
              this.getUserOrder();
            }
          });
        } else {
          orderId = item._id;
          Service.cancelOrder({orderId}).then((response) => {
            console.log('cancelorderressss', response);
            if (response == null) {
              alert('something went wrong');
              this.setState({isCancelling: false});
            }
            if (response.success) {
              // this.setState({isCancel: true});
              this.getUserOrder();
            } else {
              // this.setState({isCancel: true});

              this.getUserOrder();
            }
          });
        }
      });
    }
  }

  reOrderCancelClick() {
    this.setState({reorderDialog: false});
  }
  errorOkClick() {
    this.setState({errorDialog: false});
  }
  reOrderokClick() {
    // Service.reOrderProduct()
    const productIds = Object.keys(
      this.state.selectedOrder.cartrequest.items,
    ).map((i) => Number(i));

    const params = {
      storeId: this.state.user.communityId._id.toString(),
      products: productIds,
    };
    var initialcart = {...this.state.selectedOrder.cartrequest};
    let data = Object.keys(this.state.selectedOrder.cartrequest.items).map(
      (i) => Number(i),
    );

    Service.reOrderProduct(params).then((res) => {
      data.map((d) => {
        let prdData = res.data.filter((i) => i._id === d);
        if (prdData[0]) {
          initialcart.items[d].product = prdData[0];
        } else {
          delete initialcart.items[d];
        }
      });
      setCart(initialcart);
      this.setState({reorderDialog: false}, () => {
        this.cartChange();
        this.props.navigation.push('Cart');
      });
    });
  }

  cartChange() {
    DeviceEventEmitter.emit(CART_CHANGE);
  }

  okButtonClick() {
    this.setState({alertVisible: false}, () => {
      this.cancelOrderConfirm(this.state.selectedOrder);
    });
  }

  okButtonMarketClick() {
    this.setState({alertMarketVisible: false}, () => {
      this.marketOrderCancel(this.state.selectedOrder);
    });
  }
  cancelButtonClick() {
    this.setState({alertVisible: false});
  }
  cancelButtonMarketClick() {
    this.setState({alertMarketVisible: false});
  }
  onOtherPress(item, index, masterIndex) {
    console.log('ffff', item, index, masterIndex);
    this.setState({isLoadingOrder: true});
    var oderHistory = this.state.oderHistory;
    oderHistory[masterIndex].data[index].isOpen = true;

    this.setState({oderHistory}, () => {
      this.setState({isLoadingOrder: false});
    });
  }

  onViewLessPress(item, index, masterIndex) {
    this.setState({isLoadingOrder: true});
    var oderHistory = this.state.oderHistory;
    oderHistory[masterIndex].data[index].isOpen = false;
    this.setState({oderHistory}, () => {
      this.setState({isLoadingOrder: false});
    });
  }

  renderFotter() {
    return (
      <TouchableOpacity
        style={styles.orderFotterView}
        onPress={this.viewMoreOder}>
        <AppText fontType={SF_PRO_DISPLAY} style={styles.viewMore}>
          view more orders
        </AppText>
      </TouchableOpacity>
    );
  }

  renderServiceFotter() {
    return (
      <TouchableOpacity
        style={styles.orderFotterView}
        onPress={this.viewMoreServiceOder}>
        <AppText fontType={SF_PRO_DISPLAY} style={styles.viewMore}>
          view more services
        </AppText>
      </TouchableOpacity>
    );
  }

  getExpectedDelivery(procurement) {
    Service.getExpectedDelivery((response) => {
      // console.log('response', response);
    }).catch((e) => {
      console.log('expected delivery error', e);
    });
  }

  renderItem({item, index}) {
    const masterIndex = index;
    console.log('mastessssrIndex', item);
    show = true;

    return (
      <>
        {this.state.selectedOrderType == 1 ||
        this.state.selectedOrderType == 4 ? (
          <DateTitle date={item.dates} />
        ) : null}
        {item.data.length > 0 ? (
          item.data.map((item, index) =>
            this.renderRegularOrders(item, index, masterIndex),
          )
        ) : (
          <>
            {this.state.selectedOrderType == 1 ||
            this.state.selectedOrderType == 4 ? (
              <>{item.isVacation ? <VacationCard /> : <NoOrderCard />}</>
            ) : null}
          </>
        )}
      </>
    );
  }

  renderRegularOrders(item, index, masterIndex) {
    console.log('itemssss', item);

    if (
      this.state.selectedOrderType == 1 ||
      this.state.selectedOrderType == 3
    ) {
      if (item.type === 'services') {
        let partnerStatus = false;
        if (item.orderShipment?.filter((i) => i.statusCode === 2).length !== 0)
          partnerStatus = true;
        let completedStatus = false;
        if (item.orderShipment?.filter((i) => i.statusCode === 3).length !== 0)
          completedStatus = true;
        if (!item.cartrequest) {
          return (
            <View style={styles.orderContainer}>
              <View style={styles.ordertDetailTile}>
                <AppIcon
                  iconType={IconType.materialCommunityIcons}
                  name="toolbox-outline"
                  color="#868686"
                  size={22}
                />
                <AppText fontType={SF_PRO_DISPLAY} style={styles.orderId}>
                  Order ID #{item.orderData.id}
                </AppText>
                <AppText
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={{
                    color: this.getColorByStatus(item.orderData.statusCode),
                  }}>
                  {this.getValueByKey(
                    enums.statusEnum,
                    `${item.orderData.statusCode}`,
                  )}
                </AppText>
              </View>

              {item.isOpen ? (
                this.renderDetailsView(item, index, masterIndex)
              ) : (
                <>
                  <View style={styles.orderStatusContainer}>
                    <View>
                      <AppText
                        fontType={SF_PRO_DISPLAY}
                        style={styles.serviceOrder}>
                        Ordered
                      </AppText>
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                        {moment(item.orderData.createdAt).format(
                          'DD MMM, hh:mm a',
                        )}
                      </AppText>
                    </View>
                    <View style={styles.statusCenterContainer}></View>
                    <View style={styles.rightContainer}>
                      <AppText
                        fontType={SF_PRO_DISPLAY}
                        style={styles.serviceOrder}>
                        Rs. {item.orderData.amountTotal}
                      </AppText>
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                        {item.orderData.isPaid ? 'Paid' : 'Pay on delivery'}
                      </AppText>
                    </View>
                  </View>
                  <View style={[styles.divider]} />
                  <View
                    style={[
                      {
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        marginTop: 8,
                      },
                    ]}>
                    <View style={styles.orderDetaile}>
                      <View style={styles.ItemList}>
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={styles.serviceOrder}>
                          Total services: {item.orderData.itemsCount}
                        </AppText>
                      </View>
                    </View>
                  </View>
                  <View style={styles.viewDetails}>
                    <AppText
                      onPress={() => {
                        this.setState({
                          serviceDetailsVisible: true,
                          currentServiceId: item.orderData.id,
                        });
                        var servicehistory = this.state.oderHistory;
                        servicehistory[masterIndex].data[index].isOpen = true;
                        this.setState({servicehistory});
                      }}
                      fontType={SF_PRO_DISPLAY_MEDIUM}
                      style={{
                        ...styles.serviceViewDetails,
                        fontSize: 16,
                        marginTop: 20,
                      }}>
                      <Image
                        style={{height: 18, width: 18}}
                        source={require('../../../assets/plus.png')}
                        resizeMode="contain"
                      />
                      View Details
                    </AppText>
                  </View>
                </>
              )}
              <View style={styles.helpCancelContainer}>
                <TouchableOpacity onPress={() => this.needHelp(item)}>
                  <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.help}>
                    Need help?
                  </AppText>
                </TouchableOpacity>
                <View style={styles.centerBadge}>
                  <ServiceBadge />
                </View>

                {partnerStatus ? (
                  <AppText
                    fontType={SF_PRO_DISPLAY_BOLD}
                    style={[
                      styles.cancel,
                      {
                        color: this.getCancelColorByStatus(2),
                      },
                    ]}>
                    Partner Assigned
                  </AppText>
                ) : completedStatus ? (
                  <AppText
                    fontType={SF_PRO_DISPLAY_BOLD}
                    style={[
                      styles.cancel,
                      {
                        color: this.getCancelColorByStatus(3),
                      },
                    ]}></AppText>
                ) : (
                  <TouchableOpacity
                    onPress={() =>
                      item.orderData.statusCode === 2
                        ? {}
                        : this.cancelOrder(item)
                    }>
                    <AppText
                      fontType={SF_PRO_DISPLAY_BOLD}
                      style={[
                        styles.cancel,
                        {
                          color: this.getCancelColorByStatus(
                            item.orderData.statusCode,
                          ),
                        },
                      ]}>
                      {item.orderData.statusCode === 1 ? 'Cancel' : ''}
                    </AppText>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          );
        }
      }
    }
    if (
      this.state.selectedOrderType == 1 ||
      this.state.selectedOrderType == 2
    ) {
      var order = item; //item.order;
      if (item.orderType !== undefined) {
        if (this.state.selectedOrderType == 1) {
          console.log('ALLGROCERRRR', item);
          if (item.orderType === 'retail') {
            var perishability =
              item.nonPerishableId && item.perishableId
                ? 'Both'
                : item.nonPerishableId
                ? 'nonPerishableId'
                : 'perishableId';
            var cartPerishability =
              item.nonPerishableId && item.perishableId
                ? 'Both'
                : item.nonPerishableId
                ? 'nonPerishable'
                : 'perishable';

            if (perishability === 'Both') {
              let statusArr = [];

              statusArr.push(
                this.getKeyByStatus(
                  item['nonPerishableId'].orderStatus.toLowerCase(),
                ),
              );
              statusArr.push(
                this.getKeyByStatus(
                  item['perishableId'].orderStatus.toLowerCase(),
                ),
              );
              let finalStatus = 0;
              finalStatus = Math.min(...statusArr);
              return (
                <View style={styles.orderContainer}>
                  <View style={styles.ordertDetailTile}>
                    <AppIcon
                      iconType={IconType.materialCommunityIcons}
                      name="toolbox-outline"
                      color="#868686"
                      size={25}
                    />
                    <AppText fontType={SF_PRO_DISPLAY} style={styles.orderId}>
                      Order ID:
                      <AppText fontType={SF_PRO_DISPLAY} style={{fontSize: 15}}>
                        {' '}
                        #{item.id}
                      </AppText>
                    </AppText>

                    <AppText
                      fontType={SF_PRO_DISPLAY_MEDIUM}
                      style={styles.orderStatus}>
                      {this.getValueByKeyOrder(finalStatus).toLowerCase() ===
                      'cancelled' ? (
                        <AppText
                          style={{...styles.orderStatus, color: '#D3455B'}}
                          fontType={SF_PRO_DISPLAY_MEDIUM}>
                          {this.getValueByKeyOrder(finalStatus)}
                        </AppText>
                      ) : (
                        <AppText
                          style={styles.orderStatus}
                          fontType={SF_PRO_DISPLAY_MEDIUM}>
                          {this.getValueByKeyOrder(finalStatus)}
                        </AppText>
                      )}
                    </AppText>
                  </View>
                  <View style={[styles.orderStatusContainer]}>
                    <View>
                      {this.getValueByKeyOrder(finalStatus).toLowerCase() !==
                      'cancelled' ? (
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={styles.ordered}>
                          Ordered
                        </AppText>
                      ) : null}
                    </View>
                    <View style={[styles.statusOrderSlideCenterContainer]}>
                      {this.getValueByKeyOrder(finalStatus).toLowerCase() ===
                      'cancelled' ? (
                        <></>
                      ) : (
                        <Slider
                          style={{
                            width: '90%',
                            height: 10,
                            marginHorizontal: '5%',
                          }}
                          minimumValue={0}
                          // {"1": "Under Process", "2": "Partner Assigned", "3": "Completed", "4": "Canceled"}
                          value={
                            // item['nonPerishableId'].orderStatus.toLowerCase() ===
                            // 'under process'
                            //   ? 1
                            //   : item[
                            //       'nonPerishableId'
                            //     ].orderStatus.toLowerCase() === 'completed'
                            //   ? 2
                            //   : 1
                            this.getValueByKeyOrder(
                              finalStatus,
                            ).toLowerCase() === 'under process'
                              ? 1
                              : this.getValueByKeyOrder(
                                  finalStatus,
                                ).toLowerCase() === 'completed'
                              ? 2
                              : 1
                          }
                          maximumValue={2}
                          disabled={true}
                          minimumTrackTintColor={SECONDRY_COLOR}
                          thumbTintColor={SECONDRY_COLOR}
                          maximumTrackTintColor="#d8d8d8"
                          thumbStyle={{height: 8, width: 8}}
                        />
                      )}
                    </View>
                    <View style={styles.rightContainer}>
                      {this.getValueByKeyOrder(finalStatus).toLowerCase() !==
                      'cancelled' ? (
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={styles.ordered}>
                          Expected
                        </AppText>
                      ) : null}
                    </View>
                  </View>

                  {item.isDelivered || item.isCancelled ? (
                    <View
                      style={[
                        styles.orderStatusContainer,
                        {justifyContent: 'space-between', marginTop: 0},
                      ]}>
                      <View>
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={{fontSize: 13.5}}>
                          Placed on
                        </AppText>
                        <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                          {moment(item.createdAt).format('DD MMM, hh:mm a')}
                        </AppText>
                      </View>

                      <View style={styles.rightContainer}>
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={{fontSize: 13.5}}>
                          on{' '}
                          <AppText style={{fontSize: 14}}>
                            {moment(
                              item['nonPerishableId'].shipmentDeliveryDate,
                            ).format('DD MMM, hh:mm a') === 'Invalid date'
                              ? item['nonPerishableId'].shipmentDeliveryDate
                              : moment(
                                  item['nonPerishableId'].shipmentDeliveryDate,
                                )
                                  .format('DD MMM, hh:mm a')
                                  .substr(0, 6)}
                          </AppText>
                        </AppText>
                        <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                          {moment(
                            item['nonPerishableId'].shipmentDeliveryDate,
                          ).format('DD MMM, hh:mm a') === 'Invalid date'
                            ? item['nonPerishableId'].shipmentDeliveryDate
                            : moment(
                                item['nonPerishableId'].shipmentDeliveryDate,
                              )
                                .format('DD MMM, hh:mm a')
                                .substr(9, 16)}
                        </AppText>
                      </View>
                    </View>
                  ) : (
                    <View
                      style={[
                        styles.orderStatusContainer,
                        {justifyContent: 'space-between', marginTop: 0},
                      ]}>
                      <View>
                        <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                          {moment(item.createdAt).format('DD MMM, hh:mm a')}
                        </AppText>
                      </View>

                      <View style={styles.rightContainer}>
                        <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                          {moment(
                            item['perishableId'].shipmentDeliveryDate,
                          ).format('DD MMM, hh:mm a') === 'Invalid date'
                            ? item['perishableId'].shipmentDeliveryDate
                            : moment(
                                item['perishableId'].shipmentDeliveryDate,
                              ).format('DD MMM, hh:mm a')}
                        </AppText>
                      </View>
                    </View>
                  )}
                  <View style={styles.divider} />
                  {!item.isOpen ? (
                    <View>
                      <View
                        style={[
                          {
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            marginTop: 8,
                          },
                        ]}>
                        <View style={styles.orderDetaile}>
                          <View style={styles.ItemList}>
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={styles.serviceOrder}>
                              Total items:{' '}
                              {item['nonPerishableId'].cartItem.length +
                                item['perishableId'].cartItem.length}
                            </AppText>
                          </View>
                        </View>
                        <View style={styles.rightContainer2}>
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={{fontSize: 16}}>
                            Rs. {item.amountTotal}
                          </AppText>
                          {item.isCancelled ? (
                            <View style={styles.refundStyle}>
                              <Image
                                style={styles.rotateImage}
                                source={require('../../../assets/rotate.png')}
                                resizeMode="contain"
                                size={22}
                              />
                              <AppText
                                fontType={SF_PRO_DISPLAY}
                                style={{fontSize: 14, fontWeight: 'bold'}}>
                                Refunded
                              </AppText>
                            </View>
                          ) : (
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={{
                                fontSize: 16,
                                paddingHorizontal: 3.8,
                                fontWeight: 'bold',
                              }}>
                              Paid
                            </AppText>
                          )}
                        </View>
                      </View>
                      <View style={styles.viewDetails}>
                        <TouchableOpacity
                          onPress={() => {
                            this.onOtherPress(item, index, masterIndex);
                          }}>
                          <AppText
                            fontType={SF_PRO_DISPLAY_MEDIUM}
                            style={{
                              ...styles.serviceViewDetails,
                              fontSize: 16,
                            }}>
                            <Image
                              style={{height: 18, width: 18}}
                              source={require('../../../assets/plus.png')}
                              resizeMode="contain"
                            />{' '}
                            View Details
                          </AppText>
                        </TouchableOpacity>
                        {this.ratings(item)}
                      </View>
                    </View>
                  ) : null}
                  {this.state.isLoadingOrder ? (
                    <View
                      style={{
                        ...styles.progrssBar,
                        backgroundColor: 'tranparent',
                      }}>
                      <Progressbar color={PRIMARY_COLOR} size="small" />
                    </View>
                  ) : (
                    <Collapsible collapsed={!item.isOpen}>
                      <View style={styles.orderItemList}>
                        {item.cartrequest &&
                          item.cartrequest['nonPerishable'] && (
                            <View style={styles.shipmentContainer}>
                              <AppText
                                style={[
                                  styles.orderStatusContainer,
                                  {marginTop: 0, paddingHorizontal: 0},
                                ]}
                                fontType={SF_PRO_DISPLAY}>
                                {/* Shipment 1 of {item.nonPerishableId && !item.perishableId ? '1' : '2'} */}
                                Shipment 1 of 2
                              </AppText>

                              {item.isCancelled ? (
                                <AppText
                                  style={[
                                    styles.orderStatusContainer,
                                    {marginTop: 0, paddingHorizontal: 0},
                                  ]}
                                  // style={{...styles.orderStatus, color: '#D3455B'}}
                                  fontType={SF_PRO_DISPLAY_MEDIUM}>
                                  {item['nonPerishableId'].orderStatus}
                                </AppText>
                              ) : item.isDelivered ? (
                                <AppText
                                  style={[
                                    styles.orderStatus,
                                    {
                                      marginTop: 0,
                                      paddingHorizontal: 0,
                                      color: '#1AAE9F',
                                    },
                                  ]}
                                  fontType={SF_PRO_DISPLAY_MEDIUM}>
                                  {item['nonPerishableId'].orderStatus}
                                  {'\n'}
                                  <AppText
                                    fontType={SF_PRO_DISPLAY}
                                    style={styles.date}>
                                    {moment(
                                      item[perishability]?.shipmentDeliveryDate,
                                    ).format('DD MMM, hh:mm a') ===
                                    'Invalid date'
                                      ? item[perishability]
                                          ?.shipmentDeliveryDate
                                      : moment(
                                          item[perishability]
                                            ?.shipmentDeliveryDate,
                                        ).format('DD MMM, hh:mm a')}
                                  </AppText>
                                </AppText>
                              ) : (
                                <AppText
                                  style={[
                                    styles.orderStatus,
                                    {marginTop: 0, paddingHorizontal: 0},
                                  ]}
                                  fontType={SF_PRO_DISPLAY_MEDIUM}>
                                  {item['nonPerishableId'].orderStatus}
                                  {'\n'}
                                  <AppText
                                    fontType={SF_PRO_DISPLAY}
                                    style={styles.date}>
                                    {moment(
                                      item['nonPerishableId']
                                        .shipmentDeliveryDate,
                                    ).format('DD MMM, hh:mm a') ===
                                    'Invalid date'
                                      ? item['nonPerishableId']
                                          .shipmentDeliveryDate
                                      : moment(
                                          item['nonPerishableId']
                                            .shipmentDeliveryDate,
                                        ).format('DD MMM, hh:mm a')}
                                  </AppText>
                                </AppText>
                              )}
                            </View>
                          )}

                        <View>
                          {item.cartrequest['nonPerishable'].cartItem.map(
                            (prd, index) => {
                              console.log('PRDDD###', prd);
                              return (
                                <View
                                  style={{
                                    ...styles.orderStatusContainer,

                                    flex: 1,
                                    paddingHorizontal: 0,
                                    flexDirection: 'row',
                                    justifyContent: 'space-between',
                                  }}>
                                  {item.isCancelled ? (
                                    <Image
                                      style={{height: 30, width: 30}}
                                      source={require('../../../assets/cancelled.png')}
                                      resizeMode="contain"
                                    />
                                  ) : prd.status.toLowerCase() === 'pending' ? (
                                    <Image
                                      style={{height: 30, width: 30}}
                                      source={require('../../../assets/pending.png')}
                                      resizeMode="contain"
                                    />
                                  ) : prd.status.toLowerCase() ===
                                      'out for delivery' ||
                                    prd.status.toLowerCase() === 'completed' ? (
                                    <Image
                                      style={{height: 30, width: 30}}
                                      source={require('../../../assets/delivered.png')}
                                      resizeMode="contain"
                                    />
                                  ) : (
                                    <Image
                                      style={{height: 30, width: 30}}
                                      source={require('../../../assets/tick.png')}
                                      resizeMode="contain"
                                    />
                                  )}

                                  <AppText
                                    fontType={SF_PRO_DISPLAY}
                                    style={{
                                      fontSize: 14,
                                      width: '45%',
                                    }}>
                                    {prd.brand}-{prd.name}
                                    {'\n'}
                                    <AppText
                                      fontType={SF_PRO_DISPLAY}
                                      style={{
                                        fontSize: 14,
                                      }}>
                                      <AppText
                                        style={{
                                          fontSize: 14,
                                        }}>
                                        {prd.unit}
                                      </AppText>
                                    </AppText>
                                  </AppText>

                                  <AppText
                                    fontType={SF_PRO_DISPLAY}
                                    style={{
                                      fontSize: 14,
                                      width: '16%',
                                      marginHorizontal: '4.5%',
                                    }}>
                                    x{prd.count}
                                  </AppText>

                                  <AppText
                                    fontType={SF_PRO_DISPLAY}
                                    style={{
                                      fontSize: 14,
                                      width: '30%',
                                      justifyContent: 'flex-end',
                                    }}>
                                    Rs. {+prd.totalAmount.toFixed(2)}
                                  </AppText>
                                </View>
                              );
                            },
                          )}
                          <View style={styles.divider} />
                          {/* Perishable items */}
                          {item.cartrequest &&
                            item.cartrequest['perishable'] && (
                              <View
                                style={{
                                  ...styles.shipmentContainer,
                                  marginTop: 8,
                                }}>
                                <AppText
                                  style={[
                                    styles.orderStatusContainer,
                                    {marginTop: 0, paddingHorizontal: 0},
                                  ]}
                                  fontType={SF_PRO_DISPLAY}>
                                  {/* Shipment 1 of {item.nonPerishableId && !item.perishableId ? '1' : '2'} */}
                                  Shipment 2 of 2
                                </AppText>

                                {item.isCancelled ? (
                                  <AppText
                                    style={[
                                      styles.orderStatusContainer,
                                      {marginTop: 0, paddingHorizontal: 0},
                                    ]}
                                    // style={{...styles.orderStatus, color: '#D3455B'}}
                                    fontType={SF_PRO_DISPLAY_MEDIUM}>
                                    {item['perishableId'].orderStatus}
                                  </AppText>
                                ) : item.isDelivered ? (
                                  <AppText
                                    style={[
                                      styles.orderStatus,
                                      {
                                        marginTop: 0,
                                        paddingHorizontal: 0,
                                        color: '#1AAE9F',
                                      },
                                    ]}
                                    fontType={SF_PRO_DISPLAY_MEDIUM}>
                                    {item['perishableId'].orderStatus}
                                    {'\n'}
                                    <AppText
                                      fontType={SF_PRO_DISPLAY}
                                      style={styles.date}>
                                      {moment(
                                        item['perishableId']
                                          .shipmentDeliveryDate,
                                      ).format('DD MMM, hh:mm a') ===
                                      'Invalid date'
                                        ? item['perishableId']
                                            .shipmentDeliveryDate
                                        : moment(
                                            item['perishableId']
                                              .shipmentDeliveryDate,
                                          ).format('DD MMM, hh:mm a')}
                                    </AppText>
                                  </AppText>
                                ) : (
                                  <AppText
                                    style={[
                                      styles.orderStatus,
                                      {marginTop: 0, paddingHorizontal: 0},
                                    ]}
                                    fontType={SF_PRO_DISPLAY_MEDIUM}>
                                    {item['perishableId'].orderStatus}
                                    {'\n'}
                                    <AppText
                                      fontType={SF_PRO_DISPLAY}
                                      style={styles.date}>
                                      {moment(
                                        item['perishableId']
                                          .shipmentDeliveryDate,
                                      ).format('DD MMM, hh:mm a') ===
                                      'Invalid date'
                                        ? item['perishableId']
                                            .shipmentDeliveryDate
                                        : moment(
                                            item['perishableId']
                                              .shipmentDeliveryDate,
                                          ).format('DD MMM, hh:mm a')}
                                    </AppText>
                                  </AppText>
                                )}
                              </View>
                            )}
                          {item.cartrequest['perishable'].cartItem.map(
                            (prd, index) => {
                              console.log('FFFFF', prd);
                              return (
                                <View
                                  style={{
                                    ...styles.orderStatusContainer,

                                    flex: 1,
                                    paddingHorizontal: 0,
                                    flexDirection: 'row',
                                    justifyContent: 'space-between',
                                  }}>
                                  {item.isCancelled ? (
                                    <Image
                                      style={{height: 30, width: 30}}
                                      source={require('../../../assets/cancelled.png')}
                                      resizeMode="contain"
                                    />
                                  ) : prd.status.toLowerCase() === 'pending' ? (
                                    <Image
                                      style={{height: 30, width: 30}}
                                      source={require('../../../assets/pending.png')}
                                      resizeMode="contain"
                                    />
                                  ) : prd.status.toLowerCase() ===
                                      'out for delivery' ||
                                    prd.status.toLowerCase() === 'completed' ? (
                                    <Image
                                      style={{height: 30, width: 30}}
                                      source={require('../../../assets/delivered.png')}
                                      resizeMode="contain"
                                    />
                                  ) : (
                                    <Image
                                      style={{height: 30, width: 30}}
                                      source={require('../../../assets/tick.png')}
                                      resizeMode="contain"
                                    />
                                  )}

                                  <AppText
                                    fontType={SF_PRO_DISPLAY}
                                    style={{
                                      fontSize: 14,
                                      width: '45%',
                                    }}>
                                    {prd.brand}-{prd.name}
                                    {'\n'}
                                    <AppText
                                      fontType={SF_PRO_DISPLAY}
                                      style={{
                                        fontSize: 14,
                                      }}>
                                      <AppText
                                        style={{
                                          fontSize: 14,
                                        }}>
                                        {prd.unit}
                                      </AppText>
                                    </AppText>
                                  </AppText>

                                  <AppText
                                    fontType={SF_PRO_DISPLAY}
                                    style={{
                                      fontSize: 14,
                                      width: '16%',
                                      marginHorizontal: '4.5%',
                                    }}>
                                    x{prd.count}
                                  </AppText>

                                  <AppText
                                    fontType={SF_PRO_DISPLAY}
                                    style={{
                                      fontSize: 14,
                                      width: '30%',
                                      justifyContent: 'flex-end',
                                    }}>
                                    Rs. {+prd.totalAmount.toFixed(2)}
                                  </AppText>
                                </View>
                              );
                            },
                          )}

                          <View style={styles.divider} />

                          <View
                            style={[
                              styles.orderItemInnerList,
                              {marginTop: '5%'},
                            ]}>
                            <AppText
                              fontType={SF_PRO_DISPLAY_SEMIBOLD}
                              style={[styles.prdName, styles.sunTotal]}>
                              Subtotal
                            </AppText>
                            <AppText
                              fontType={SF_PRO_DISPLAY_SEMIBOLD}
                              style={[styles.prdName, styles.sunTotal]}>
                              ₹ {Math.round(order.amount).toFixed()}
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
                              style={[styles.prdName, styles.help]}>
                              {' '}
                              - ₹ {Math.round(order.discount).toFixed()}
                            </AppText>
                          </View>
                          {order.cartrequest.hasOwnProperty(
                            'loyaltyDiscount',
                          ) &&
                            Math.round(
                              order.cartrequest.loyaltyDiscount,
                            ).toFixed() > 0 && (
                              <View style={styles.orderItemInnerList}>
                                <AppText
                                  fontType={SF_PRO_DISPLAY_SEMIBOLD}
                                  style={[styles.prdName, styles.discount]}>
                                  Loyalty Discount
                                </AppText>
                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={[styles.prdName, styles.help]}>
                                  - ₹{' '}
                                  {Math.round(
                                    order.cartrequest.loyaltyDiscount,
                                  ).toFixed()}
                                </AppText>
                              </View>
                            )}

                          {Math.round(
                            order.cartrequest?.handlingCharges,
                          ).toFixed() > 0 && (
                            <View style={styles.orderItemInnerList}>
                              <AppText
                                fontType={SF_PRO_DISPLAY_SEMIBOLD}
                                style={[styles.prdName, styles.discount]}>
                                Handling Charges
                              </AppText>
                              <AppText
                                fontType={SF_PRO_DISPLAY}
                                style={[styles.prdName, styles.discount]}>
                                {' '}
                                ₹{' '}
                                {Math.round(
                                  order.cartrequest.handlingCharges,
                                ).toFixed()}
                              </AppText>
                            </View>
                          )}

                          <View style={styles.orderItemInnerList}>
                            <AppText
                              fontType={SF_PRO_DISPLAY_SEMIBOLD}
                              style={[styles.prdName, styles.discount]}>
                              Delivery Charges
                            </AppText>
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={[styles.prdName, styles.discount]}>
                              {' '}
                              ₹{' '}
                              {Math.round(
                                order.cartrequest.deliveryCharges,
                              ).toFixed()}
                            </AppText>
                          </View>

                          <View style={styles.orderItemInnerList}>
                            <AppText
                              fontType={SF_PRO_DISPLAY_BOLD}
                              style={[styles.prdName, styles.total]}>
                              Total
                            </AppText>
                            <AppText
                              fontType={SF_PRO_DISPLAY_BOLD}
                              style={[styles.prdName, styles.total]}>
                              ₹{' '}
                              {Math.round(
                                order.cartrequest.amountTotal,
                              ).toFixed()}
                            </AppText>
                          </View>
                        </View>

                        {item.hasOwnProperty('cartUpdated') && (
                          <>
                            {item.cartUpdated && (
                              <ModifiedOrderStmt
                                paidAmount={Math.round(
                                  order.cartrequest.amountTotal,
                                ).toFixed()}
                              />
                            )}
                          </>
                        )}

                        {item.refundStatus == 2 && (
                          <>
                            <View style={styles.rightPriceContainer}></View>
                            {item?.loyaltyRefund > 0 ||
                            item?.refundValue > 0 ? (
                              <>
                                <View style={styles.divider} />
                                {item.isOpen &&
                                (item.isCancelled ||
                                  (item.isDelivered &&
                                    item?.refundValue > 0)) ? (
                                  <View>
                                    <View
                                      style={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        paddingHorizontal: HORIZONTALMARGIN,
                                        top: 7,
                                      }}>
                                      <AppIcon
                                        iconType={IconType.fontAwsome}
                                        name="redo-alt"
                                        color="#868686"
                                        size={18}
                                      />
                                      <AppText
                                        fontType={SF_PRO_DISPLAY}
                                        style={styles.return}>
                                        Refund of ₹{' '}
                                        {item.isCancelled
                                          ? item.amountTotal
                                          : item.refundValue}{' '}
                                        processed
                                        {/* need to change to refundValue ,once refundValue gets captured */}
                                      </AppText>
                                    </View>
                                  </View>
                                ) : null}

                                {item.isOpen && item?.loyaltyRefund > 0 ? (
                                  <View>
                                    <View
                                      style={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        paddingHorizontal: HORIZONTALMARGIN,
                                        top: 7,
                                        marginTop: 10,
                                      }}>
                                      <AppIcon
                                        iconType={IconType.fontAwsome}
                                        name="redo-alt"
                                        color="#868686"
                                        size={18}
                                      />
                                      <AppText
                                        fontType={SF_PRO_DISPLAY}
                                        style={styles.return}>
                                        Refund of Loyalty cash{' '}
                                        {item?.loyaltyRefund} processed
                                        {/* need to change to refundValue ,once refundValue gets captured */}
                                      </AppText>
                                    </View>
                                  </View>
                                ) : null}
                                <View style={styles.divider} />
                              </>
                            ) : null}
                          </>
                        )}
                      </View>
                      <View style={styles.viewDetails}>
                        <TouchableOpacity
                          onPress={() => {
                            this.onViewLessPress(item, index, masterIndex);
                          }}>
                          <AppText
                            fontType={SF_PRO_DISPLAY_MEDIUM}
                            style={{
                              ...styles.serviceViewDetails,
                              fontSize: 16,
                            }}>
                            <Image
                              style={{height: 18, width: 18}}
                              source={require('../../../assets/minus.png')}
                              resizeMode="contain"
                            />{' '}
                            View Less
                          </AppText>
                        </TouchableOpacity>
                      </View>
                    </Collapsible>
                  )}

                  <View style={styles.helpCancelContainer}>
                    <TouchableOpacity onPress={() => this.needHelp(item)}>
                      <AppText
                        fontType={SF_PRO_DISPLAY_BOLD}
                        style={styles.help}>
                        Need help?
                      </AppText>
                    </TouchableOpacity>
                    <View style={styles.centerBadge}>
                      <GroceryBadge />
                    </View>
                    {order.isCancelled ? (
                      <TouchableOpacity onPress={() => this.cancelOrder(item)}>
                        <AppText
                          fontType={SF_PRO_DISPLAY_BOLD}
                          style={styles.reOrder}>
                          Re-Order
                        </AppText>
                      </TouchableOpacity>
                    ) : (
                      <>
                        {order['nonPerishableId'].orderStatus.toLowerCase() ===
                        'out for delivery' ? (
                          <AppText
                            fontType={SF_PRO_DISPLAY_BOLD}
                            style={{color: '#999'}}>
                            Cancel
                          </AppText>
                        ) : (
                          <TouchableOpacity
                            onPress={() => this.cancelOrder(item)}>
                            <AppText
                              fontType={SF_PRO_DISPLAY_SEMIBOLD}
                              style={styles.cancel}>
                              {order.isCancelled ? (
                                <AppText
                                  fontType={SF_PRO_DISPLAY_BOLD}
                                  style={styles.reOrder}>
                                  Re-Order
                                </AppText>
                              ) : !order.isCancelled && !order.isDelivered ? (
                                <AppText
                                  fontType={SF_PRO_DISPLAY_BOLD}
                                  style={styles.cancel}>
                                  Cancel
                                </AppText>
                              ) : (
                                <AppText
                                  fontType={SF_PRO_DISPLAY_BOLD}
                                  style={styles.reOrder}>
                                  'Re-order'
                                </AppText>
                              )}
                            </AppText>
                          </TouchableOpacity>
                        )}
                      </>
                    )}
                  </View>
                </View>
              );
            } else {
              return (
                <View style={styles.orderContainer}>
                  <View style={styles.ordertDetailTile}>
                    <AppIcon
                      iconType={IconType.materialCommunityIcons}
                      name="toolbox-outline"
                      color="#868686"
                      size={25}
                    />
                    <AppText fontType={SF_PRO_DISPLAY} style={styles.orderId}>
                      Order ID:
                      <AppText fontType={SF_PRO_DISPLAY} style={{fontSize: 15}}>
                        {' '}
                        #{item.id}
                      </AppText>
                    </AppText>
                    <AppText
                      fontType={SF_PRO_DISPLAY_MEDIUM}
                      style={styles.orderStatus}>
                      {item[perishability]?.orderStatus.toLowerCase() ===
                      'cancelled' ? (
                        <AppText
                          style={{...styles.orderStatus, color: '#D3455B'}}
                          fontType={SF_PRO_DISPLAY_MEDIUM}>
                          {item[perishability]?.orderStatus}
                        </AppText>
                      ) : (
                        <AppText
                          style={styles.orderStatus}
                          fontType={SF_PRO_DISPLAY_MEDIUM}>
                          {item[perishability]?.orderStatus}
                        </AppText>
                      )}
                    </AppText>
                  </View>
                  <View style={[styles.orderStatusContainer]}>
                    <View>
                      {item[perishability]?.orderStatus.toLowerCase() !==
                      'cancelled' ? (
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={styles.ordered}>
                          Ordered
                        </AppText>
                      ) : null}
                    </View>
                    <View style={[styles.statusOrderSlideCenterContainer]}>
                      {item[perishability]?.orderStatus.toLowerCase() ===
                      'cancelled' ? (
                        <></>
                      ) : (
                        <Slider
                          style={{
                            width: '90%',
                            height: 10,
                            marginHorizontal: '5%',
                          }}
                          minimumValue={0}
                          // {"1": "Under Process", "2": "Partner Assigned", "3": "Completed", "4": "Canceled"}
                          value={
                            item[perishability]?.orderStatus.toLowerCase() ===
                            'under process'
                              ? 1
                              : item[
                                  perishability
                                ]?.orderStatus.toLowerCase() === 'completed'
                              ? 2
                              : 1
                          }
                          maximumValue={2}
                          disabled={true}
                          minimumTrackTintColor={SECONDRY_COLOR}
                          thumbTintColor={SECONDRY_COLOR}
                          maximumTrackTintColor="#d8d8d8"
                          thumbStyle={{height: 8, width: 8}}
                        />
                      )}
                    </View>
                    <View style={styles.rightContainer}>
                      {item[perishability]?.orderStatus.toLowerCase() !==
                      'cancelled' ? (
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={styles.ordered}>
                          Expected
                        </AppText>
                      ) : null}
                    </View>
                  </View>

                  {item.isDelivered || item.isCancelled ? (
                    <View
                      style={[
                        styles.orderStatusContainer,
                        {justifyContent: 'space-between', marginTop: 0},
                      ]}>
                      <View>
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={{fontSize: 13.5}}>
                          Placed on
                        </AppText>
                        <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                          {moment(item.createdAt).format('DD MMM, hh:mm a')}
                        </AppText>
                      </View>

                      <View style={styles.rightContainer}>
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={{fontSize: 13.5}}>
                          on{' '}
                          <AppText style={{fontSize: 14}}>
                            {moment(
                              item[perishability]?.shipmentDeliveryDate,
                            ).format('DD MMM, hh:mm a') === 'Invalid date'
                              ? item[perishability]?.shipmentDeliveryDate
                              : moment(
                                  item[perishability]?.shipmentDeliveryDate,
                                )
                                  .format('DD MMM, hh:mm a')
                                  .substr(0, 6)}
                          </AppText>
                        </AppText>
                        <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                          {moment(
                            item[perishability]?.shipmentDeliveryDate,
                          ).format('DD MMM, hh:mm a') === 'Invalid date'
                            ? item[perishability]?.shipmentDeliveryDate
                            : moment(item[perishability]?.shipmentDeliveryDate)
                                .format('DD MMM, hh:mm a')
                                .substr(9, 16)}
                        </AppText>
                      </View>
                    </View>
                  ) : (
                    <View
                      style={[
                        styles.orderStatusContainer,
                        {justifyContent: 'space-between', marginTop: 0},
                      ]}>
                      <View>
                        <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                          {moment(item.createdAt).format('DD MMM, hh:mm a')}
                        </AppText>
                      </View>

                      <View style={styles.rightContainer}>
                        <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                          {moment(
                            item[perishability]?.shipmentDeliveryDate,
                          ).format('DD MMM, hh:mm a') === 'Invalid date'
                            ? item[perishability]?.shipmentDeliveryDate
                            : moment(
                                item[perishability]?.shipmentDeliveryDate,
                              ).format('DD MMM, hh:mm a')}
                        </AppText>
                      </View>
                    </View>
                  )}
                  <View style={styles.divider} />
                  {!item.isOpen ? (
                    <View>
                      <View
                        style={[
                          {
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            marginTop: 8,
                          },
                        ]}>
                        <View style={styles.orderDetaile}>
                          <View style={styles.ItemList}>
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={styles.serviceOrder}>
                              Total items:{' '}
                              {item[perishability]?.cartItem.length}
                            </AppText>
                          </View>
                        </View>
                        <View style={styles.rightContainer2}>
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={{fontSize: 16}}>
                            Rs. {item.amountTotal}
                          </AppText>
                          {item.isCancelled ? (
                            <View style={styles.refundStyle}>
                              <Image
                                style={styles.rotateImage}
                                source={require('../../../assets/rotate.png')}
                                resizeMode="contain"
                                size={22}
                              />
                              <AppText
                                fontType={SF_PRO_DISPLAY}
                                style={{fontSize: 14, fontWeight: 'bold'}}>
                                Refunded
                              </AppText>
                            </View>
                          ) : (
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={{
                                fontSize: 16,
                                paddingHorizontal: 3.8,
                                fontWeight: 'bold',
                              }}>
                              Paid
                            </AppText>
                          )}
                        </View>
                      </View>
                      <View style={styles.viewDetails}>
                        <TouchableOpacity
                          // style={styles.otherContainer}
                          onPress={() => {
                            this.onOtherPress(item, index, masterIndex);
                          }}>
                          <AppText
                            fontType={SF_PRO_DISPLAY_MEDIUM}
                            style={{
                              ...styles.serviceViewDetails,
                              fontSize: 16,
                            }}>
                            <Image
                              style={{height: 18, width: 18}}
                              source={require('../../../assets/plus.png')}
                              resizeMode="contain"
                            />{' '}
                            View Details
                          </AppText>
                        </TouchableOpacity>
                        {this.ratings(item)}
                      </View>
                    </View>
                  ) : null}
                  {this.state.isLoadingOrder ? (
                    <View
                      style={{
                        ...styles.progrssBar,
                        backgroundColor: 'tranparent',
                      }}>
                      <Progressbar color={PRIMARY_COLOR} size="small" />
                    </View>
                  ) : (
                    <Collapsible collapsed={!item.isOpen}>
                      <View style={styles.orderItemList}>
                        {item.cartrequest && !item[cartPerishability] && (
                          <View style={styles.shipmentContainer}>
                            <AppText
                              style={[
                                styles.orderStatusContainer,
                                {marginTop: 0, paddingHorizontal: 0},
                              ]}
                              fontType={SF_PRO_DISPLAY}>
                              Shipment 1 of{' '}
                              {!item.nonPerishableId && item.perishableId
                                ? '1'
                                : '1'}
                            </AppText>

                            {item.isCancelled ? (
                              <AppText
                                style={[
                                  styles.orderStatusContainer,
                                  {marginTop: 0, paddingHorizontal: 0},
                                ]}
                                // style={{...styles.orderStatus, color: '#D3455B'}}
                                fontType={SF_PRO_DISPLAY_MEDIUM}>
                                {item[perishability]?.orderStatus}
                              </AppText>
                            ) : item.isDelivered ? (
                              <AppText
                                style={[
                                  styles.orderStatus,
                                  {
                                    marginTop: 0,
                                    paddingHorizontal: 0,
                                    color: '#1AAE9F',
                                  },
                                ]}
                                fontType={SF_PRO_DISPLAY_MEDIUM}>
                                {item[perishability]?.orderStatus}
                              </AppText>
                            ) : (
                              <AppText
                                style={[
                                  styles.orderStatus,
                                  {marginTop: 0, paddingHorizontal: 0},
                                ]}
                                fontType={SF_PRO_DISPLAY_MEDIUM}>
                                {item[perishability]?.orderStatus}
                                {'\n'}
                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={styles.date}>
                                  {moment(
                                    item[perishability]?.shipmentDeliveryDate,
                                  ).format('DD MMM, hh:mm a') === 'Invalid date'
                                    ? item[perishability]?.shipmentDeliveryDate
                                    : moment(
                                        item[perishability]
                                          ?.shipmentDeliveryDate,
                                      ).format('DD MMM, hh:mm a')}
                                </AppText>
                              </AppText>
                            )}
                          </View>
                        )}

                        <View>
                          {item.cartrequest[cartPerishability].cartItem.map(
                            (prd, index) => {
                              console.log('TTTTTT', prd);
                              return (
                                <View
                                  style={{
                                    ...styles.orderStatusContainer,

                                    flex: 1,
                                    paddingHorizontal: 0,
                                    flexDirection: 'row',
                                    justifyContent: 'space-between',
                                  }}>
                                  {item.isCancelled ? (
                                    <Image
                                      style={{height: 30, width: 30}}
                                      source={require('../../../assets/cancelled.png')}
                                      resizeMode="contain"
                                    />
                                  ) : prd.status.toLowerCase() === 'pending' ? (
                                    <Image
                                      style={{height: 30, width: 30}}
                                      source={require('../../../assets/pending.png')}
                                      resizeMode="contain"
                                    />
                                  ) : prd.status.toLowerCase() ===
                                    'cancelled' ? (
                                    <Image
                                      style={{height: 30, width: 30}}
                                      source={require('../../../assets/cancelled.png')}
                                      resizeMode="contain"
                                    />
                                  ) : prd.status.toLowerCase() ===
                                      'out for delivery' ||
                                    prd.status.toLowerCase() === 'completed' ? (
                                    <Image
                                      style={{height: 30, width: 30}}
                                      source={require('../../../assets/delivered.png')}
                                      resizeMode="contain"
                                    />
                                  ) : (
                                    <Image
                                      style={{height: 30, width: 30}}
                                      source={require('../../../assets/tick.png')}
                                      resizeMode="contain"
                                    />
                                  )}

                                  <AppText
                                    fontType={SF_PRO_DISPLAY}
                                    style={{
                                      fontSize: 14,
                                      width: '45%',
                                    }}>
                                    {prd.brand}-{prd.name}
                                    {'\n'}
                                    <AppText
                                      fontType={SF_PRO_DISPLAY}
                                      style={{
                                        fontSize: 14,
                                      }}>
                                      <AppText
                                        style={{
                                          fontSize: 14,
                                        }}>
                                        {prd.unit}
                                      </AppText>
                                    </AppText>
                                  </AppText>

                                  <AppText
                                    fontType={SF_PRO_DISPLAY}
                                    style={{
                                      fontSize: 14,
                                      width: '16%',
                                      marginHorizontal: '4.5%',
                                    }}>
                                    x{prd.count}
                                  </AppText>

                                  <AppText
                                    fontType={SF_PRO_DISPLAY}
                                    style={{
                                      fontSize: 14,
                                      width: '30%',
                                      justifyContent: 'flex-end',
                                    }}>
                                    Rs. {+prd.totalAmount.toFixed(2)}
                                  </AppText>
                                </View>
                              );
                            },
                          )}
                          <View style={[styles.orderDivider]} />

                          <View
                            style={[
                              styles.orderItemInnerList,
                              {marginTop: '5%'},
                            ]}>
                            <AppText
                              fontType={SF_PRO_DISPLAY_SEMIBOLD}
                              style={[styles.prdName, styles.sunTotal]}>
                              Subtotal
                            </AppText>
                            <AppText
                              fontType={SF_PRO_DISPLAY_SEMIBOLD}
                              style={[styles.prdName, styles.sunTotal]}>
                              ₹ {Math.round(order.amount).toFixed()}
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
                              style={[styles.prdName, styles.help]}>
                              {' '}
                              - ₹ {Math.round(order.discount).toFixed()}
                            </AppText>
                          </View>

                          {order.cartrequest.hasOwnProperty(
                            'loyaltyDiscount',
                          ) &&
                            Math.round(
                              order.cartrequest.loyaltyDiscount,
                            ).toFixed() > 0 && (
                              <View style={styles.orderItemInnerList}>
                                <AppText
                                  fontType={SF_PRO_DISPLAY_SEMIBOLD}
                                  style={[styles.prdName, styles.discount]}>
                                  Loyalty Discount
                                </AppText>
                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={[styles.prdName, styles.help]}>
                                  - ₹{' '}
                                  {Math.round(
                                    order.cartrequest.loyaltyDiscount,
                                  ).toFixed()}
                                </AppText>
                              </View>
                            )}

                          {Math.round(
                            order.cartrequest?.handlingCharges,
                          ).toFixed() > 0 && (
                            <View style={styles.orderItemInnerList}>
                              <AppText
                                fontType={SF_PRO_DISPLAY_SEMIBOLD}
                                style={[styles.prdName, styles.discount]}>
                                Handling Charges
                              </AppText>
                              <AppText
                                fontType={SF_PRO_DISPLAY}
                                style={[styles.prdName, styles.discount]}>
                                {' '}
                                ₹{' '}
                                {Math.round(
                                  order.cartrequest.handlingCharges,
                                ).toFixed()}
                              </AppText>
                            </View>
                          )}

                          <View style={styles.orderItemInnerList}>
                            <AppText
                              fontType={SF_PRO_DISPLAY_SEMIBOLD}
                              style={[styles.prdName, styles.discount]}>
                              Delivery Charges
                            </AppText>
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={[styles.prdName, styles.discount]}>
                              {' '}
                              ₹{' '}
                              {Math.round(
                                order.cartrequest.deliveryCharges,
                              ).toFixed()}
                            </AppText>
                          </View>

                          <View style={styles.orderItemInnerList}>
                            <AppText
                              fontType={SF_PRO_DISPLAY_BOLD}
                              style={[styles.prdName, styles.total]}>
                              Total
                            </AppText>
                            <AppText
                              fontType={SF_PRO_DISPLAY_BOLD}
                              style={[styles.prdName, styles.total]}>
                              ₹{' '}
                              {Math.round(
                                order.cartrequest.amountTotal,
                              ).toFixed()}
                            </AppText>
                          </View>
                        </View>

                        {item.hasOwnProperty('cartUpdated') && (
                          <>
                            {item.cartUpdated && (
                              <ModifiedOrderStmt
                                paidAmount={Math.round(
                                  order.cartrequest.amountTotal,
                                ).toFixed()}
                              />
                            )}
                          </>
                        )}

                        {item.refundStatus == 2 && (
                          <>
                            <View style={styles.rightPriceContainer}></View>
                            {item?.loyaltyRefund > 0 ||
                            item?.refundValue > 0 ? (
                              <>
                                <View style={styles.divider} />
                                {item.isOpen &&
                                (item.isCancelled ||
                                  (item.isDelivered &&
                                    item?.refundValue > 0)) ? (
                                  <View>
                                    <View
                                      style={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        paddingHorizontal: HORIZONTALMARGIN,
                                        top: 7,
                                      }}>
                                      <AppIcon
                                        iconType={IconType.fontAwsome}
                                        name="redo-alt"
                                        color="#868686"
                                        size={18}
                                      />
                                      <AppText
                                        fontType={SF_PRO_DISPLAY}
                                        style={styles.return}>
                                        Refund of ₹{' '}
                                        {item.isCancelled
                                          ? item.amountTotal
                                          : item.refundValue}{' '}
                                        processed
                                        {/* need to change to refundValue ,once refundValue gets captured */}
                                      </AppText>
                                    </View>
                                  </View>
                                ) : null}

                                {item.isOpen && item?.loyaltyRefund > 0 ? (
                                  <View>
                                    <View
                                      style={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        paddingHorizontal: HORIZONTALMARGIN,
                                        top: 7,
                                        marginTop: 10,
                                      }}>
                                      <AppIcon
                                        iconType={IconType.fontAwsome}
                                        name="redo-alt"
                                        color="#868686"
                                        size={18}
                                      />
                                      <AppText
                                        fontType={SF_PRO_DISPLAY}
                                        style={styles.return}>
                                        Refund of Loyalty cash{' '}
                                        {item?.loyaltyRefund} processed
                                        {/* need to change to refundValue ,once refundValue gets captured */}
                                      </AppText>
                                    </View>
                                  </View>
                                ) : null}
                                <View style={styles.divider} />
                              </>
                            ) : null}
                          </>
                        )}
                      </View>
                      <View style={styles.viewDetails}>
                        <TouchableOpacity
                          onPress={() => {
                            this.onViewLessPress(item, index, masterIndex);
                          }}>
                          <AppText
                            fontType={SF_PRO_DISPLAY_MEDIUM}
                            style={{
                              ...styles.serviceViewDetails,
                              fontSize: 16,
                            }}>
                            <Image
                              style={{height: 18, width: 18}}
                              source={require('../../../assets/minus.png')}
                              resizeMode="contain"
                            />{' '}
                            View Less
                          </AppText>
                        </TouchableOpacity>
                      </View>
                    </Collapsible>
                  )}

                  <View style={styles.helpCancelContainer}>
                    <TouchableOpacity onPress={() => this.needHelp(item)}>
                      <AppText
                        fontType={SF_PRO_DISPLAY_BOLD}
                        style={styles.help}>
                        Need help?
                      </AppText>
                    </TouchableOpacity>
                    <View style={styles.centerBadge}>
                      {item.hasOwnProperty('subscribeId') ? (
                        item.subscribeId.length > 2 ? (
                          <SubBadge />
                        ) : (
                          <GroceryBadge />
                        )
                      ) : (
                        <GroceryBadge />
                      )}
                    </View>
                    {item.hasOwnProperty('subscribeId') ? null : (
                      <>
                        {order.isCancelled ? (
                          <TouchableOpacity
                            onPress={() => this.cancelOrder(item)}>
                            <AppText
                              fontType={SF_PRO_DISPLAY_BOLD}
                              style={styles.reOrder}>
                              Re-Order
                            </AppText>
                          </TouchableOpacity>
                        ) : (
                          <>
                            {order[perishability].orderStatus.toLowerCase() ===
                            'out for delivery' ? (
                              <AppText
                                fontType={SF_PRO_DISPLAY_BOLD}
                                style={{color: '#999'}}>
                                Cancel
                              </AppText>
                            ) : (
                              <TouchableOpacity
                                onPress={() => this.cancelOrder(item)}>
                                <AppText
                                  fontType={SF_PRO_DISPLAY_SEMIBOLD}
                                  style={styles.cancel}>
                                  {order.isCancelled ? (
                                    <AppText
                                      fontType={SF_PRO_DISPLAY_BOLD}
                                      style={styles.reOrder}>
                                      Re-Order
                                    </AppText>
                                  ) : !order.isCancelled &&
                                    !order.isDelivered ? (
                                    <AppText
                                      fontType={SF_PRO_DISPLAY_BOLD}
                                      style={styles.cancel}>
                                      Cancel
                                    </AppText>
                                  ) : (
                                    <AppText
                                      fontType={SF_PRO_DISPLAY_BOLD}
                                      style={styles.reOrder}>
                                      'Re-order'
                                    </AppText>
                                  )}
                                </AppText>
                              </TouchableOpacity>
                            )}
                          </>
                        )}
                      </>
                    )}
                  </View>
                </View>
              );
            }
          }
        } else if (this.state.selectedOrderType == 2) {
          let order = item;
          console.log('GROCERRRYYY', order);
          if (
            item.orderType === 'retail' &&
            !item.hasOwnProperty('subscribeId')
          ) {
            var perishability =
              item.nonPerishableId && item.perishableId
                ? 'Both'
                : item.nonPerishableId
                ? 'nonPerishableId'
                : 'perishableId';
            var cartPerishability =
              item.nonPerishableId && item.perishableId
                ? 'Both'
                : item.nonPerishableId
                ? 'nonPerishable'
                : 'perishable';
            console.log(
              'perishabilityTESTTT',
              cartPerishability,
              item[cartPerishability],
            );
            if (perishability === 'Both') {
              let statusArr = [];

              statusArr.push(
                this.getKeyByStatus(
                  item['nonPerishableId'].orderStatus.toLowerCase(),
                ),
              );
              statusArr.push(
                this.getKeyByStatus(
                  item['perishableId'].orderStatus.toLowerCase(),
                ),
              );
              let finalStatus = 0;
              finalStatus = Math.min(...statusArr);
              return (
                <View style={styles.orderContainer}>
                  <View style={styles.ordertDetailTile}>
                    <AppIcon
                      iconType={IconType.materialCommunityIcons}
                      name="toolbox-outline"
                      color="#868686"
                      size={25}
                    />
                    <AppText fontType={SF_PRO_DISPLAY} style={styles.orderId}>
                      Order ID:
                      <AppText fontType={SF_PRO_DISPLAY} style={{fontSize: 15}}>
                        {' '}
                        #{item.id}
                      </AppText>
                    </AppText>

                    <AppText
                      fontType={SF_PRO_DISPLAY_MEDIUM}
                      style={styles.orderStatus}>
                      {this.getValueByKeyOrder(finalStatus).toLowerCase() ===
                      'cancelled' ? (
                        <AppText
                          style={{...styles.orderStatus, color: '#D3455B'}}
                          fontType={SF_PRO_DISPLAY_MEDIUM}>
                          {this.getValueByKeyOrder(finalStatus)}
                        </AppText>
                      ) : (
                        <AppText
                          style={styles.orderStatus}
                          fontType={SF_PRO_DISPLAY_MEDIUM}>
                          {this.getValueByKeyOrder(finalStatus)}
                        </AppText>
                      )}
                    </AppText>
                  </View>
                  <View style={[styles.orderStatusContainer]}>
                    <View>
                      {this.getValueByKeyOrder(finalStatus).toLowerCase() !==
                      'cancelled' ? (
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={styles.ordered}>
                          Ordered
                        </AppText>
                      ) : null}
                    </View>
                    <View style={[styles.statusOrderSlideCenterContainer]}>
                      {this.getValueByKeyOrder(finalStatus).toLowerCase() ===
                      'cancelled' ? (
                        <></>
                      ) : (
                        <Slider
                          style={{
                            width: '90%',
                            height: 10,
                            marginHorizontal: '5%',
                          }}
                          minimumValue={0}
                          // {"1": "Under Process", "2": "Partner Assigned", "3": "Completed", "4": "Canceled"}
                          value={
                            // item['nonPerishableId'].orderStatus.toLowerCase() ===
                            // 'under process'
                            //   ? 1
                            //   : item[
                            //       'nonPerishableId'
                            //     ].orderStatus.toLowerCase() === 'completed'
                            //   ? 2
                            //   : 1
                            this.getValueByKeyOrder(
                              finalStatus,
                            ).toLowerCase() === 'under process'
                              ? 1
                              : this.getValueByKeyOrder(
                                  finalStatus,
                                ).toLowerCase() === 'completed'
                              ? 2
                              : 1
                          }
                          maximumValue={2}
                          disabled={true}
                          minimumTrackTintColor={SECONDRY_COLOR}
                          thumbTintColor={SECONDRY_COLOR}
                          maximumTrackTintColor="#d8d8d8"
                          thumbStyle={{height: 8, width: 8}}
                        />
                      )}
                    </View>
                    <View style={styles.rightContainer}>
                      {this.getValueByKeyOrder(finalStatus).toLowerCase() !==
                      'cancelled' ? (
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={styles.ordered}>
                          Expected
                        </AppText>
                      ) : null}
                    </View>
                  </View>

                  {item.isDelivered || item.isCancelled ? (
                    <View
                      style={[
                        styles.orderStatusContainer,
                        {justifyContent: 'space-between', marginTop: 0},
                      ]}>
                      <View>
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={{fontSize: 13.5}}>
                          Placed on
                        </AppText>
                        <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                          {moment(item.createdAt).format('DD MMM, hh:mm a')}
                        </AppText>
                      </View>

                      <View style={styles.rightContainer}>
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={{fontSize: 13.5}}>
                          on{' '}
                          <AppText style={{fontSize: 14}}>
                            {moment(
                              item['nonPerishableId'].shipmentDeliveryDate,
                            ).format('DD MMM, hh:mm a') === 'Invalid date'
                              ? item['nonPerishableId'].shipmentDeliveryDate
                              : moment(
                                  item['nonPerishableId'].shipmentDeliveryDate,
                                )
                                  .format('DD MMM, hh:mm a')
                                  .substr(0, 6)}
                          </AppText>
                        </AppText>
                        <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                          {moment(
                            item['nonPerishableId'].shipmentDeliveryDate,
                          ).format('DD MMM, hh:mm a') === 'Invalid date'
                            ? item['nonPerishableId'].shipmentDeliveryDate
                            : moment(
                                item['nonPerishableId'].shipmentDeliveryDate,
                              )
                                .format('DD MMM, hh:mm a')
                                .substr(9, 16)}
                        </AppText>
                      </View>
                    </View>
                  ) : (
                    <View
                      style={[
                        styles.orderStatusContainer,
                        {justifyContent: 'space-between', marginTop: 0},
                      ]}>
                      <View>
                        <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                          {moment(item.createdAt).format('DD MMM, hh:mm a')}
                        </AppText>
                      </View>

                      <View style={styles.rightContainer}>
                        <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                          {moment(
                            item['perishableId'].shipmentDeliveryDate,
                          ).format('DD MMM, hh:mm a') === 'Invalid date'
                            ? item['perishableId'].shipmentDeliveryDate
                            : moment(
                                item['perishableId'].shipmentDeliveryDate,
                              ).format('DD MMM, hh:mm a')}
                        </AppText>
                      </View>
                    </View>
                  )}
                  <View style={styles.divider} />
                  {!item.isOpen ? (
                    <View>
                      <View
                        style={[
                          {
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            marginTop: 8,
                          },
                        ]}>
                        <View style={styles.orderDetaile}>
                          <View style={styles.ItemList}>
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={styles.serviceOrder}>
                              Total items:{' '}
                              {item['nonPerishableId'].cartItem.length +
                                item['perishableId'].cartItem.length}
                            </AppText>
                          </View>
                        </View>
                        <View style={styles.rightContainer2}>
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={{fontSize: 16}}>
                            Rs. {item.amountTotal}
                          </AppText>
                          {item.isCancelled ? (
                            <View style={styles.refundStyle}>
                              <Image
                                style={styles.rotateImage}
                                source={require('../../../assets/rotate.png')}
                                resizeMode="contain"
                                size={22}
                              />
                              <AppText
                                fontType={SF_PRO_DISPLAY}
                                style={{fontSize: 14, fontWeight: 'bold'}}>
                                Refunded
                              </AppText>
                            </View>
                          ) : (
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={{
                                fontSize: 16,
                                paddingHorizontal: 3.8,
                                fontWeight: 'bold',
                              }}>
                              Paid
                            </AppText>
                          )}
                        </View>
                      </View>
                      <View style={styles.viewDetails}>
                        <TouchableOpacity
                          onPress={() => {
                            this.onOtherPress(item, index, masterIndex);
                          }}>
                          <AppText
                            fontType={SF_PRO_DISPLAY_MEDIUM}
                            style={{
                              ...styles.serviceViewDetails,
                              fontSize: 16,
                            }}>
                            <Image
                              style={{height: 18, width: 18}}
                              source={require('../../../assets/plus.png')}
                              resizeMode="contain"
                            />{' '}
                            View Details
                          </AppText>
                        </TouchableOpacity>
                        {this.ratings(item)}
                      </View>
                    </View>
                  ) : null}
                  {this.state.isLoadingOrder ? (
                    <View
                      style={{
                        ...styles.progrssBar,
                        backgroundColor: 'tranparent',
                      }}>
                      <Progressbar color={PRIMARY_COLOR} size="small" />
                    </View>
                  ) : (
                    <Collapsible collapsed={!item.isOpen}>
                      <View style={styles.orderItemList}>
                        {item.cartrequest &&
                          item.cartrequest['nonPerishable'] && (
                            <View style={styles.shipmentContainer}>
                              <AppText
                                style={[
                                  styles.orderStatusContainer,
                                  {marginTop: 0, paddingHorizontal: 0},
                                ]}
                                fontType={SF_PRO_DISPLAY}>
                                {/* Shipment 1 of {item.nonPerishableId && !item.perishableId ? '1' : '2'} */}
                                Shipment 1 of 2
                              </AppText>

                              {item.isCancelled ? (
                                <AppText
                                  style={[
                                    styles.orderStatusContainer,
                                    {marginTop: 0, paddingHorizontal: 0},
                                  ]}
                                  // style={{...styles.orderStatus, color: '#D3455B'}}
                                  fontType={SF_PRO_DISPLAY_MEDIUM}>
                                  {item['nonPerishableId'].orderStatus}
                                </AppText>
                              ) : item.isDelivered ? (
                                <AppText
                                  style={[
                                    styles.orderStatus,
                                    {
                                      marginTop: 0,
                                      paddingHorizontal: 0,
                                      color: '#1AAE9F',
                                    },
                                  ]}
                                  fontType={SF_PRO_DISPLAY_MEDIUM}>
                                  {item['nonPerishableId'].orderStatus}
                                  {'\n'}
                                  <AppText
                                    fontType={SF_PRO_DISPLAY}
                                    style={styles.date}>
                                    {moment(
                                      item[perishability]?.shipmentDeliveryDate,
                                    ).format('DD MMM, hh:mm a') ===
                                    'Invalid date'
                                      ? item[perishability]
                                          ?.shipmentDeliveryDate
                                      : moment(
                                          item[perishability]
                                            ?.shipmentDeliveryDate,
                                        ).format('DD MMM, hh:mm a')}
                                  </AppText>
                                </AppText>
                              ) : (
                                <AppText
                                  style={[
                                    styles.orderStatus,
                                    {marginTop: 0, paddingHorizontal: 0},
                                  ]}
                                  fontType={SF_PRO_DISPLAY_MEDIUM}>
                                  {item['nonPerishableId'].orderStatus}
                                  {'\n'}
                                  <AppText
                                    fontType={SF_PRO_DISPLAY}
                                    style={styles.date}>
                                    {moment(
                                      item['nonPerishableId']
                                        .shipmentDeliveryDate,
                                    ).format('DD MMM, hh:mm a') ===
                                    'Invalid date'
                                      ? item['nonPerishableId']
                                          .shipmentDeliveryDate
                                      : moment(
                                          item['nonPerishableId']
                                            .shipmentDeliveryDate,
                                        ).format('DD MMM, hh:mm a')}
                                  </AppText>
                                </AppText>
                              )}
                            </View>
                          )}

                        <View>
                          {item.cartrequest['nonPerishable'].cartItem.map(
                            (prd, index) => {
                              console.log('PRDDD###', prd);
                              return (
                                <View
                                  style={{
                                    ...styles.orderStatusContainer,

                                    flex: 1,
                                    paddingHorizontal: 0,
                                    flexDirection: 'row',
                                    justifyContent: 'space-between',
                                  }}>
                                  {item.isCancelled ? (
                                    <Image
                                      style={{height: 30, width: 30}}
                                      source={require('../../../assets/cancelled.png')}
                                      resizeMode="contain"
                                    />
                                  ) : prd.status.toLowerCase() === 'pending' ? (
                                    <Image
                                      style={{height: 30, width: 30}}
                                      source={require('../../../assets/pending.png')}
                                      resizeMode="contain"
                                    />
                                  ) : prd.status.toLowerCase() ===
                                      'out for delivery' ||
                                    prd.status.toLowerCase() === 'completed' ? (
                                    <Image
                                      style={{height: 30, width: 30}}
                                      source={require('../../../assets/delivered.png')}
                                      resizeMode="contain"
                                    />
                                  ) : (
                                    <Image
                                      style={{height: 30, width: 30}}
                                      source={require('../../../assets/tick.png')}
                                      resizeMode="contain"
                                    />
                                  )}

                                  <AppText
                                    fontType={SF_PRO_DISPLAY}
                                    style={{
                                      fontSize: 14,
                                      width: '45%',
                                    }}>
                                    {prd.brand}-{prd.name}
                                    {'\n'}
                                    <AppText
                                      fontType={SF_PRO_DISPLAY}
                                      style={{
                                        fontSize: 14,
                                      }}>
                                      <AppText
                                        style={{
                                          fontSize: 14,
                                        }}>
                                        {prd.unit}
                                      </AppText>
                                    </AppText>
                                  </AppText>

                                  <AppText
                                    fontType={SF_PRO_DISPLAY}
                                    style={{
                                      fontSize: 14,
                                      width: '16%',
                                      marginHorizontal: '4.5%',
                                    }}>
                                    x{prd.count}
                                  </AppText>

                                  <AppText
                                    fontType={SF_PRO_DISPLAY}
                                    style={{
                                      fontSize: 14,
                                      width: '30%',
                                      justifyContent: 'flex-end',
                                    }}>
                                    Rs. {+prd.totalAmount.toFixed(2)}
                                  </AppText>
                                </View>
                              );
                            },
                          )}
                          <View style={styles.divider} />
                          {/* Perishable items */}
                          {item.cartrequest &&
                            item.cartrequest['perishable'] && (
                              <View
                                style={{
                                  ...styles.shipmentContainer,
                                  marginTop: 8,
                                }}>
                                <AppText
                                  style={[
                                    styles.orderStatusContainer,
                                    {marginTop: 0, paddingHorizontal: 0},
                                  ]}
                                  fontType={SF_PRO_DISPLAY}>
                                  {/* Shipment 1 of {item.nonPerishableId && !item.perishableId ? '1' : '2'} */}
                                  Shipment 2 of 2
                                </AppText>

                                {item.isCancelled ? (
                                  <AppText
                                    style={[
                                      styles.orderStatusContainer,
                                      {marginTop: 0, paddingHorizontal: 0},
                                    ]}
                                    // style={{...styles.orderStatus, color: '#D3455B'}}
                                    fontType={SF_PRO_DISPLAY_MEDIUM}>
                                    {item['perishableId'].orderStatus}
                                  </AppText>
                                ) : item.isDelivered ? (
                                  <AppText
                                    style={[
                                      styles.orderStatus,
                                      {
                                        marginTop: 0,
                                        paddingHorizontal: 0,
                                        color: '#1AAE9F',
                                      },
                                    ]}
                                    fontType={SF_PRO_DISPLAY_MEDIUM}>
                                    {item['perishableId'].orderStatus}
                                    {'\n'}
                                    <AppText
                                      fontType={SF_PRO_DISPLAY}
                                      style={styles.date}>
                                      {moment(
                                        item['perishableId']
                                          .shipmentDeliveryDate,
                                      ).format('DD MMM, hh:mm a') ===
                                      'Invalid date'
                                        ? item['perishableId']
                                            .shipmentDeliveryDate
                                        : moment(
                                            item['perishableId']
                                              .shipmentDeliveryDate,
                                          ).format('DD MMM, hh:mm a')}
                                    </AppText>
                                  </AppText>
                                ) : (
                                  <AppText
                                    style={[
                                      styles.orderStatus,
                                      {marginTop: 0, paddingHorizontal: 0},
                                    ]}
                                    fontType={SF_PRO_DISPLAY_MEDIUM}>
                                    {item['perishableId'].orderStatus}
                                    {'\n'}
                                    <AppText
                                      fontType={SF_PRO_DISPLAY}
                                      style={styles.date}>
                                      {moment(
                                        item['perishableId']
                                          .shipmentDeliveryDate,
                                      ).format('DD MMM, hh:mm a') ===
                                      'Invalid date'
                                        ? item['perishableId']
                                            .shipmentDeliveryDate
                                        : moment(
                                            item['perishableId']
                                              .shipmentDeliveryDate,
                                          ).format('DD MMM, hh:mm a')}
                                    </AppText>
                                  </AppText>
                                )}
                              </View>
                            )}
                          {item.cartrequest['perishable'].cartItem.map(
                            (prd, index) => {
                              console.log('FFFFF', prd);
                              return (
                                <View
                                  style={{
                                    ...styles.orderStatusContainer,

                                    flex: 1,
                                    paddingHorizontal: 0,
                                    flexDirection: 'row',
                                    justifyContent: 'space-between',
                                  }}>
                                  {item.isCancelled ? (
                                    <Image
                                      style={{height: 30, width: 30}}
                                      source={require('../../../assets/cancelled.png')}
                                      resizeMode="contain"
                                    />
                                  ) : prd.status.toLowerCase() === 'pending' ? (
                                    <Image
                                      style={{height: 30, width: 30}}
                                      source={require('../../../assets/pending.png')}
                                      resizeMode="contain"
                                    />
                                  ) : prd.status.toLowerCase() ===
                                      'out for delivery' ||
                                    prd.status.toLowerCase() === 'completed' ? (
                                    <Image
                                      style={{height: 30, width: 30}}
                                      source={require('../../../assets/delivered.png')}
                                      resizeMode="contain"
                                    />
                                  ) : (
                                    <Image
                                      style={{height: 30, width: 30}}
                                      source={require('../../../assets/tick.png')}
                                      resizeMode="contain"
                                    />
                                  )}

                                  <AppText
                                    fontType={SF_PRO_DISPLAY}
                                    style={{
                                      fontSize: 14,
                                      width: '45%',
                                    }}>
                                    {prd.brand}-{prd.name}
                                    {'\n'}
                                    <AppText
                                      fontType={SF_PRO_DISPLAY}
                                      style={{
                                        fontSize: 14,
                                      }}>
                                      <AppText
                                        style={{
                                          fontSize: 14,
                                        }}>
                                        {prd.unit}
                                      </AppText>
                                    </AppText>
                                  </AppText>

                                  <AppText
                                    fontType={SF_PRO_DISPLAY}
                                    style={{
                                      fontSize: 14,
                                      width: '16%',
                                      marginHorizontal: '4.5%',
                                    }}>
                                    x{prd.count}
                                  </AppText>

                                  <AppText
                                    fontType={SF_PRO_DISPLAY}
                                    style={{
                                      fontSize: 14,
                                      width: '30%',
                                      justifyContent: 'flex-end',
                                    }}>
                                    Rs. {+prd.totalAmount.toFixed(2)}
                                  </AppText>
                                </View>
                              );
                            },
                          )}

                          <View style={styles.divider} />

                          <View
                            style={[
                              styles.orderItemInnerList,
                              {marginTop: '5%'},
                            ]}>
                            <AppText
                              fontType={SF_PRO_DISPLAY_SEMIBOLD}
                              style={[styles.prdName, styles.sunTotal]}>
                              Subtotal
                            </AppText>
                            <AppText
                              fontType={SF_PRO_DISPLAY_SEMIBOLD}
                              style={[styles.prdName, styles.sunTotal]}>
                              ₹ {Math.round(order.amount).toFixed()}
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
                              style={[styles.prdName, styles.help]}>
                              {' '}
                              - ₹ {Math.round(order.discount).toFixed()}
                            </AppText>
                          </View>
                          {order.cartrequest.hasOwnProperty(
                            'loyaltyDiscount',
                          ) &&
                            Math.round(
                              order.cartrequest.loyaltyDiscount,
                            ).toFixed() > 0 && (
                              <View style={styles.orderItemInnerList}>
                                <AppText
                                  fontType={SF_PRO_DISPLAY_SEMIBOLD}
                                  style={[styles.prdName, styles.discount]}>
                                  Loyalty Discount
                                </AppText>
                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={[styles.prdName, styles.help]}>
                                  - ₹{' '}
                                  {Math.round(
                                    order.cartrequest.loyaltyDiscount,
                                  ).toFixed()}
                                </AppText>
                              </View>
                            )}

                          {Math.round(
                            order.cartrequest?.handlingCharges,
                          ).toFixed() > 0 && (
                            <View style={styles.orderItemInnerList}>
                              <AppText
                                fontType={SF_PRO_DISPLAY_SEMIBOLD}
                                style={[styles.prdName, styles.discount]}>
                                Handling Charges
                              </AppText>
                              <AppText
                                fontType={SF_PRO_DISPLAY}
                                style={[styles.prdName, styles.discount]}>
                                {' '}
                                ₹{' '}
                                {Math.round(
                                  order.cartrequest.handlingCharges,
                                ).toFixed()}
                              </AppText>
                            </View>
                          )}
                          <View style={styles.orderItemInnerList}>
                            <AppText
                              fontType={SF_PRO_DISPLAY_SEMIBOLD}
                              style={[styles.prdName, styles.discount]}>
                              Delivery Charges
                            </AppText>
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={[styles.prdName, styles.discount]}>
                              {' '}
                              ₹{' '}
                              {Math.round(
                                order.cartrequest.deliveryCharges,
                              ).toFixed()}
                            </AppText>
                          </View>

                          <View style={styles.orderItemInnerList}>
                            <AppText
                              fontType={SF_PRO_DISPLAY_BOLD}
                              style={[styles.prdName, styles.total]}>
                              Total
                            </AppText>
                            <AppText
                              fontType={SF_PRO_DISPLAY_BOLD}
                              style={[styles.prdName, styles.total]}>
                              ₹{' '}
                              {Math.round(
                                order.cartrequest.amountTotal,
                              ).toFixed()}
                            </AppText>
                          </View>
                        </View>

                        {item.hasOwnProperty('cartUpdated') && (
                          <>
                            {item.cartUpdated && (
                              <ModifiedOrderStmt
                                paidAmount={Math.round(
                                  order.cartrequest.amountTotal,
                                ).toFixed()}
                              />
                            )}
                          </>
                        )}

                        {item.refundStatus == 2 && (
                          <>
                            <View style={styles.rightPriceContainer}></View>
                            {item?.loyaltyRefund > 0 ||
                            item?.refundValue > 0 ? (
                              <>
                                <View style={styles.divider} />
                                {item.isOpen &&
                                (item.isCancelled ||
                                  (item.isDelivered &&
                                    item?.refundValue > 0)) ? (
                                  <View>
                                    <View
                                      style={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        paddingHorizontal: HORIZONTALMARGIN,
                                        top: 7,
                                      }}>
                                      <AppIcon
                                        iconType={IconType.fontAwsome}
                                        name="redo-alt"
                                        color="#868686"
                                        size={18}
                                      />
                                      <AppText
                                        fontType={SF_PRO_DISPLAY}
                                        style={styles.return}>
                                        Refund of ₹{' '}
                                        {item.isCancelled
                                          ? item.amountTotal
                                          : item.refundValue}{' '}
                                        processed
                                        {/* need to change to refundValue ,once refundValue gets captured */}
                                      </AppText>
                                    </View>
                                  </View>
                                ) : null}

                                {item.isOpen && item?.loyaltyRefund > 0 ? (
                                  <View>
                                    <View
                                      style={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        paddingHorizontal: HORIZONTALMARGIN,
                                        top: 7,
                                        marginTop: 10,
                                      }}>
                                      <AppIcon
                                        iconType={IconType.fontAwsome}
                                        name="redo-alt"
                                        color="#868686"
                                        size={18}
                                      />
                                      <AppText
                                        fontType={SF_PRO_DISPLAY}
                                        style={styles.return}>
                                        Refund of Loyalty cash{' '}
                                        {item?.loyaltyRefund} processed
                                        {/* need to change to refundValue ,once refundValue gets captured */}
                                      </AppText>
                                    </View>
                                  </View>
                                ) : null}
                                <View style={styles.divider} />
                              </>
                            ) : null}
                          </>
                        )}
                      </View>
                      <View style={styles.viewDetails}>
                        <TouchableOpacity
                          onPress={() => {
                            this.onViewLessPress(item, index, masterIndex);
                          }}>
                          <AppText
                            fontType={SF_PRO_DISPLAY_MEDIUM}
                            style={{
                              ...styles.serviceViewDetails,
                              fontSize: 16,
                            }}>
                            <Image
                              style={{height: 18, width: 18}}
                              source={require('../../../assets/minus.png')}
                              resizeMode="contain"
                            />{' '}
                            View Less
                          </AppText>
                        </TouchableOpacity>
                      </View>
                    </Collapsible>
                  )}

                  <View style={styles.helpCancelContainer}>
                    <TouchableOpacity onPress={() => this.needHelp(item)}>
                      <AppText
                        fontType={SF_PRO_DISPLAY_BOLD}
                        style={styles.help}>
                        Need help?
                      </AppText>
                    </TouchableOpacity>
                    <View style={styles.centerBadge}>
                      <GroceryBadge />
                    </View>
                    {order.isCancelled ? (
                      <TouchableOpacity onPress={() => this.cancelOrder(item)}>
                        <AppText
                          fontType={SF_PRO_DISPLAY_BOLD}
                          style={styles.reOrder}>
                          Re-Order
                        </AppText>
                      </TouchableOpacity>
                    ) : (
                      <>
                        {order['nonPerishableId'].orderStatus.toLowerCase() ===
                        'out for delivery' ? (
                          <AppText
                            fontType={SF_PRO_DISPLAY_BOLD}
                            style={{color: '#999'}}>
                            Cancel
                          </AppText>
                        ) : (
                          <TouchableOpacity
                            onPress={() => this.cancelOrder(item)}>
                            <AppText
                              fontType={SF_PRO_DISPLAY_SEMIBOLD}
                              style={styles.cancel}>
                              {order.isCancelled ? (
                                <AppText
                                  fontType={SF_PRO_DISPLAY_BOLD}
                                  style={styles.reOrder}>
                                  Re-Order
                                </AppText>
                              ) : !order.isCancelled && !order.isDelivered ? (
                                <AppText
                                  fontType={SF_PRO_DISPLAY_BOLD}
                                  style={styles.cancel}>
                                  Cancel
                                </AppText>
                              ) : (
                                <AppText
                                  fontType={SF_PRO_DISPLAY_BOLD}
                                  style={styles.reOrder}>
                                  'Re-order'
                                </AppText>
                              )}
                            </AppText>
                          </TouchableOpacity>
                        )}
                      </>
                    )}
                  </View>
                </View>
              );
            } else {
              return (
                <View style={styles.orderContainer}>
                  <View style={styles.ordertDetailTile}>
                    <AppIcon
                      iconType={IconType.materialCommunityIcons}
                      name="toolbox-outline"
                      color="#868686"
                      size={25}
                    />
                    <AppText fontType={SF_PRO_DISPLAY} style={styles.orderId}>
                      Order ID:
                      <AppText fontType={SF_PRO_DISPLAY} style={{fontSize: 15}}>
                        {' '}
                        #{item.id}
                      </AppText>
                    </AppText>
                    <AppText
                      fontType={SF_PRO_DISPLAY_MEDIUM}
                      style={styles.orderStatus}>
                      {item[perishability]?.orderStatus.toLowerCase() ===
                      'cancelled' ? (
                        <AppText
                          style={{...styles.orderStatus, color: '#D3455B'}}
                          fontType={SF_PRO_DISPLAY_MEDIUM}>
                          {item[perishability]?.orderStatus}
                        </AppText>
                      ) : (
                        <AppText
                          style={styles.orderStatus}
                          fontType={SF_PRO_DISPLAY_MEDIUM}>
                          {item[perishability]?.orderStatus}
                        </AppText>
                      )}
                    </AppText>
                  </View>
                  <View style={[styles.orderStatusContainer]}>
                    <View>
                      {item[perishability]?.orderStatus.toLowerCase() !==
                      'cancelled' ? (
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={styles.ordered}>
                          Ordered
                        </AppText>
                      ) : null}
                    </View>
                    <View style={[styles.statusOrderSlideCenterContainer]}>
                      {item[perishability]?.orderStatus.toLowerCase() ===
                      'cancelled' ? (
                        <></>
                      ) : (
                        <Slider
                          style={{
                            width: '90%',
                            height: 10,
                            marginHorizontal: '5%',
                          }}
                          minimumValue={0}
                          // {"1": "Under Process", "2": "Partner Assigned", "3": "Completed", "4": "Canceled"}
                          value={
                            item[perishability]?.orderStatus.toLowerCase() ===
                            'under process'
                              ? 1
                              : item[
                                  perishability
                                ]?.orderStatus.toLowerCase() === 'completed'
                              ? 2
                              : 1
                          }
                          maximumValue={2}
                          disabled={true}
                          minimumTrackTintColor={SECONDRY_COLOR}
                          thumbTintColor={SECONDRY_COLOR}
                          maximumTrackTintColor="#d8d8d8"
                          thumbStyle={{height: 8, width: 8}}
                        />
                      )}
                    </View>
                    <View style={styles.rightContainer}>
                      {item[perishability]?.orderStatus.toLowerCase() !==
                      'cancelled' ? (
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={styles.ordered}>
                          Expected
                        </AppText>
                      ) : null}
                    </View>
                  </View>

                  {item.isDelivered || item.isCancelled ? (
                    <View
                      style={[
                        styles.orderStatusContainer,
                        {justifyContent: 'space-between', marginTop: 0},
                      ]}>
                      <View>
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={{fontSize: 13.5}}>
                          Placed on
                        </AppText>
                        <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                          {moment(item.createdAt).format('DD MMM, hh:mm a')}
                        </AppText>
                      </View>

                      <View style={styles.rightContainer}>
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={{fontSize: 13.5}}>
                          on{' '}
                          <AppText style={{fontSize: 14}}>
                            {moment(
                              item[perishability]?.shipmentDeliveryDate,
                            ).format('DD MMM, hh:mm a') === 'Invalid date'
                              ? item[perishability]?.shipmentDeliveryDate
                              : moment(
                                  item[perishability]?.shipmentDeliveryDate,
                                )
                                  .format('DD MMM, hh:mm a')
                                  .substr(0, 6)}
                          </AppText>
                        </AppText>
                        <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                          {moment(
                            item[perishability]?.shipmentDeliveryDate,
                          ).format('DD MMM, hh:mm a') === 'Invalid date'
                            ? item[perishability]?.shipmentDeliveryDate
                            : moment(item[perishability]?.shipmentDeliveryDate)
                                .format('DD MMM, hh:mm a')
                                .substr(9, 16)}
                        </AppText>
                      </View>
                    </View>
                  ) : (
                    <View
                      style={[
                        styles.orderStatusContainer,
                        {justifyContent: 'space-between', marginTop: 0},
                      ]}>
                      <View>
                        <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                          {moment(item.createdAt).format('DD MMM, hh:mm a')}
                        </AppText>
                      </View>

                      <View style={styles.rightContainer}>
                        <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                          {moment(
                            item[perishability]?.shipmentDeliveryDate,
                          ).format('DD MMM, hh:mm a') === 'Invalid date'
                            ? item[perishability]?.shipmentDeliveryDate
                            : moment(
                                item[perishability]?.shipmentDeliveryDate,
                              ).format('DD MMM, hh:mm a')}
                        </AppText>
                      </View>
                    </View>
                  )}
                  <View style={styles.divider} />
                  {!item.isOpen ? (
                    <View>
                      <View
                        style={[
                          {
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            marginTop: 8,
                          },
                        ]}>
                        <View style={styles.orderDetaile}>
                          <View style={styles.ItemList}>
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={styles.serviceOrder}>
                              Total items:{' '}
                              {item[perishability]?.cartItem.length}
                            </AppText>
                          </View>
                        </View>
                        <View style={styles.rightContainer2}>
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={{fontSize: 16}}>
                            Rs. {item.amountTotal}
                          </AppText>
                          {item.isCancelled ? (
                            <View style={styles.refundStyle}>
                              <Image
                                style={styles.rotateImage}
                                source={require('../../../assets/rotate.png')}
                                resizeMode="contain"
                                size={22}
                              />
                              <AppText
                                fontType={SF_PRO_DISPLAY}
                                style={{fontSize: 14, fontWeight: 'bold'}}>
                                Refunded
                              </AppText>
                            </View>
                          ) : (
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={{
                                fontSize: 16,
                                paddingHorizontal: 3.8,
                                fontWeight: 'bold',
                              }}>
                              Paid
                            </AppText>
                          )}
                        </View>
                      </View>
                      <View style={styles.viewDetails}>
                        <TouchableOpacity
                          // style={styles.otherContainer}
                          onPress={() => {
                            this.onOtherPress(item, index, masterIndex);
                          }}>
                          <AppText
                            fontType={SF_PRO_DISPLAY_MEDIUM}
                            style={{
                              ...styles.serviceViewDetails,
                              fontSize: 16,
                            }}>
                            <Image
                              style={{height: 18, width: 18}}
                              source={require('../../../assets/plus.png')}
                              resizeMode="contain"
                            />{' '}
                            View Details
                          </AppText>
                        </TouchableOpacity>
                        {this.ratings(item)}
                      </View>
                    </View>
                  ) : null}
                  {this.state.isLoadingOrder ? (
                    <View
                      style={{
                        ...styles.progrssBar,
                        backgroundColor: 'tranparent',
                      }}>
                      <Progressbar color={PRIMARY_COLOR} size="small" />
                    </View>
                  ) : (
                    <Collapsible collapsed={!item.isOpen}>
                      <View style={styles.orderItemList}>
                        {item.cartrequest && !item[cartPerishability] && (
                          <View style={styles.shipmentContainer}>
                            <AppText
                              style={[
                                styles.orderStatusContainer,
                                {marginTop: 0, paddingHorizontal: 0},
                              ]}
                              fontType={SF_PRO_DISPLAY}>
                              Shipment 1 of{' '}
                              {!item.nonPerishableId && item.perishableId
                                ? '1'
                                : '1'}
                            </AppText>

                            {item.isCancelled ? (
                              <AppText
                                style={[
                                  styles.orderStatusContainer,
                                  {marginTop: 0, paddingHorizontal: 0},
                                ]}
                                // style={{...styles.orderStatus, color: '#D3455B'}}
                                fontType={SF_PRO_DISPLAY_MEDIUM}>
                                {item[perishability]?.orderStatus}
                              </AppText>
                            ) : item.isDelivered ? (
                              <AppText
                                style={[
                                  styles.orderStatus,
                                  {
                                    marginTop: 0,
                                    paddingHorizontal: 0,
                                    color: '#1AAE9F',
                                  },
                                ]}
                                fontType={SF_PRO_DISPLAY_MEDIUM}>
                                {item[perishability]?.orderStatus}
                              </AppText>
                            ) : (
                              <AppText
                                style={[
                                  styles.orderStatus,
                                  {marginTop: 0, paddingHorizontal: 0},
                                ]}
                                fontType={SF_PRO_DISPLAY_MEDIUM}>
                                {item[perishability]?.orderStatus}
                                {'\n'}
                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={styles.date}>
                                  {moment(
                                    item[perishability]?.shipmentDeliveryDate,
                                  ).format('DD MMM, hh:mm a') === 'Invalid date'
                                    ? item[perishability]?.shipmentDeliveryDate
                                    : moment(
                                        item[perishability]
                                          ?.shipmentDeliveryDate,
                                      ).format('DD MMM, hh:mm a')}
                                </AppText>
                              </AppText>
                            )}
                          </View>
                        )}

                        <View>
                          {console.log(
                            'HHHHH',
                            item.cartrequest[cartPerishability],
                            item.id,
                          )}
                          {item.cartrequest[cartPerishability] != undefined &&
                            item.cartrequest[cartPerishability].cartItem.map(
                              (prd, index) => {
                                console.log('TTTTTT', prd);
                                return (
                                  <View
                                    style={{
                                      ...styles.orderStatusContainer,

                                      flex: 1,
                                      paddingHorizontal: 0,
                                      flexDirection: 'row',
                                      justifyContent: 'space-between',
                                    }}>
                                    {item.isCancelled ? (
                                      <Image
                                        style={{height: 30, width: 30}}
                                        source={require('../../../assets/cancelled.png')}
                                        resizeMode="contain"
                                      />
                                    ) : prd.status.toLowerCase() ===
                                      'pending' ? (
                                      <Image
                                        style={{height: 30, width: 30}}
                                        source={require('../../../assets/pending.png')}
                                        resizeMode="contain"
                                      />
                                    ) : prd.status.toLowerCase() ===
                                      'cancelled' ? (
                                      <Image
                                        style={{height: 30, width: 30}}
                                        source={require('../../../assets/cancelled.png')}
                                        resizeMode="contain"
                                      />
                                    ) : prd.status.toLowerCase() ===
                                        'out for delivery' ||
                                      prd.status.toLowerCase() ===
                                        'completed' ? (
                                      <Image
                                        style={{height: 30, width: 30}}
                                        source={require('../../../assets/delivered.png')}
                                        resizeMode="contain"
                                      />
                                    ) : (
                                      <Image
                                        style={{height: 30, width: 30}}
                                        source={require('../../../assets/tick.png')}
                                        resizeMode="contain"
                                      />
                                    )}

                                    <AppText
                                      fontType={SF_PRO_DISPLAY}
                                      style={{
                                        fontSize: 14,
                                        width: '45%',
                                      }}>
                                      {prd.brand}-{prd.name}
                                      {'\n'}
                                      <AppText
                                        fontType={SF_PRO_DISPLAY}
                                        style={{
                                          fontSize: 14,
                                        }}>
                                        <AppText
                                          style={{
                                            fontSize: 14,
                                          }}>
                                          {prd.unit}
                                        </AppText>
                                      </AppText>
                                    </AppText>

                                    <AppText
                                      fontType={SF_PRO_DISPLAY}
                                      style={{
                                        fontSize: 14,
                                        width: '16%',
                                        marginHorizontal: '4.5%',
                                      }}>
                                      x{prd.count}
                                    </AppText>

                                    <AppText
                                      fontType={SF_PRO_DISPLAY}
                                      style={{
                                        fontSize: 14,
                                        width: '30%',
                                        justifyContent: 'flex-end',
                                      }}>
                                      Rs. {+prd.totalAmount.toFixed(2)}
                                    </AppText>
                                  </View>
                                );
                              },
                            )}
                          <View style={[styles.orderDivider]} />

                          <View
                            style={[
                              styles.orderItemInnerList,
                              {marginTop: '5%'},
                            ]}>
                            <AppText
                              fontType={SF_PRO_DISPLAY_SEMIBOLD}
                              style={[styles.prdName, styles.sunTotal]}>
                              Subtotal
                            </AppText>
                            <AppText
                              fontType={SF_PRO_DISPLAY_SEMIBOLD}
                              style={[styles.prdName, styles.sunTotal]}>
                              ₹ {Math.round(order.amount).toFixed()}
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
                              style={[styles.prdName, styles.help]}>
                              {' '}
                              - ₹ {Math.round(order.discount).toFixed()}
                            </AppText>
                          </View>

                          {order.cartrequest.hasOwnProperty(
                            'loyaltyDiscount',
                          ) &&
                            Math.round(
                              order.cartrequest.loyaltyDiscount,
                            ).toFixed() > 0 && (
                              <View style={styles.orderItemInnerList}>
                                <AppText
                                  fontType={SF_PRO_DISPLAY_SEMIBOLD}
                                  style={[styles.prdName, styles.discount]}>
                                  Loyalty Discount
                                </AppText>
                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={[styles.prdName, styles.help]}>
                                  - ₹{' '}
                                  {Math.round(
                                    order.cartrequest.loyaltyDiscount,
                                  ).toFixed()}
                                </AppText>
                              </View>
                            )}

                          {Math.round(
                            order.cartrequest?.handlingCharges,
                          ).toFixed() > 0 && (
                            <View style={styles.orderItemInnerList}>
                              <AppText
                                fontType={SF_PRO_DISPLAY_SEMIBOLD}
                                style={[styles.prdName, styles.discount]}>
                                Handling Charges
                              </AppText>
                              <AppText
                                fontType={SF_PRO_DISPLAY}
                                style={[styles.prdName, styles.discount]}>
                                {' '}
                                ₹{' '}
                                {Math.round(
                                  order.cartrequest.handlingCharges,
                                ).toFixed()}
                              </AppText>
                            </View>
                          )}

                          <View style={styles.orderItemInnerList}>
                            <AppText
                              fontType={SF_PRO_DISPLAY_SEMIBOLD}
                              style={[styles.prdName, styles.discount]}>
                              Delivery Charges
                            </AppText>
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={[styles.prdName, styles.discount]}>
                              {' '}
                              ₹{' '}
                              {Math.round(
                                order.cartrequest.deliveryCharges,
                              ).toFixed()}
                            </AppText>
                          </View>

                          <View style={styles.orderItemInnerList}>
                            <AppText
                              fontType={SF_PRO_DISPLAY_BOLD}
                              style={[styles.prdName, styles.total]}>
                              Total
                            </AppText>
                            <AppText
                              fontType={SF_PRO_DISPLAY_BOLD}
                              style={[styles.prdName, styles.total]}>
                              ₹{' '}
                              {Math.round(
                                order.cartrequest.amountTotal,
                              ).toFixed()}
                            </AppText>
                          </View>
                        </View>

                        {item.hasOwnProperty('cartUpdated') && (
                          <>
                            {item.cartUpdated && (
                              <ModifiedOrderStmt
                                paidAmount={Math.round(
                                  order.cartrequest.amountTotal,
                                ).toFixed()}
                              />
                            )}
                          </>
                        )}

                        {item.refundStatus == 2 && (
                          <>
                            <View style={styles.rightPriceContainer}></View>
                            {item?.loyaltyRefund > 0 ||
                            item?.refundValue > 0 ? (
                              <>
                                <View style={styles.divider} />
                                {item.isOpen &&
                                (item.isCancelled ||
                                  (item.isDelivered &&
                                    item?.refundValue > 0)) ? (
                                  <View>
                                    <View
                                      style={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        paddingHorizontal: HORIZONTALMARGIN,
                                        top: 7,
                                      }}>
                                      <AppIcon
                                        iconType={IconType.fontAwsome}
                                        name="redo-alt"
                                        color="#868686"
                                        size={18}
                                      />
                                      <AppText
                                        fontType={SF_PRO_DISPLAY}
                                        style={styles.return}>
                                        Refund of ₹{' '}
                                        {item.isCancelled
                                          ? item.amountTotal
                                          : item.refundValue}{' '}
                                        processed
                                        {/* need to change to refundValue ,once refundValue gets captured */}
                                      </AppText>
                                    </View>
                                  </View>
                                ) : null}

                                {item.isOpen && item?.loyaltyRefund > 0 ? (
                                  <View>
                                    <View
                                      style={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        paddingHorizontal: HORIZONTALMARGIN,
                                        top: 7,
                                        marginTop: 10,
                                      }}>
                                      <AppIcon
                                        iconType={IconType.fontAwsome}
                                        name="redo-alt"
                                        color="#868686"
                                        size={18}
                                      />
                                      <AppText
                                        fontType={SF_PRO_DISPLAY}
                                        style={styles.return}>
                                        Refund of Loyalty cash{' '}
                                        {item?.loyaltyRefund} processed
                                        {/* need to change to refundValue ,once refundValue gets captured */}
                                      </AppText>
                                    </View>
                                  </View>
                                ) : null}
                                <View style={styles.divider} />
                              </>
                            ) : null}
                          </>
                        )}
                      </View>
                      <View style={styles.viewDetails}>
                        <TouchableOpacity
                          onPress={() => {
                            this.onViewLessPress(item, index, masterIndex);
                          }}>
                          <AppText
                            fontType={SF_PRO_DISPLAY_MEDIUM}
                            style={{
                              ...styles.serviceViewDetails,
                              fontSize: 16,
                            }}>
                            <Image
                              style={{height: 18, width: 18}}
                              source={require('../../../assets/minus.png')}
                              resizeMode="contain"
                            />{' '}
                            View Less
                          </AppText>
                        </TouchableOpacity>
                      </View>
                    </Collapsible>
                  )}

                  <View style={styles.helpCancelContainer}>
                    <TouchableOpacity onPress={() => this.needHelp(item)}>
                      <AppText
                        fontType={SF_PRO_DISPLAY_BOLD}
                        style={styles.help}>
                        Need help?
                      </AppText>
                    </TouchableOpacity>
                    <View style={styles.centerBadge}>
                      {item.hasOwnProperty('subscribeId') ? (
                        item.subscribeId.length > 2 ? (
                          <SubBadge />
                        ) : (
                          <GroceryBadge />
                        )
                      ) : (
                        <GroceryBadge />
                      )}
                    </View>
                    {item.hasOwnProperty('subscribeId') ? null : (
                      <>
                        {order.isCancelled ? (
                          <TouchableOpacity
                            onPress={() => this.cancelOrder(item)}>
                            <AppText
                              fontType={SF_PRO_DISPLAY_BOLD}
                              style={styles.reOrder}>
                              Re-Order
                            </AppText>
                          </TouchableOpacity>
                        ) : (
                          <>
                            {order[perishability].orderStatus.toLowerCase() ===
                            'out for delivery' ? (
                              <AppText
                                fontType={SF_PRO_DISPLAY_BOLD}
                                style={{color: '#999'}}>
                                Cancel
                              </AppText>
                            ) : (
                              <TouchableOpacity
                                onPress={() => this.cancelOrder(item)}>
                                <AppText
                                  fontType={SF_PRO_DISPLAY_SEMIBOLD}
                                  style={styles.cancel}>
                                  {order.isCancelled ? (
                                    <AppText
                                      fontType={SF_PRO_DISPLAY_BOLD}
                                      style={styles.reOrder}>
                                      Re-Order
                                    </AppText>
                                  ) : !order.isCancelled &&
                                    !order.isDelivered ? (
                                    <AppText
                                      fontType={SF_PRO_DISPLAY_BOLD}
                                      style={styles.cancel}>
                                      Cancel
                                    </AppText>
                                  ) : (
                                    <AppText
                                      fontType={SF_PRO_DISPLAY_BOLD}
                                      style={styles.reOrder}>
                                      'Re-order'
                                    </AppText>
                                  )}
                                </AppText>
                              </TouchableOpacity>
                            )}
                          </>
                        )}
                      </>
                    )}
                  </View>
                </View>
              );
            }
          }
        } else if (item.orderType === 'marketplace') {
          return (
            <View style={styles.orderContainer}>
              <View style={styles.ordertDetailTile}>
                <AppIcon
                  iconType={IconType.materialCommunityIcons}
                  name="toolbox-outline"
                  color="#868686"
                  size={22}
                />
                <AppText fontType={SF_PRO_DISPLAY} style={styles.orderId}>
                  Order ID #{item.id}
                </AppText>
                <AppText
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={{
                    ...styles.orderStatus,
                    color: this.getColorByStatus(item.statusCode),
                  }}>
                  {this.getValueByKey(enums.statusEnum, `${item.statusCode}`)}
                </AppText>
              </View>
              <View style={styles.orderStatusContainer}>
                <View>
                  <AppText fontType={SF_PRO_DISPLAY} style={styles.ordered}>
                    Ordered
                  </AppText>
                </View>
                <View style={styles.statusOrderSlideCenterContainer}>
                  {item.statusCode === 1 || item.statusCode === 2 ? (
                    <>
                      <Slider
                        style={{
                          width: '90%',
                          height: 10,
                          marginHorizontal: '5%',
                        }}
                        minimumValue={0}
                        value={item.statusCode}
                        maximumValue={2}
                        disabled={true}
                        minimumTrackTintColor={SECONDRY_COLOR}
                        thumbTintColor={SECONDRY_COLOR}
                        maximumTrackTintColor="#d8d8d8"
                        thumbStyle={{height: 8, width: 8}}
                      />
                    </>
                  ) : (
                    <></>
                  )}
                </View>
                <View style={styles.rightContainer}>
                  <AppText fontType={SF_PRO_DISPLAY} style={styles.ordered}>
                    Expected
                  </AppText>
                </View>
              </View>

              <View
                style={[
                  styles.orderStatusContainer,
                  {justifyContent: 'space-between', marginTop: 0},
                ]}>
                <View>
                  <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                    {moment(item.createdAt).format('DD MMM, hh:mm a')}
                  </AppText>
                </View>

                <View style={styles.rightContainer}>
                  <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                    {moment(item.sellerExpectedDelivery).format(
                      'DD MMM, hh:mm a',
                    )}
                  </AppText>
                </View>
              </View>

              <View style={styles.divider} />
              {!item.isOpen ? (
                <View>
                  <View style={styles.orderDetaile}>
                    <View style={styles.ItemList}>
                      <AppText
                        fontType={SF_PRO_DISPLAY}
                        style={styles.serviceOrder}>
                        Total items: {item.cart.length}
                      </AppText>
                    </View>
                  </View>
                  <View style={styles.viewDetails}>
                    <TouchableOpacity
                      // style={styles.otherContainer}
                      onPress={() => {
                        this.onOtherPress(item, index, masterIndex);
                      }}>
                      <AppText
                        fontType={SF_PRO_DISPLAY_MEDIUM}
                        style={{...styles.serviceViewDetails, fontSize: 16}}>
                        <Image
                          style={{height: 18, width: 18}}
                          source={require('../../../assets/plus.png')}
                          resizeMode="contain"
                        />{' '}
                        View Details
                      </AppText>
                    </TouchableOpacity>
                    {this.ratings(item)}
                  </View>
                </View>
              ) : null}
              <Collapsible collapsed={!item.isOpen}>
                <View style={styles.orderItemList}>
                  {item.cart && (
                    <View style={styles.shipmentContainer}>
                      <AppText
                        style={[
                          styles.orderStatusContainer,
                          {marginTop: 0, paddingHorizontal: 0},
                        ]}
                        fontType={SF_PRO_DISPLAY}>
                        Shipment 1 of 1
                      </AppText>

                      <AppText
                        style={[
                          styles.orderStatusContainer,
                          {marginTop: 0, paddingHorizontal: 0},
                        ]}
                        fontType={SF_PRO_DISPLAY}>
                        {this.getValueByKey(
                          enums.statusEnum,
                          `${item.statusCode}`,
                        )}
                      </AppText>
                    </View>
                  )}

                  <View>
                    {item.cart.map((prd, index) => {
                      return (
                        <View
                          style={[
                            styles.orderStatusContainer,
                            {
                              flex: 1,
                              justifyContent: 'space-between',
                              paddingHorizontal: 0,
                              flexDirection: 'row',
                            },
                          ]}>
                          <Image
                            style={{height: 30, width: 30}}
                            source={require('../../../assets/tick.png')}
                            resizeMode="contain"
                          />
                          {/* {item.isCancelled ? (
                              <Image
                                style={{height: 30, width: 30}}
                                source={require('../../../assets/cancelled.png')}
                                resizeMode="contain"
                              />
                            ) : prd.status.toLowerCase() === 'pending' ? (
                              <Image
                                style={{height: 30, width: 30}}
                                source={require('../../../assets/pending.png')}
                                resizeMode="contain"
                              />
                            ) : 
                               prd.status.toLowerCase() === 'out for delivery' ||
                              prd.status.toLowerCase() === 'completed' ? (
                                                            <Image
                                style={{height: 30, width: 30}}
                                source={require('../../../assets/delivered.png')}
                                resizeMode="contain"
                              />
                            ) : (
                              <Image
                                style={{height: 30, width: 30}}
                                source={require('../../../assets/tick.png')}
                                resizeMode="contain"
                              />
                            )} */}
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={{
                              fontSize: 14,
                              width: '45%',
                            }}>
                            {prd.brand}-{prd.name}
                            {'\n'}
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={{
                                fontSize: 14,
                              }}>
                              <AppText
                                style={{
                                  fontSize: 14,
                                }}>
                                {prd.unit}
                              </AppText>
                            </AppText>
                          </AppText>

                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={{
                              fontSize: 14,
                              width: '16%',
                              marginHorizontal: '4.5%',
                            }}>
                            x{prd.qty}
                          </AppText>
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={{
                              fontSize: 14,
                              width: '30%',
                              justifyContent: 'flex-end',
                            }}>
                            ₹ {parseFloat(prd.priceDiscounted)}
                          </AppText>
                        </View>
                      );
                    })}
                    <View style={[styles.orderDivider]} />

                    <View
                      style={[styles.orderItemInnerList, {marginTop: '5%'}]}>
                      <AppText
                        fontType={SF_PRO_DISPLAY_SEMIBOLD}
                        style={[styles.prdName, styles.sunTotal]}>
                        Subtotal
                      </AppText>
                      <AppText
                        fontType={SF_PRO_DISPLAY_SEMIBOLD}
                        style={[styles.prdName, styles.sunTotal]}>
                        ₹ {Math.round(item.amount).toFixed()}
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
                        style={[styles.prdName, styles.help]}>
                        {' '}
                        - ₹ {Math.round(item.discount).toFixed()}
                      </AppText>
                    </View>

                    {order.cartrequest.hasOwnProperty('loyaltyDiscount') &&
                      Math.round(order.cartrequest.loyaltyDiscount).toFixed() >
                        0 && (
                        <View style={styles.orderItemInnerList}>
                          <AppText
                            fontType={SF_PRO_DISPLAY_SEMIBOLD}
                            style={[styles.prdName, styles.discount]}>
                            Loyalty Discount
                          </AppText>
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={[styles.prdName, styles.help]}>
                            - ₹{' '}
                            {Math.round(
                              order.cartrequest.loyaltyDiscount,
                            ).toFixed()}
                          </AppText>
                        </View>
                      )}

                    {item.couponDiscount > 0 ? (
                      <View style={styles.orderItemInnerList}>
                        <AppText
                          fontType={SF_PRO_DISPLAY_SEMIBOLD}
                          style={[styles.prdName, styles.discount]}>
                          Coupon Discount
                        </AppText>
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={[styles.prdName, styles.help]}>
                          {' '}
                          - ₹ {Math.round(item.couponDiscount).toFixed()}
                        </AppText>
                      </View>
                    ) : (
                      <></>
                    )}

                    <View style={styles.orderItemInnerList}>
                      <AppText
                        fontType={SF_PRO_DISPLAY_SEMIBOLD}
                        style={[styles.prdName, styles.total]}>
                        Total
                      </AppText>
                      <AppText
                        fontType={SF_PRO_DISPLAY_SEMIBOLD}
                        style={[styles.prdName, styles.total]}>
                        ₹ {Math.round(item.amountTotal).toFixed()}
                      </AppText>
                    </View>
                  </View>
                  <View style={styles.rightPriceContainer}></View>

                  {item?.loyaltyRefund > 0 || item.isCancelled ? (
                    <>
                      <View style={styles.divider} />
                      {item.isOpen &&
                      (item.isCancelled ||
                        (item.isDelivered && item?.refundValue > 0)) ? (
                        <View>
                          <View
                            style={{
                              flexDirection: 'row',
                              alignItems: 'center',
                              paddingHorizontal: HORIZONTALMARGIN,
                              top: 7,
                            }}>
                            <AppIcon
                              iconType={IconType.fontAwsome}
                              name="redo-alt"
                              color="#868686"
                              size={18}
                            />
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={styles.return}>
                              Refund of ₹{' '}
                              {item.isCancelled
                                ? item.amountTotal
                                : item.refundValue}{' '}
                              processed
                              {/* need to change to refundValue ,once refundValue gets captured */}
                            </AppText>
                          </View>
                        </View>
                      ) : null}

                      {item.isOpen && item?.loyaltyRefund > 0 ? (
                        <View>
                          <View
                            style={{
                              flexDirection: 'row',
                              alignItems: 'center',
                              paddingHorizontal: HORIZONTALMARGIN,
                              top: 7,
                              marginTop: 10,
                            }}>
                            <AppIcon
                              iconType={IconType.fontAwsome}
                              name="redo-alt"
                              color="#868686"
                              size={18}
                            />
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={styles.return}>
                              Refund of Loyalty cash {item?.loyaltyRefund}{' '}
                              processed
                              {/* need to change to refundValue ,once refundValue gets captured */}
                            </AppText>
                          </View>
                        </View>
                      ) : null}
                      <View style={styles.divider} />
                    </>
                  ) : null}
                </View>
                <View style={styles.viewDetails}>
                  <TouchableOpacity
                    onPress={() => {
                      this.onViewLessPress(item, index, masterIndex);
                    }}>
                    <AppText
                      fontType={SF_PRO_DISPLAY_MEDIUM}
                      style={{...styles.serviceViewDetails, fontSize: 16}}>
                      <Image
                        style={{height: 18, width: 18}}
                        source={require('../../../assets/minus.png')}
                        resizeMode="contain"
                      />{' '}
                      View Less
                    </AppText>
                  </TouchableOpacity>
                </View>
              </Collapsible>

              <View style={styles.helpCancelContainer}>
                <TouchableOpacity onPress={() => this.needHelp(item)}>
                  <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.help}>
                    Need help?
                  </AppText>
                </TouchableOpacity>
                <View style={styles.centerBadge}>
                  <GroceryBadge />
                </View>
                {/* {order.isCancelled ? (
                <TouchableOpacity onPress={() => this.cancelOrder(item)}>
                  <AppText
                    fontType={SF_PRO_DISPLAY_SEMIBOLD}
                    style={styles.cancel}>
                    Re-Order
                  </AppText>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity onPress={() => this.cancelOrder(item)}>
                  <AppText
                    fontType={SF_PRO_DISPLAY_SEMIBOLD}
                    style={styles.cancel}>
                    {order.isCancelled
                      ? 'Re-Order'
                      : !order.isCancelled && !order.isDelivered
                      ? 'Cancel'
                      : 'Re-order'}
                  </AppText>
                </TouchableOpacity>
              )} */}

                <TouchableOpacity
                  onPress={() =>
                    item.statusCode === 2
                      ? {}
                      : this.marketOrderCancelConfirmation(item)
                  }>
                  <AppText
                    fontType={SF_PRO_DISPLAY_BOLD}
                    style={[
                      styles.cancel,
                      {
                        color: this.getCancelColorByStatus(item.statusCode),
                      },
                    ]}>
                    {/* {order.isCancelled
                  ? 'Re-Order'
                  : !order.isCancelled && !order.isDelivered
                  ? 'Cancel booking'
                  : 'Re-order'} */}
                    {item.statusCode === 1 || item.statusCode === 2 ? (
                      'Cancel'
                    ) : (
                      <>
                        <AppText
                          fontType={SF_PRO_DISPLAY_BOLD}
                          style={[
                            styles.cancel,
                            {
                              color: '#FFD16B',
                            },
                          ]}></AppText>
                      </>
                    )}
                  </AppText>
                </TouchableOpacity>
              </View>
            </View>
          );
        } else if (item.orderType === 'event') {
        }
      }
    }

    if (
      this.state.selectedOrderType == 1 ||
      this.state.selectedOrderType == 4
    ) {
      if (typeof item.isSchedule != 'undefined') {
        console.log('itemSUBBBB');
        if (item.product) {
          return (
            <View style={styles.orderContainer}>
              <View style={styles.ordertDetailTile}>
                <SubTime width={25} height={25} />
                <AppText fontType={SF_PRO_DISPLAY} style={styles.orderId}>
                  Schedule ID #{item._id}
                </AppText>
                <AppText
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={
                    {
                      // color: this.getColorByStatus(item.orderData.statusCode),
                    }
                  }>
                  {item.isDeliverd && 'Completed'}
                  {item.isCancled && 'Canceled'}
                  {!item.isDeliverd && !item.isCancled && 'Upcoming'}
                </AppText>
              </View>

              {item.isOpen ? (
                this.renderDetailsViewSub(item, index, masterIndex)
              ) : (
                <>
                  <View style={styles.orderStatusContainer}>
                    <View>
                      <AppText
                        fontType={SF_PRO_DISPLAY}
                        style={styles.serviceOrder}>
                        {item.isDeliverd ? 'Placed On' : 'Arriving by'}
                      </AppText>
                      {/* <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                        {moment(item.dates).format('DD MMM, hh:mm a')}
                      </AppText> */}
                    </View>
                    <View style={styles.statusCenterContainer}></View>
                    <View style={styles.rightContainer}>
                      {/* <AppText
                        fontType={SF_PRO_DISPLAY}
                        style={styles.serviceOrder}>
                        Time
                      </AppText> */}
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                        {item.product.selectedTime}
                      </AppText>
                    </View>
                  </View>
                  <View style={[styles.divider]} />
                  <View
                    style={[
                      {
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        marginTop: 8,
                      },
                    ]}>
                    <View style={styles.orderDetaile}>
                      <View style={styles.ItemList}>
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={styles.serviceOrder}>
                          Total items: 01
                        </AppText>
                      </View>
                    </View>
                  </View>
                  <View style={styles.viewDetails}>
                    <AppText
                      onPress={() => {
                        this.onOtherPress(item, index, masterIndex);
                      }}
                      fontType={SF_PRO_DISPLAY_MEDIUM}
                      style={{
                        ...styles.serviceViewDetails,
                        fontSize: 16,
                        marginTop: 20,
                      }}>
                      <Image
                        style={{height: 18, width: 18}}
                        source={require('../../../assets/plus.png')}
                        resizeMode="contain"
                      />
                      View Details
                    </AppText>
                  </View>
                </>
              )}
              <View style={styles.helpCancelContainer}>
                <TouchableOpacity onPress={() => this.needHelp(item)}>
                  <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.help}>
                    Need help?
                  </AppText>
                </TouchableOpacity>
                <View style={styles.centerBadge}>
                  <SubBadge />
                </View>

                {moment(item.dates)
                  .startOf('day')
                  .isAfter(moment().add(48, 'hours')) ? (
                  <TouchableOpacity
                    onPress={() =>
                      this.props.navigation.navigate('EditSubscription', {
                        type: 2,
                        data: null,
                        activeDate: item.dates,
                        sheduledId: item._id,
                        cQty: item.quantity,
                        subId: item.mySubscribeId,
                      })
                    }>
                    <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.help}>
                      Edit Delivery
                    </AppText>
                  </TouchableOpacity>
                ) : (
                  <Popover
                    backgroundStyle={{opacity: 0}}
                    popoverStyle={{
                      backgroundColor: '#4b5c6b',
                      padding: 10,
                      borderRadius: 10,
                    }}
                    from={
                      <TouchableOpacity>
                        <AppText
                          fontType={SF_PRO_DISPLAY_BOLD}
                          style={[styles.help, {color: 'gray'}]}>
                          Edit Delivery
                        </AppText>
                      </TouchableOpacity>
                    }>
                    <AppText style={{color: 'white'}}>
                      This order is already placed. Upcoming deliveries can only
                      be edited 48 hours in advance
                    </AppText>
                  </Popover>
                )}
              </View>
            </View>
          );
        }
      } else {
        console.log('elseblockkk', item.createdAt);
        var order = item;
        if (item.orderType === 'retail' && item.hasOwnProperty('subscribeId')) {
          console.log('renderretailssssff', item);
          var perishability =
            item.nonPerishableId && item.perishableId
              ? 'Both'
              : item.nonPerishableId
              ? 'nonPerishableId'
              : 'perishableId';
          var cartPerishability =
            item.nonPerishableId && item.perishableId
              ? 'Both'
              : item.nonPerishableId
              ? 'nonPerishable'
              : 'perishable';

          if (perishability === 'Both') {
            let statusArr = [];

            statusArr.push(
              this.getKeyByStatus(
                item['nonPerishableId'].orderStatus.toLowerCase(),
              ),
            );
            statusArr.push(
              this.getKeyByStatus(
                item['perishableId'].orderStatus.toLowerCase(),
              ),
            );
            let finalStatus = 0;
            finalStatus = Math.min(...statusArr);
            return (
              <View style={styles.orderContainer}>
                <View style={styles.ordertDetailTile}>
                  <AppIcon
                    iconType={IconType.materialCommunityIcons}
                    name="toolbox-outline"
                    color="#868686"
                    size={25}
                  />
                  <AppText fontType={SF_PRO_DISPLAY} style={styles.orderId}>
                    Order ID:
                    <AppText fontType={SF_PRO_DISPLAY} style={{fontSize: 15}}>
                      {' '}
                      #{item.id}
                    </AppText>
                  </AppText>

                  <AppText
                    fontType={SF_PRO_DISPLAY_MEDIUM}
                    style={styles.orderStatus}>
                    {this.getValueByKeyOrder(finalStatus).toLowerCase() ===
                    'cancelled' ? (
                      <AppText
                        style={{...styles.orderStatus, color: '#D3455B'}}
                        fontType={SF_PRO_DISPLAY_MEDIUM}>
                        {this.getValueByKeyOrder(finalStatus)}
                      </AppText>
                    ) : (
                      <AppText
                        style={styles.orderStatus}
                        fontType={SF_PRO_DISPLAY_MEDIUM}>
                        {this.getValueByKeyOrder(finalStatus)}
                      </AppText>
                    )}
                  </AppText>
                </View>
                <View style={[styles.orderStatusContainer]}>
                  <View>
                    {this.getValueByKeyOrder(finalStatus).toLowerCase() !==
                    'cancelled' ? (
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.ordered}>
                        Ordered
                      </AppText>
                    ) : null}
                  </View>
                  <View style={[styles.statusOrderSlideCenterContainer]}>
                    {this.getValueByKeyOrder(finalStatus).toLowerCase() ===
                    'cancelled' ? (
                      <></>
                    ) : (
                      <Slider
                        style={{
                          width: '90%',
                          height: 10,
                          marginHorizontal: '5%',
                        }}
                        minimumValue={0}
                        // {"1": "Under Process", "2": "Partner Assigned", "3": "Completed", "4": "Canceled"}
                        value={
                          // item['nonPerishableId'].orderStatus.toLowerCase() ===
                          // 'under process'
                          //   ? 1
                          //   : item[
                          //       'nonPerishableId'
                          //     ].orderStatus.toLowerCase() === 'completed'
                          //   ? 2
                          //   : 1
                          this.getValueByKeyOrder(finalStatus).toLowerCase() ===
                          'under process'
                            ? 1
                            : this.getValueByKeyOrder(
                                finalStatus,
                              ).toLowerCase() === 'completed'
                            ? 2
                            : 1
                        }
                        maximumValue={2}
                        disabled={true}
                        minimumTrackTintColor={SECONDRY_COLOR}
                        thumbTintColor={SECONDRY_COLOR}
                        maximumTrackTintColor="#d8d8d8"
                        thumbStyle={{height: 8, width: 8}}
                      />
                    )}
                  </View>
                  <View style={styles.rightContainer}>
                    {this.getValueByKeyOrder(finalStatus).toLowerCase() !==
                    'cancelled' ? (
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.ordered}>
                        Expected
                      </AppText>
                    ) : null}
                  </View>
                </View>

                {item.isDelivered || item.isCancelled ? (
                  <View
                    style={[
                      styles.orderStatusContainer,
                      {justifyContent: 'space-between', marginTop: 0},
                    ]}>
                    <View>
                      <AppText
                        fontType={SF_PRO_DISPLAY}
                        style={{fontSize: 13.5}}>
                        Placed on
                      </AppText>
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                        {moment(item.createdAt).format('DD MMM, hh:mm a')}
                      </AppText>
                    </View>

                    <View style={styles.rightContainer}>
                      <AppText
                        fontType={SF_PRO_DISPLAY}
                        style={{fontSize: 13.5}}>
                        on{' '}
                        <AppText style={{fontSize: 14}}>
                          {moment(
                            item['nonPerishableId'].shipmentDeliveryDate,
                          ).format('DD MMM, hh:mm a') === 'Invalid date'
                            ? item['nonPerishableId'].shipmentDeliveryDate
                            : moment(
                                item['nonPerishableId'].shipmentDeliveryDate,
                              )
                                .format('DD MMM, hh:mm a')
                                .substr(0, 6)}
                        </AppText>
                      </AppText>
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                        {moment(
                          item['nonPerishableId'].shipmentDeliveryDate,
                        ).format('DD MMM, hh:mm a') === 'Invalid date'
                          ? item['nonPerishableId'].shipmentDeliveryDate
                          : moment(item['nonPerishableId'].shipmentDeliveryDate)
                              .format('DD MMM, hh:mm a')
                              .substr(9, 16)}
                      </AppText>
                    </View>
                  </View>
                ) : (
                  <View
                    style={[
                      styles.orderStatusContainer,
                      {justifyContent: 'space-between', marginTop: 0},
                    ]}>
                    <View>
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                        {moment(item.createdAt).format('DD MMM, hh:mm a')}
                      </AppText>
                    </View>

                    <View style={styles.rightContainer}>
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                        {moment(
                          item['perishableId'].shipmentDeliveryDate,
                        ).format('DD MMM, hh:mm a') === 'Invalid date'
                          ? item['perishableId'].shipmentDeliveryDate
                          : moment(
                              item['perishableId'].shipmentDeliveryDate,
                            ).format('DD MMM, hh:mm a')}
                      </AppText>
                    </View>
                  </View>
                )}
                <View style={styles.divider} />
                {!item.isOpen ? (
                  <View>
                    <View
                      style={[
                        {
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          marginTop: 8,
                        },
                      ]}>
                      <View style={styles.orderDetaile}>
                        <View style={styles.ItemList}>
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={styles.serviceOrder}>
                            Total items:{' '}
                            {item['nonPerishableId'].cartItem.length +
                              item['perishableId'].cartItem.length}
                          </AppText>
                        </View>
                      </View>
                      <View style={styles.rightContainer2}>
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={{fontSize: 16}}>
                          Rs. {item.amountTotal}
                        </AppText>
                        {item.isCancelled ? (
                          <View style={styles.refundStyle}>
                            <Image
                              style={styles.rotateImage}
                              source={require('../../../assets/rotate.png')}
                              resizeMode="contain"
                              size={22}
                            />
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={{fontSize: 14, fontWeight: 'bold'}}>
                              Refunded
                            </AppText>
                          </View>
                        ) : (
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={{
                              fontSize: 16,
                              paddingHorizontal: 3.8,
                              fontWeight: 'bold',
                            }}>
                            Paid
                          </AppText>
                        )}
                      </View>
                    </View>
                    <View style={styles.viewDetails}>
                      <TouchableOpacity
                        onPress={() => {
                          this.onOtherPress(item, index, masterIndex);
                        }}>
                        <AppText
                          fontType={SF_PRO_DISPLAY_MEDIUM}
                          style={{
                            ...styles.serviceViewDetails,
                            fontSize: 16,
                          }}>
                          <Image
                            style={{height: 18, width: 18}}
                            source={require('../../../assets/plus.png')}
                            resizeMode="contain"
                          />{' '}
                          View Details
                        </AppText>
                      </TouchableOpacity>
                      {this.ratings(item)}
                    </View>
                  </View>
                ) : null}
                {this.state.isLoadingOrder ? (
                  <View
                    style={{
                      ...styles.progrssBar,
                      backgroundColor: 'tranparent',
                    }}>
                    <Progressbar color={PRIMARY_COLOR} size="small" />
                  </View>
                ) : (
                  <Collapsible collapsed={!item.isOpen}>
                    <View style={styles.orderItemList}>
                      {item.cartrequest &&
                        item.cartrequest['nonPerishable'] && (
                          <View style={styles.shipmentContainer}>
                            <AppText
                              style={[
                                styles.orderStatusContainer,
                                {marginTop: 0, paddingHorizontal: 0},
                              ]}
                              fontType={SF_PRO_DISPLAY}>
                              {/* Shipment 1 of {item.nonPerishableId && !item.perishableId ? '1' : '2'} */}
                              Shipment 1 of 2
                            </AppText>

                            {item.isCancelled ? (
                              <AppText
                                style={[
                                  styles.orderStatusContainer,
                                  {marginTop: 0, paddingHorizontal: 0},
                                ]}
                                // style={{...styles.orderStatus, color: '#D3455B'}}
                                fontType={SF_PRO_DISPLAY_MEDIUM}>
                                {item['nonPerishableId'].orderStatus}
                              </AppText>
                            ) : item.isDelivered ? (
                              <AppText
                                style={[
                                  styles.orderStatus,
                                  {
                                    marginTop: 0,
                                    paddingHorizontal: 0,
                                    color: '#1AAE9F',
                                  },
                                ]}
                                fontType={SF_PRO_DISPLAY_MEDIUM}>
                                {item['nonPerishableId'].orderStatus}
                                {'\n'}
                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={styles.date}>
                                  {moment(
                                    item[perishability]?.shipmentDeliveryDate,
                                  ).format('DD MMM, hh:mm a') === 'Invalid date'
                                    ? item[perishability]?.shipmentDeliveryDate
                                    : moment(
                                        item[perishability]
                                          ?.shipmentDeliveryDate,
                                      ).format('DD MMM, hh:mm a')}
                                </AppText>
                              </AppText>
                            ) : (
                              <AppText
                                style={[
                                  styles.orderStatus,
                                  {marginTop: 0, paddingHorizontal: 0},
                                ]}
                                fontType={SF_PRO_DISPLAY_MEDIUM}>
                                {item['nonPerishableId'].orderStatus}
                                {'\n'}
                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={styles.date}>
                                  {moment(
                                    item['nonPerishableId']
                                      .shipmentDeliveryDate,
                                  ).format('DD MMM, hh:mm a') === 'Invalid date'
                                    ? item['nonPerishableId']
                                        .shipmentDeliveryDate
                                    : moment(
                                        item['nonPerishableId']
                                          .shipmentDeliveryDate,
                                      ).format('DD MMM, hh:mm a')}
                                </AppText>
                              </AppText>
                            )}
                          </View>
                        )}

                      <View>
                        {item.cartrequest['nonPerishable'].cartItem.map(
                          (prd, index) => {
                            console.log('PRDDD###', prd);
                            return (
                              <View
                                style={{
                                  ...styles.orderStatusContainer,

                                  flex: 1,
                                  paddingHorizontal: 0,
                                  flexDirection: 'row',
                                  justifyContent: 'space-between',
                                }}>
                                {item.isCancelled ? (
                                  <Image
                                    style={{height: 30, width: 30}}
                                    source={require('../../../assets/cancelled.png')}
                                    resizeMode="contain"
                                  />
                                ) : prd.status.toLowerCase() === 'pending' ? (
                                  <Image
                                    style={{height: 30, width: 30}}
                                    source={require('../../../assets/pending.png')}
                                    resizeMode="contain"
                                  />
                                ) : prd.status.toLowerCase() ===
                                    'out for delivery' ||
                                  prd.status.toLowerCase() === 'completed' ? (
                                  <Image
                                    style={{height: 30, width: 30}}
                                    source={require('../../../assets/delivered.png')}
                                    resizeMode="contain"
                                  />
                                ) : (
                                  <Image
                                    style={{height: 30, width: 30}}
                                    source={require('../../../assets/tick.png')}
                                    resizeMode="contain"
                                  />
                                )}

                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={{
                                    fontSize: 14,
                                    width: '45%',
                                  }}>
                                  {prd.brand}-{prd.name}
                                  {'\n'}
                                  <AppText
                                    fontType={SF_PRO_DISPLAY}
                                    style={{
                                      fontSize: 14,
                                    }}>
                                    <AppText
                                      style={{
                                        fontSize: 14,
                                      }}>
                                      {prd.unit}
                                    </AppText>
                                  </AppText>
                                </AppText>

                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={{
                                    fontSize: 14,
                                    width: '16%',
                                    marginHorizontal: '4.5%',
                                  }}>
                                  x{prd.count}
                                </AppText>

                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={{
                                    fontSize: 14,
                                    width: '30%',
                                    justifyContent: 'flex-end',
                                  }}>
                                  Rs. {+prd.totalAmount.toFixed(2)}
                                </AppText>
                              </View>
                            );
                          },
                        )}
                        <View style={styles.divider} />
                        {/* Perishable items */}
                        {item.cartrequest && item.cartrequest['perishable'] && (
                          <View
                            style={{
                              ...styles.shipmentContainer,
                              marginTop: 8,
                            }}>
                            <AppText
                              style={[
                                styles.orderStatusContainer,
                                {marginTop: 0, paddingHorizontal: 0},
                              ]}
                              fontType={SF_PRO_DISPLAY}>
                              {/* Shipment 1 of {item.nonPerishableId && !item.perishableId ? '1' : '2'} */}
                              Shipment 2 of 2
                            </AppText>

                            {item.isCancelled ? (
                              <AppText
                                style={[
                                  styles.orderStatusContainer,
                                  {marginTop: 0, paddingHorizontal: 0},
                                ]}
                                // style={{...styles.orderStatus, color: '#D3455B'}}
                                fontType={SF_PRO_DISPLAY_MEDIUM}>
                                {item['perishableId'].orderStatus}
                              </AppText>
                            ) : item.isDelivered ? (
                              <AppText
                                style={[
                                  styles.orderStatus,
                                  {
                                    marginTop: 0,
                                    paddingHorizontal: 0,
                                    color: '#1AAE9F',
                                  },
                                ]}
                                fontType={SF_PRO_DISPLAY_MEDIUM}>
                                {item['perishableId'].orderStatus}
                                {'\n'}
                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={styles.date}>
                                  {moment(
                                    item['perishableId'].shipmentDeliveryDate,
                                  ).format('DD MMM, hh:mm a') === 'Invalid date'
                                    ? item['perishableId'].shipmentDeliveryDate
                                    : moment(
                                        item['perishableId']
                                          .shipmentDeliveryDate,
                                      ).format('DD MMM, hh:mm a')}
                                </AppText>
                              </AppText>
                            ) : (
                              <AppText
                                style={[
                                  styles.orderStatus,
                                  {marginTop: 0, paddingHorizontal: 0},
                                ]}
                                fontType={SF_PRO_DISPLAY_MEDIUM}>
                                {item['perishableId'].orderStatus}
                                {'\n'}
                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={styles.date}>
                                  {moment(
                                    item['perishableId'].shipmentDeliveryDate,
                                  ).format('DD MMM, hh:mm a') === 'Invalid date'
                                    ? item['perishableId'].shipmentDeliveryDate
                                    : moment(
                                        item['perishableId']
                                          .shipmentDeliveryDate,
                                      ).format('DD MMM, hh:mm a')}
                                </AppText>
                              </AppText>
                            )}
                          </View>
                        )}
                        {item.cartrequest['perishable'].cartItem.map(
                          (prd, index) => {
                            console.log('FFFFF', prd);
                            return (
                              <View
                                style={{
                                  ...styles.orderStatusContainer,

                                  flex: 1,
                                  paddingHorizontal: 0,
                                  flexDirection: 'row',
                                  justifyContent: 'space-between',
                                }}>
                                {item.isCancelled ? (
                                  <Image
                                    style={{height: 30, width: 30}}
                                    source={require('../../../assets/cancelled.png')}
                                    resizeMode="contain"
                                  />
                                ) : prd.status.toLowerCase() === 'pending' ? (
                                  <Image
                                    style={{height: 30, width: 30}}
                                    source={require('../../../assets/pending.png')}
                                    resizeMode="contain"
                                  />
                                ) : prd.status.toLowerCase() ===
                                    'out for delivery' ||
                                  prd.status.toLowerCase() === 'completed' ? (
                                  <Image
                                    style={{height: 30, width: 30}}
                                    source={require('../../../assets/delivered.png')}
                                    resizeMode="contain"
                                  />
                                ) : (
                                  <Image
                                    style={{height: 30, width: 30}}
                                    source={require('../../../assets/tick.png')}
                                    resizeMode="contain"
                                  />
                                )}

                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={{
                                    fontSize: 14,
                                    width: '45%',
                                  }}>
                                  {prd.brand}-{prd.name}
                                  {'\n'}
                                  <AppText
                                    fontType={SF_PRO_DISPLAY}
                                    style={{
                                      fontSize: 14,
                                    }}>
                                    <AppText
                                      style={{
                                        fontSize: 14,
                                      }}>
                                      {prd.unit}
                                    </AppText>
                                  </AppText>
                                </AppText>

                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={{
                                    fontSize: 14,
                                    width: '16%',
                                    marginHorizontal: '4.5%',
                                  }}>
                                  x{prd.count}
                                </AppText>

                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={{
                                    fontSize: 14,
                                    width: '30%',
                                    justifyContent: 'flex-end',
                                  }}>
                                  Rs. {+prd.totalAmount.toFixed(2)}
                                </AppText>
                              </View>
                            );
                          },
                        )}

                        <View style={styles.divider} />

                        <View
                          style={[
                            styles.orderItemInnerList,
                            {marginTop: '5%'},
                          ]}>
                          <AppText
                            fontType={SF_PRO_DISPLAY_SEMIBOLD}
                            style={[styles.prdName, styles.sunTotal]}>
                            Subtotal
                          </AppText>
                          <AppText
                            fontType={SF_PRO_DISPLAY_SEMIBOLD}
                            style={[styles.prdName, styles.sunTotal]}>
                            ₹{' '}
                            {item.hasOwnProperty('updatedAmount')
                              ? Math.round(order.updatedAmount).toFixed()
                              : Math.round(order.amount).toFixed()}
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
                            style={[styles.prdName, styles.help]}>
                            {' '}
                            - ₹ {Math.round(order.discount).toFixed()}
                          </AppText>
                        </View>
                        {order.cartrequest.hasOwnProperty('loyaltyDiscount') &&
                          Math.round(
                            order.cartrequest.loyaltyDiscount,
                          ).toFixed() > 0 && (
                            <View style={styles.orderItemInnerList}>
                              <AppText
                                fontType={SF_PRO_DISPLAY_SEMIBOLD}
                                style={[styles.prdName, styles.discount]}>
                                Loyalty Discount
                              </AppText>
                              <AppText
                                fontType={SF_PRO_DISPLAY}
                                style={[styles.prdName, styles.help]}>
                                - ₹{' '}
                                {Math.round(
                                  order.cartrequest.loyaltyDiscount,
                                ).toFixed()}
                              </AppText>
                            </View>
                          )}

                        {Math.round(
                          order.cartrequest?.handlingCharges,
                        ).toFixed() > 0 && (
                          <View style={styles.orderItemInnerList}>
                            <AppText
                              fontType={SF_PRO_DISPLAY_SEMIBOLD}
                              style={[styles.prdName, styles.discount]}>
                              Handling Charges
                            </AppText>
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={[styles.prdName, styles.discount]}>
                              {' '}
                              ₹{' '}
                              {Math.round(
                                order.cartrequest.handlingCharges,
                              ).toFixed()}
                            </AppText>
                          </View>
                        )}

                        <View style={styles.orderItemInnerList}>
                          <AppText
                            fontType={SF_PRO_DISPLAY_SEMIBOLD}
                            style={[styles.prdName, styles.discount]}>
                            Delivery Charges
                          </AppText>
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={[styles.prdName, styles.discount]}>
                            {' '}
                            ₹{' '}
                            {Math.round(
                              order.cartrequest.deliveryCharges,
                            ).toFixed()}
                          </AppText>
                        </View>

                        <View style={styles.orderItemInnerList}>
                          <AppText
                            fontType={SF_PRO_DISPLAY_BOLD}
                            style={[styles.prdName, styles.total]}>
                            Total
                          </AppText>
                          <AppText
                            fontType={SF_PRO_DISPLAY_BOLD}
                            style={[styles.prdName, styles.total]}>
                            ₹{' '}
                            {item.hasOwnProperty('updatedAmountTotal')
                              ? Math.round(order.updatedAmountTotal).toFixed()
                              : Math.round(
                                  order.cartrequest.amountTotal,
                                ).toFixed()}
                          </AppText>
                        </View>
                      </View>

                      {item.hasOwnProperty('cartUpdated') && (
                        <>
                          {item.cartUpdated && (
                            <ModifiedOrderStmt
                              paidAmount={Math.round(
                                order.cartrequest.amountTotal,
                              ).toFixed()}
                            />
                          )}
                        </>
                      )}

                      {item.refundStatus == 2 && (
                        <>
                          <View style={styles.rightPriceContainer}></View>
                          {item?.loyaltyRefund > 0 || item?.refundValue > 0 ? (
                            <>
                              <View style={styles.divider} />
                              {item.isOpen &&
                              (item.isCancelled ||
                                (item.isDelivered && item?.refundValue > 0)) ? (
                                <View>
                                  <View
                                    style={{
                                      flexDirection: 'row',
                                      alignItems: 'center',
                                      paddingHorizontal: HORIZONTALMARGIN,
                                      top: 7,
                                    }}>
                                    <AppIcon
                                      iconType={IconType.fontAwsome}
                                      name="redo-alt"
                                      color="#868686"
                                      size={18}
                                    />
                                    <AppText
                                      fontType={SF_PRO_DISPLAY}
                                      style={styles.return}>
                                      Refund of ₹{' '}
                                      {item.isCancelled
                                        ? item.amountTotal
                                        : item.refundValue}{' '}
                                      processed
                                      {/* need to change to refundValue ,once refundValue gets captured */}
                                    </AppText>
                                  </View>
                                </View>
                              ) : null}

                              {item.isOpen && item?.loyaltyRefund > 0 ? (
                                <View>
                                  <View
                                    style={{
                                      flexDirection: 'row',
                                      alignItems: 'center',
                                      paddingHorizontal: HORIZONTALMARGIN,
                                      top: 7,
                                      marginTop: 10,
                                    }}>
                                    <AppIcon
                                      iconType={IconType.fontAwsome}
                                      name="redo-alt"
                                      color="#868686"
                                      size={18}
                                    />
                                    <AppText
                                      fontType={SF_PRO_DISPLAY}
                                      style={styles.return}>
                                      Refund of Loyalty cash{' '}
                                      {item?.loyaltyRefund} processed
                                      {/* need to change to refundValue ,once refundValue gets captured */}
                                    </AppText>
                                  </View>
                                </View>
                              ) : null}
                              <View style={styles.divider} />
                            </>
                          ) : null}
                        </>
                      )}
                    </View>
                    <View style={styles.viewDetails}>
                      <TouchableOpacity
                        onPress={() => {
                          this.onViewLessPress(item, index, masterIndex);
                        }}>
                        <AppText
                          fontType={SF_PRO_DISPLAY_MEDIUM}
                          style={{
                            ...styles.serviceViewDetails,
                            fontSize: 16,
                          }}>
                          <Image
                            style={{height: 18, width: 18}}
                            source={require('../../../assets/minus.png')}
                            resizeMode="contain"
                          />{' '}
                          View Less
                        </AppText>
                      </TouchableOpacity>
                    </View>
                  </Collapsible>
                )}

                <View style={styles.helpCancelContainer}>
                  <TouchableOpacity onPress={() => this.needHelp(item)}>
                    <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.help}>
                      Need help?
                    </AppText>
                  </TouchableOpacity>
                  <View style={styles.centerBadge}>
                    <GroceryBadge />
                  </View>

                  {item.hasOwnProperty('subscribeId') ? null : (
                    <>
                      {order.isCancelled ? (
                        <TouchableOpacity
                          onPress={() => this.cancelOrder(item)}>
                          <AppText
                            fontType={SF_PRO_DISPLAY_BOLD}
                            style={styles.reOrder}>
                            Re-Order
                          </AppText>
                        </TouchableOpacity>
                      ) : (
                        <>
                          {order[
                            'nonPerishableId'
                          ].orderStatus.toLowerCase() === 'out for delivery' ? (
                            <AppText
                              fontType={SF_PRO_DISPLAY_BOLD}
                              style={{color: '#999'}}>
                              Cancel
                            </AppText>
                          ) : (
                            <TouchableOpacity
                              onPress={() => this.cancelOrder(item)}>
                              <AppText
                                fontType={SF_PRO_DISPLAY_SEMIBOLD}
                                style={styles.cancel}>
                                {order.isCancelled ? (
                                  <AppText
                                    fontType={SF_PRO_DISPLAY_BOLD}
                                    style={styles.reOrder}>
                                    Re-Order
                                  </AppText>
                                ) : !order.isCancelled && !order.isDelivered ? (
                                  <AppText
                                    fontType={SF_PRO_DISPLAY_BOLD}
                                    style={styles.cancel}>
                                    Cancel
                                  </AppText>
                                ) : (
                                  <AppText
                                    fontType={SF_PRO_DISPLAY_BOLD}
                                    style={styles.reOrder}>
                                    'Re-order'
                                  </AppText>
                                )}
                              </AppText>
                            </TouchableOpacity>
                          )}
                        </>
                      )}
                    </>
                  )}
                </View>
              </View>
            );
          } else {
            return (
              <View style={styles.orderContainer}>
                <View style={styles.ordertDetailTile}>
                  <AppIcon
                    iconType={IconType.materialCommunityIcons}
                    name="toolbox-outline"
                    color="#868686"
                    size={25}
                  />
                  <AppText fontType={SF_PRO_DISPLAY} style={styles.orderId}>
                    Order ID:
                    <AppText fontType={SF_PRO_DISPLAY} style={{fontSize: 15}}>
                      {' '}
                      #{item.id}
                    </AppText>
                  </AppText>
                  <AppText
                    fontType={SF_PRO_DISPLAY_MEDIUM}
                    style={styles.orderStatus}>
                    {item[perishability]?.orderStatus.toLowerCase() ===
                    'cancelled' ? (
                      <AppText
                        style={{...styles.orderStatus, color: '#D3455B'}}
                        fontType={SF_PRO_DISPLAY_MEDIUM}>
                        {item[perishability]?.orderStatus}
                      </AppText>
                    ) : (
                      <AppText
                        style={styles.orderStatus}
                        fontType={SF_PRO_DISPLAY_MEDIUM}>
                        {item[perishability]?.orderStatus}
                      </AppText>
                    )}
                  </AppText>
                </View>
                <View style={[styles.orderStatusContainer]}>
                  <View>
                    {item[perishability]?.orderStatus.toLowerCase() !==
                    'cancelled' ? (
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.ordered}>
                        Ordered
                      </AppText>
                    ) : null}
                  </View>
                  <View style={[styles.statusOrderSlideCenterContainer]}>
                    {item[perishability]?.orderStatus.toLowerCase() ===
                    'cancelled' ? (
                      <></>
                    ) : (
                      <Slider
                        style={{
                          width: '90%',
                          height: 10,
                          marginHorizontal: '5%',
                        }}
                        minimumValue={0}
                        // {"1": "Under Process", "2": "Partner Assigned", "3": "Completed", "4": "Canceled"}
                        value={
                          item[perishability]?.orderStatus.toLowerCase() ===
                          'under process'
                            ? 1
                            : item[perishability]?.orderStatus.toLowerCase() ===
                              'completed'
                            ? 2
                            : 1
                        }
                        maximumValue={2}
                        disabled={true}
                        minimumTrackTintColor={SECONDRY_COLOR}
                        thumbTintColor={SECONDRY_COLOR}
                        maximumTrackTintColor="#d8d8d8"
                        thumbStyle={{height: 8, width: 8}}
                      />
                    )}
                  </View>
                  <View style={styles.rightContainer}>
                    {item[perishability]?.orderStatus.toLowerCase() !==
                    'cancelled' ? (
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.ordered}>
                        Expected
                      </AppText>
                    ) : null}
                  </View>
                </View>

                {item.isDelivered || item.isCancelled ? (
                  <View
                    style={[
                      styles.orderStatusContainer,
                      {justifyContent: 'space-between', marginTop: 0},
                    ]}>
                    <View>
                      <AppText
                        fontType={SF_PRO_DISPLAY}
                        style={{fontSize: 13.5}}>
                        Placed on
                      </AppText>
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                        {moment(item.createdAt).format('DD MMM, hh:mm a')}
                      </AppText>
                    </View>

                    <View style={styles.rightContainer}>
                      <AppText
                        fontType={SF_PRO_DISPLAY}
                        style={{fontSize: 13.5}}>
                        on{' '}
                        <AppText style={{fontSize: 14}}>
                          {moment(
                            item[perishability]?.shipmentDeliveryDate,
                          ).format('DD MMM, hh:mm a') === 'Invalid date'
                            ? item[perishability]?.shipmentDeliveryDate
                            : moment(item[perishability]?.shipmentDeliveryDate)
                                .format('DD MMM, hh:mm a')
                                .substr(0, 6)}
                        </AppText>
                      </AppText>
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                        {moment(
                          item[perishability]?.shipmentDeliveryDate,
                        ).format('DD MMM, hh:mm a') === 'Invalid date'
                          ? item[perishability]?.shipmentDeliveryDate
                          : moment(item[perishability]?.shipmentDeliveryDate)
                              .format('DD MMM, hh:mm a')
                              .substr(9, 16)}
                      </AppText>
                    </View>
                  </View>
                ) : (
                  <View
                    style={[
                      styles.orderStatusContainer,
                      {justifyContent: 'space-between', marginTop: 0},
                    ]}>
                    <View>
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                        {moment(item.createdAt).format('DD MMM, hh:mm a')}
                      </AppText>
                    </View>

                    <View style={styles.rightContainer}>
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                        {moment(
                          item[perishability]?.shipmentDeliveryDate,
                        ).format('DD MMM, hh:mm a') === 'Invalid date'
                          ? item[perishability]?.shipmentDeliveryDate
                          : moment(
                              item[perishability]?.shipmentDeliveryDate,
                            ).format('DD MMM, hh:mm a')}
                      </AppText>
                    </View>
                  </View>
                )}
                <View style={styles.divider} />
                {!item.isOpen ? (
                  <View>
                    <View
                      style={[
                        {
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          marginTop: 8,
                        },
                      ]}>
                      <View style={styles.orderDetaile}>
                        <View style={styles.ItemList}>
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={styles.serviceOrder}>
                            Total items: {item[perishability]?.cartItem.length}
                          </AppText>
                        </View>
                      </View>
                      <View style={styles.rightContainer2}>
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={{fontSize: 16}}>
                          Rs. {item.amountTotal}
                        </AppText>
                        {item.isCancelled ? (
                          <View style={styles.refundStyle}>
                            <Image
                              style={styles.rotateImage}
                              source={require('../../../assets/rotate.png')}
                              resizeMode="contain"
                              size={22}
                            />
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={{fontSize: 14, fontWeight: 'bold'}}>
                              Refunded
                            </AppText>
                          </View>
                        ) : (
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={{
                              fontSize: 16,
                              paddingHorizontal: 3.8,
                              fontWeight: 'bold',
                            }}>
                            Paid
                          </AppText>
                        )}
                      </View>
                    </View>
                    <View style={styles.viewDetails}>
                      <TouchableOpacity
                        // style={styles.otherContainer}
                        onPress={() => {
                          this.onOtherPress(item, index, masterIndex);
                        }}>
                        <AppText
                          fontType={SF_PRO_DISPLAY_MEDIUM}
                          style={{
                            ...styles.serviceViewDetails,
                            fontSize: 16,
                          }}>
                          <Image
                            style={{height: 18, width: 18}}
                            source={require('../../../assets/plus.png')}
                            resizeMode="contain"
                          />{' '}
                          View Details
                        </AppText>
                      </TouchableOpacity>
                      {this.ratings(item)}
                    </View>
                  </View>
                ) : null}
                {this.state.isLoadingOrder ? (
                  <View
                    style={{
                      ...styles.progrssBar,
                      backgroundColor: 'tranparent',
                    }}>
                    <Progressbar color={PRIMARY_COLOR} size="small" />
                  </View>
                ) : (
                  <Collapsible collapsed={!item.isOpen}>
                    <View style={styles.orderItemList}>
                      {item.cartrequest && !item[cartPerishability] && (
                        <View style={styles.shipmentContainer}>
                          <AppText
                            style={[
                              styles.orderStatusContainer,
                              {marginTop: 0, paddingHorizontal: 0},
                            ]}
                            fontType={SF_PRO_DISPLAY}>
                            Shipment 1 of{' '}
                            {!item.nonPerishableId && item.perishableId
                              ? '1'
                              : '1'}
                          </AppText>

                          {item.isCancelled ? (
                            <AppText
                              style={[
                                styles.orderStatusContainer,
                                {marginTop: 0, paddingHorizontal: 0},
                              ]}
                              // style={{...styles.orderStatus, color: '#D3455B'}}
                              fontType={SF_PRO_DISPLAY_MEDIUM}>
                              {item[perishability]?.orderStatus}
                            </AppText>
                          ) : item.isDelivered ? (
                            <AppText
                              style={[
                                styles.orderStatus,
                                {
                                  marginTop: 0,
                                  paddingHorizontal: 0,
                                  color: '#1AAE9F',
                                },
                              ]}
                              fontType={SF_PRO_DISPLAY_MEDIUM}>
                              {item[perishability]?.orderStatus}
                            </AppText>
                          ) : (
                            <AppText
                              style={[
                                styles.orderStatus,
                                {marginTop: 0, paddingHorizontal: 0},
                              ]}
                              fontType={SF_PRO_DISPLAY_MEDIUM}>
                              {item[perishability]?.orderStatus}
                              {'\n'}
                              <AppText
                                fontType={SF_PRO_DISPLAY}
                                style={styles.date}>
                                {moment(
                                  item[perishability]?.shipmentDeliveryDate,
                                ).format('DD MMM, hh:mm a') === 'Invalid date'
                                  ? item[perishability]?.shipmentDeliveryDate
                                  : moment(
                                      item[perishability]?.shipmentDeliveryDate,
                                    ).format('DD MMM, hh:mm a')}
                              </AppText>
                            </AppText>
                          )}
                        </View>
                      )}

                      <View>
                        {item.cartrequest[cartPerishability].cartItem.map(
                          (prd, index) => {
                            console.log('TTTTTT', prd);
                            return (
                              <View
                                style={{
                                  ...styles.orderStatusContainer,

                                  flex: 1,
                                  paddingHorizontal: 0,
                                  flexDirection: 'row',
                                  justifyContent: 'space-between',
                                }}>
                                {item.isCancelled ? (
                                  <Image
                                    style={{height: 30, width: 30}}
                                    source={require('../../../assets/cancelled.png')}
                                    resizeMode="contain"
                                  />
                                ) : prd.status.toLowerCase() === 'pending' ? (
                                  <Image
                                    style={{height: 30, width: 30}}
                                    source={require('../../../assets/pending.png')}
                                    resizeMode="contain"
                                  />
                                ) : prd.status.toLowerCase() === 'cancelled' ? (
                                  <Image
                                    style={{height: 30, width: 30}}
                                    source={require('../../../assets/cancelled.png')}
                                    resizeMode="contain"
                                  />
                                ) : prd.status.toLowerCase() ===
                                    'out for delivery' ||
                                  prd.status.toLowerCase() === 'completed' ? (
                                  <Image
                                    style={{height: 30, width: 30}}
                                    source={require('../../../assets/delivered.png')}
                                    resizeMode="contain"
                                  />
                                ) : (
                                  <Image
                                    style={{height: 30, width: 30}}
                                    source={require('../../../assets/tick.png')}
                                    resizeMode="contain"
                                  />
                                )}

                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={{
                                    fontSize: 14,
                                    width: '45%',
                                  }}>
                                  {prd.brand}-{prd.name}
                                  {'\n'}
                                  <AppText
                                    fontType={SF_PRO_DISPLAY}
                                    style={{
                                      fontSize: 14,
                                    }}>
                                    <AppText
                                      style={{
                                        fontSize: 14,
                                      }}>
                                      {prd.unit}
                                    </AppText>
                                  </AppText>
                                </AppText>

                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={{
                                    fontSize: 14,
                                    width: '16%',
                                    marginHorizontal: '4.5%',
                                  }}>
                                  x{prd.count}
                                </AppText>

                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={{
                                    fontSize: 14,
                                    width: '30%',
                                    justifyContent: 'flex-end',
                                  }}>
                                  Rs. {+prd.totalAmount.toFixed(2)}
                                </AppText>
                              </View>
                            );
                          },
                        )}
                        <View style={[styles.orderDivider]} />

                        <View
                          style={[
                            styles.orderItemInnerList,
                            {marginTop: '5%'},
                          ]}>
                          <AppText
                            fontType={SF_PRO_DISPLAY_SEMIBOLD}
                            style={[styles.prdName, styles.sunTotal]}>
                            Subtotal
                          </AppText>
                          <AppText
                            fontType={SF_PRO_DISPLAY_SEMIBOLD}
                            style={[styles.prdName, styles.sunTotal]}>
                            ₹{' '}
                            {item.hasOwnProperty('updatedAmount')
                              ? Math.round(order.updatedAmount).toFixed()
                              : Math.round(order.amount).toFixed()}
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
                            style={[styles.prdName, styles.help]}>
                            {' '}
                            - ₹ {Math.round(order.discount).toFixed()}
                          </AppText>
                        </View>

                        {order.cartrequest.hasOwnProperty('loyaltyDiscount') &&
                          Math.round(
                            order.cartrequest.loyaltyDiscount,
                          ).toFixed() > 0 && (
                            <View style={styles.orderItemInnerList}>
                              <AppText
                                fontType={SF_PRO_DISPLAY_SEMIBOLD}
                                style={[styles.prdName, styles.discount]}>
                                Loyalty Discount
                              </AppText>
                              <AppText
                                fontType={SF_PRO_DISPLAY}
                                style={[styles.prdName, styles.help]}>
                                - ₹{' '}
                                {Math.round(
                                  order.cartrequest.loyaltyDiscount,
                                ).toFixed()}
                              </AppText>
                            </View>
                          )}

                        {Math.round(
                          order.cartrequest?.handlingCharges,
                        ).toFixed() > 0 && (
                          <View style={styles.orderItemInnerList}>
                            <AppText
                              fontType={SF_PRO_DISPLAY_SEMIBOLD}
                              style={[styles.prdName, styles.discount]}>
                              Handling Charges
                            </AppText>
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={[styles.prdName, styles.discount]}>
                              {' '}
                              ₹{' '}
                              {Math.round(
                                order.cartrequest.handlingCharges,
                              ).toFixed()}
                            </AppText>
                          </View>
                        )}

                        <View style={styles.orderItemInnerList}>
                          <AppText
                            fontType={SF_PRO_DISPLAY_SEMIBOLD}
                            style={[styles.prdName, styles.discount]}>
                            Delivery Charges
                          </AppText>
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={[styles.prdName, styles.discount]}>
                            {' '}
                            ₹{' '}
                            {Math.round(
                              order.cartrequest.deliveryCharges,
                            ).toFixed()}
                          </AppText>
                        </View>

                        <View style={styles.orderItemInnerList}>
                          <AppText
                            fontType={SF_PRO_DISPLAY_BOLD}
                            style={[styles.prdName, styles.total]}>
                            Total
                          </AppText>
                          <AppText
                            fontType={SF_PRO_DISPLAY_BOLD}
                            style={[styles.prdName, styles.total]}>
                            ₹{' '}
                            {item.hasOwnProperty('updatedAmountTotal')
                              ? Math.round(order.updatedAmountTotal).toFixed()
                              : Math.round(
                                  order.cartrequest.amountTotal,
                                ).toFixed()}
                          </AppText>
                        </View>
                      </View>

                      {item.hasOwnProperty('cartUpdated') && (
                        <>
                          {item.cartUpdated && (
                            <ModifiedOrderStmt
                              paidAmount={Math.round(
                                order.cartrequest.amountTotal,
                              ).toFixed()}
                            />
                          )}
                        </>
                      )}

                      {item.refundStatus == 2 && (
                        <>
                          <View style={styles.rightPriceContainer}></View>
                          {item?.loyaltyRefund > 0 || item?.refundValue > 0 ? (
                            <>
                              <View style={styles.divider} />
                              {item.isOpen &&
                              (item.isCancelled ||
                                (item.isDelivered && item?.refundValue > 0)) ? (
                                <View>
                                  <View
                                    style={{
                                      flexDirection: 'row',
                                      alignItems: 'center',
                                      paddingHorizontal: HORIZONTALMARGIN,
                                      top: 7,
                                    }}>
                                    <AppIcon
                                      iconType={IconType.fontAwsome}
                                      name="redo-alt"
                                      color="#868686"
                                      size={18}
                                    />
                                    <AppText
                                      fontType={SF_PRO_DISPLAY}
                                      style={styles.return}>
                                      Refund of ₹{' '}
                                      {item.isCancelled
                                        ? item.amountTotal
                                        : item.refundValue}{' '}
                                      processed
                                      {/* need to change to refundValue ,once refundValue gets captured */}
                                    </AppText>
                                  </View>
                                </View>
                              ) : null}

                              {item.isOpen && item?.loyaltyRefund > 0 ? (
                                <View>
                                  <View
                                    style={{
                                      flexDirection: 'row',
                                      alignItems: 'center',
                                      paddingHorizontal: HORIZONTALMARGIN,
                                      top: 7,
                                      marginTop: 10,
                                    }}>
                                    <AppIcon
                                      iconType={IconType.fontAwsome}
                                      name="redo-alt"
                                      color="#868686"
                                      size={18}
                                    />
                                    <AppText
                                      fontType={SF_PRO_DISPLAY}
                                      style={styles.return}>
                                      Refund of Loyalty cash{' '}
                                      {item?.loyaltyRefund} processed
                                      {/* need to change to refundValue ,once refundValue gets captured */}
                                    </AppText>
                                  </View>
                                </View>
                              ) : null}
                              <View style={styles.divider} />
                            </>
                          ) : null}
                        </>
                      )}
                    </View>
                    <View style={styles.viewDetails}>
                      <TouchableOpacity
                        onPress={() => {
                          this.onViewLessPress(item, index, masterIndex);
                        }}>
                        <AppText
                          fontType={SF_PRO_DISPLAY_MEDIUM}
                          style={{
                            ...styles.serviceViewDetails,
                            fontSize: 16,
                          }}>
                          <Image
                            style={{height: 18, width: 18}}
                            source={require('../../../assets/minus.png')}
                            resizeMode="contain"
                          />{' '}
                          View Less
                        </AppText>
                      </TouchableOpacity>
                    </View>
                  </Collapsible>
                )}

                <View style={styles.helpCancelContainer}>
                  <TouchableOpacity onPress={() => this.needHelp(item)}>
                    <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.help}>
                      Need help?
                    </AppText>
                  </TouchableOpacity>
                  <View style={styles.centerBadge}>
                    {item.hasOwnProperty('subscribeId') ? (
                      item.subscribeId.length > 2 ? (
                        <SubBadge />
                      ) : (
                        <GroceryBadge />
                      )
                    ) : (
                      <GroceryBadge />
                    )}
                  </View>

                  {item.hasOwnProperty('subscribeId') ? null : (
                    <>
                      {order.isCancelled ? (
                        <TouchableOpacity
                          onPress={() => this.cancelOrder(item)}>
                          <AppText
                            fontType={SF_PRO_DISPLAY_BOLD}
                            style={styles.reOrder}>
                            Re-Order
                          </AppText>
                        </TouchableOpacity>
                      ) : (
                        <>
                          {order[perishability].orderStatus.toLowerCase() ===
                          'out for delivery' ? (
                            <AppText
                              fontType={SF_PRO_DISPLAY_BOLD}
                              style={{color: '#999'}}>
                              Cancel
                            </AppText>
                          ) : (
                            <TouchableOpacity
                              onPress={() => this.cancelOrder(item)}>
                              <AppText
                                fontType={SF_PRO_DISPLAY_SEMIBOLD}
                                style={styles.cancel}>
                                {order.isCancelled ? (
                                  <AppText
                                    fontType={SF_PRO_DISPLAY_BOLD}
                                    style={styles.reOrder}>
                                    Re-Order
                                  </AppText>
                                ) : !order.isCancelled && !order.isDelivered ? (
                                  <AppText
                                    fontType={SF_PRO_DISPLAY_BOLD}
                                    style={styles.cancel}>
                                    Cancel
                                  </AppText>
                                ) : (
                                  <AppText
                                    fontType={SF_PRO_DISPLAY_BOLD}
                                    style={styles.reOrder}>
                                    'Re-order'
                                  </AppText>
                                )}
                              </AppText>
                            </TouchableOpacity>
                          )}
                        </>
                      )}
                    </>
                  )}
                </View>
              </View>
            );
          }
        } else if (show && this.state.selectedOrderType == 4) {
          show = false;
          return <NoOrderCard />;
        }
      }
    }
  }

  renderRetailsOrder(item, order) {
    if (item.orderType === 'retail' && !item.hasOwnProperty('subscribeId')) {
      console.log('renderretailssssff', item);
      var perishability =
        item.nonPerishableId && item.perishableId
          ? 'Both'
          : item.nonPerishableId
          ? 'nonPerishableId'
          : 'perishableId';
      var cartPerishability =
        item.nonPerishableId && item.perishableId
          ? 'Both'
          : item.nonPerishableId
          ? 'nonPerishable'
          : 'perishable';

      if (perishability === 'Both') {
        let statusArr = [];

        statusArr.push(
          this.getKeyByStatus(
            item['nonPerishableId'].orderStatus.toLowerCase(),
          ),
        );
        statusArr.push(
          this.getKeyByStatus(item['perishableId'].orderStatus.toLowerCase()),
        );
        let finalStatus = 0;
        finalStatus = Math.min(...statusArr);
        return (
          <View style={styles.orderContainer}>
            <View style={styles.ordertDetailTile}>
              <AppIcon
                iconType={IconType.materialCommunityIcons}
                name="toolbox-outline"
                color="#868686"
                size={25}
              />
              <AppText fontType={SF_PRO_DISPLAY} style={styles.orderId}>
                Order ID:
                <AppText fontType={SF_PRO_DISPLAY} style={{fontSize: 15}}>
                  {' '}
                  #{item.id}
                </AppText>
              </AppText>

              <AppText
                fontType={SF_PRO_DISPLAY_MEDIUM}
                style={styles.orderStatus}>
                {this.getValueByKeyOrder(finalStatus).toLowerCase() ===
                'cancelled' ? (
                  <AppText
                    style={{...styles.orderStatus, color: '#D3455B'}}
                    fontType={SF_PRO_DISPLAY_MEDIUM}>
                    {this.getValueByKeyOrder(finalStatus)}
                  </AppText>
                ) : (
                  <AppText
                    style={styles.orderStatus}
                    fontType={SF_PRO_DISPLAY_MEDIUM}>
                    {this.getValueByKeyOrder(finalStatus)}
                  </AppText>
                )}
              </AppText>
            </View>
            <View style={[styles.orderStatusContainer]}>
              <View>
                {this.getValueByKeyOrder(finalStatus).toLowerCase() !==
                'cancelled' ? (
                  <AppText fontType={SF_PRO_DISPLAY} style={styles.ordered}>
                    Ordered
                  </AppText>
                ) : null}
              </View>
              <View style={[styles.statusOrderSlideCenterContainer]}>
                {this.getValueByKeyOrder(finalStatus).toLowerCase() ===
                'cancelled' ? (
                  <></>
                ) : (
                  <Slider
                    style={{
                      width: '90%',
                      height: 10,
                      marginHorizontal: '5%',
                    }}
                    minimumValue={0}
                    // {"1": "Under Process", "2": "Partner Assigned", "3": "Completed", "4": "Canceled"}
                    value={
                      // item['nonPerishableId'].orderStatus.toLowerCase() ===
                      // 'under process'
                      //   ? 1
                      //   : item[
                      //       'nonPerishableId'
                      //     ].orderStatus.toLowerCase() === 'completed'
                      //   ? 2
                      //   : 1
                      this.getValueByKeyOrder(finalStatus).toLowerCase() ===
                      'under process'
                        ? 1
                        : this.getValueByKeyOrder(finalStatus).toLowerCase() ===
                          'completed'
                        ? 2
                        : 1
                    }
                    maximumValue={2}
                    disabled={true}
                    minimumTrackTintColor={SECONDRY_COLOR}
                    thumbTintColor={SECONDRY_COLOR}
                    maximumTrackTintColor="#d8d8d8"
                    thumbStyle={{height: 8, width: 8}}
                  />
                )}
              </View>
              <View style={styles.rightContainer}>
                {this.getValueByKeyOrder(finalStatus).toLowerCase() !==
                'cancelled' ? (
                  <AppText fontType={SF_PRO_DISPLAY} style={styles.ordered}>
                    Expected
                  </AppText>
                ) : null}
              </View>
            </View>

            {item.isDelivered || item.isCancelled ? (
              <View
                style={[
                  styles.orderStatusContainer,
                  {justifyContent: 'space-between', marginTop: 0},
                ]}>
                <View>
                  <AppText fontType={SF_PRO_DISPLAY} style={{fontSize: 13.5}}>
                    Placed on
                  </AppText>
                  <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                    {moment(item.createdAt).format('DD MMM, hh:mm a')}
                  </AppText>
                </View>

                <View style={styles.rightContainer}>
                  <AppText fontType={SF_PRO_DISPLAY} style={{fontSize: 13.5}}>
                    on{' '}
                    <AppText style={{fontSize: 14}}>
                      {moment(
                        item['nonPerishableId'].shipmentDeliveryDate,
                      ).format('DD MMM, hh:mm a') === 'Invalid date'
                        ? item['nonPerishableId'].shipmentDeliveryDate
                        : moment(item['nonPerishableId'].shipmentDeliveryDate)
                            .format('DD MMM, hh:mm a')
                            .substr(0, 6)}
                    </AppText>
                  </AppText>
                  <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                    {moment(
                      item['nonPerishableId'].shipmentDeliveryDate,
                    ).format('DD MMM, hh:mm a') === 'Invalid date'
                      ? item['nonPerishableId'].shipmentDeliveryDate
                      : moment(item['nonPerishableId'].shipmentDeliveryDate)
                          .format('DD MMM, hh:mm a')
                          .substr(9, 16)}
                  </AppText>
                </View>
              </View>
            ) : (
              <View
                style={[
                  styles.orderStatusContainer,
                  {justifyContent: 'space-between', marginTop: 0},
                ]}>
                <View>
                  <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                    {moment(item.createdAt).format('DD MMM, hh:mm a')}
                  </AppText>
                </View>

                <View style={styles.rightContainer}>
                  <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                    {moment(item['perishableId'].shipmentDeliveryDate).format(
                      'DD MMM, hh:mm a',
                    ) === 'Invalid date'
                      ? item['perishableId'].shipmentDeliveryDate
                      : moment(
                          item['perishableId'].shipmentDeliveryDate,
                        ).format('DD MMM, hh:mm a')}
                  </AppText>
                </View>
              </View>
            )}
            <View style={styles.divider} />
            {!item.isOpen ? (
              <View>
                <View
                  style={[
                    {
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      marginTop: 8,
                    },
                  ]}>
                  <View style={styles.orderDetaile}>
                    <View style={styles.ItemList}>
                      <AppText
                        fontType={SF_PRO_DISPLAY}
                        style={styles.serviceOrder}>
                        Total items:{' '}
                        {item['nonPerishableId'].cartItem.length +
                          item['perishableId'].cartItem.length}
                      </AppText>
                    </View>
                  </View>
                  <View style={styles.rightContainer2}>
                    <AppText fontType={SF_PRO_DISPLAY} style={{fontSize: 16}}>
                      Rs. {item.amountTotal}
                    </AppText>
                    {item.isCancelled ? (
                      <View style={styles.refundStyle}>
                        <Image
                          style={styles.rotateImage}
                          source={require('../../../assets/rotate.png')}
                          resizeMode="contain"
                          size={22}
                        />
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={{fontSize: 14, fontWeight: 'bold'}}>
                          Refunded
                        </AppText>
                      </View>
                    ) : (
                      <AppText
                        fontType={SF_PRO_DISPLAY}
                        style={{
                          fontSize: 16,
                          paddingHorizontal: 3.8,
                          fontWeight: 'bold',
                        }}>
                        Paid
                      </AppText>
                    )}
                  </View>
                </View>
                <View style={styles.viewDetails}>
                  <TouchableOpacity
                    onPress={() => {
                      this.onOtherPress(item, index, masterIndex);
                    }}>
                    <AppText
                      fontType={SF_PRO_DISPLAY_MEDIUM}
                      style={{
                        ...styles.serviceViewDetails,
                        fontSize: 16,
                      }}>
                      <Image
                        style={{height: 18, width: 18}}
                        source={require('../../../assets/plus.png')}
                        resizeMode="contain"
                      />{' '}
                      View Details
                    </AppText>
                  </TouchableOpacity>
                  {this.ratings(item)}
                </View>
              </View>
            ) : null}
            {this.state.isLoadingOrder ? (
              <View
                style={{
                  ...styles.progrssBar,
                  backgroundColor: 'tranparent',
                }}>
                <Progressbar color={PRIMARY_COLOR} size="small" />
              </View>
            ) : (
              <Collapsible collapsed={!item.isOpen}>
                <View style={styles.orderItemList}>
                  {item.cartrequest && item.cartrequest['nonPerishable'] && (
                    <View style={styles.shipmentContainer}>
                      <AppText
                        style={[
                          styles.orderStatusContainer,
                          {marginTop: 0, paddingHorizontal: 0},
                        ]}
                        fontType={SF_PRO_DISPLAY}>
                        {/* Shipment 1 of {item.nonPerishableId && !item.perishableId ? '1' : '2'} */}
                        Shipment 1 of 2
                      </AppText>

                      {item.isCancelled ? (
                        <AppText
                          style={[
                            styles.orderStatusContainer,
                            {marginTop: 0, paddingHorizontal: 0},
                          ]}
                          // style={{...styles.orderStatus, color: '#D3455B'}}
                          fontType={SF_PRO_DISPLAY_MEDIUM}>
                          {item['nonPerishableId'].orderStatus}
                        </AppText>
                      ) : item.isDelivered ? (
                        <AppText
                          style={[
                            styles.orderStatus,
                            {
                              marginTop: 0,
                              paddingHorizontal: 0,
                              color: '#1AAE9F',
                            },
                          ]}
                          fontType={SF_PRO_DISPLAY_MEDIUM}>
                          {item['nonPerishableId'].orderStatus}
                          {'\n'}
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={styles.date}>
                            {moment(
                              item[perishability]?.shipmentDeliveryDate,
                            ).format('DD MMM, hh:mm a') === 'Invalid date'
                              ? item[perishability]?.shipmentDeliveryDate
                              : moment(
                                  item[perishability]?.shipmentDeliveryDate,
                                ).format('DD MMM, hh:mm a')}
                          </AppText>
                        </AppText>
                      ) : (
                        <AppText
                          style={[
                            styles.orderStatus,
                            {marginTop: 0, paddingHorizontal: 0},
                          ]}
                          fontType={SF_PRO_DISPLAY_MEDIUM}>
                          {item['nonPerishableId'].orderStatus}
                          {'\n'}
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={styles.date}>
                            {moment(
                              item['nonPerishableId'].shipmentDeliveryDate,
                            ).format('DD MMM, hh:mm a') === 'Invalid date'
                              ? item['nonPerishableId'].shipmentDeliveryDate
                              : moment(
                                  item['nonPerishableId'].shipmentDeliveryDate,
                                ).format('DD MMM, hh:mm a')}
                          </AppText>
                        </AppText>
                      )}
                    </View>
                  )}

                  <View>
                    {item.cartrequest['nonPerishable'].cartItem.map(
                      (prd, index) => {
                        console.log('PRDDD###', prd);
                        return (
                          <View
                            style={{
                              ...styles.orderStatusContainer,

                              flex: 1,
                              paddingHorizontal: 0,
                              flexDirection: 'row',
                              justifyContent: 'space-between',
                            }}>
                            {item.isCancelled ? (
                              <Image
                                style={{height: 30, width: 30}}
                                source={require('../../../assets/cancelled.png')}
                                resizeMode="contain"
                              />
                            ) : prd.status.toLowerCase() === 'pending' ? (
                              <Image
                                style={{height: 30, width: 30}}
                                source={require('../../../assets/pending.png')}
                                resizeMode="contain"
                              />
                            ) : prd.status.toLowerCase() ===
                                'out for delivery' ||
                              prd.status.toLowerCase() === 'completed' ? (
                              <Image
                                style={{height: 30, width: 30}}
                                source={require('../../../assets/delivered.png')}
                                resizeMode="contain"
                              />
                            ) : (
                              <Image
                                style={{height: 30, width: 30}}
                                source={require('../../../assets/tick.png')}
                                resizeMode="contain"
                              />
                            )}

                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={{
                                fontSize: 14,
                                width: '45%',
                              }}>
                              {prd.brand}-{prd.name}
                              {'\n'}
                              <AppText
                                fontType={SF_PRO_DISPLAY}
                                style={{
                                  fontSize: 14,
                                }}>
                                <AppText
                                  style={{
                                    fontSize: 14,
                                  }}>
                                  {prd.unit}
                                </AppText>
                              </AppText>
                            </AppText>

                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={{
                                fontSize: 14,
                                width: '16%',
                                marginHorizontal: '4.5%',
                              }}>
                              x{prd.count}
                            </AppText>

                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={{
                                fontSize: 14,
                                width: '30%',
                                justifyContent: 'flex-end',
                              }}>
                              Rs. {+prd.totalAmount.toFixed(2)}
                            </AppText>
                          </View>
                        );
                      },
                    )}
                    <View style={styles.divider} />
                    {/* Perishable items */}
                    {item.cartrequest && item.cartrequest['perishable'] && (
                      <View
                        style={{
                          ...styles.shipmentContainer,
                          marginTop: 8,
                        }}>
                        <AppText
                          style={[
                            styles.orderStatusContainer,
                            {marginTop: 0, paddingHorizontal: 0},
                          ]}
                          fontType={SF_PRO_DISPLAY}>
                          {/* Shipment 1 of {item.nonPerishableId && !item.perishableId ? '1' : '2'} */}
                          Shipment 2 of 2
                        </AppText>

                        {item.isCancelled ? (
                          <AppText
                            style={[
                              styles.orderStatusContainer,
                              {marginTop: 0, paddingHorizontal: 0},
                            ]}
                            // style={{...styles.orderStatus, color: '#D3455B'}}
                            fontType={SF_PRO_DISPLAY_MEDIUM}>
                            {item['perishableId'].orderStatus}
                          </AppText>
                        ) : item.isDelivered ? (
                          <AppText
                            style={[
                              styles.orderStatus,
                              {
                                marginTop: 0,
                                paddingHorizontal: 0,
                                color: '#1AAE9F',
                              },
                            ]}
                            fontType={SF_PRO_DISPLAY_MEDIUM}>
                            {item['perishableId'].orderStatus}
                            {'\n'}
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={styles.date}>
                              {moment(
                                item['perishableId'].shipmentDeliveryDate,
                              ).format('DD MMM, hh:mm a') === 'Invalid date'
                                ? item['perishableId'].shipmentDeliveryDate
                                : moment(
                                    item['perishableId'].shipmentDeliveryDate,
                                  ).format('DD MMM, hh:mm a')}
                            </AppText>
                          </AppText>
                        ) : (
                          <AppText
                            style={[
                              styles.orderStatus,
                              {marginTop: 0, paddingHorizontal: 0},
                            ]}
                            fontType={SF_PRO_DISPLAY_MEDIUM}>
                            {item['perishableId'].orderStatus}
                            {'\n'}
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={styles.date}>
                              {moment(
                                item['perishableId'].shipmentDeliveryDate,
                              ).format('DD MMM, hh:mm a') === 'Invalid date'
                                ? item['perishableId'].shipmentDeliveryDate
                                : moment(
                                    item['perishableId'].shipmentDeliveryDate,
                                  ).format('DD MMM, hh:mm a')}
                            </AppText>
                          </AppText>
                        )}
                      </View>
                    )}
                    {item.cartrequest['perishable'].cartItem.map(
                      (prd, index) => {
                        console.log('FFFFF', prd);
                        return (
                          <View
                            style={{
                              ...styles.orderStatusContainer,

                              flex: 1,
                              paddingHorizontal: 0,
                              flexDirection: 'row',
                              justifyContent: 'space-between',
                            }}>
                            {item.isCancelled ? (
                              <Image
                                style={{height: 30, width: 30}}
                                source={require('../../../assets/cancelled.png')}
                                resizeMode="contain"
                              />
                            ) : prd.status.toLowerCase() === 'pending' ? (
                              <Image
                                style={{height: 30, width: 30}}
                                source={require('../../../assets/pending.png')}
                                resizeMode="contain"
                              />
                            ) : prd.status.toLowerCase() ===
                                'out for delivery' ||
                              prd.status.toLowerCase() === 'completed' ? (
                              <Image
                                style={{height: 30, width: 30}}
                                source={require('../../../assets/delivered.png')}
                                resizeMode="contain"
                              />
                            ) : (
                              <Image
                                style={{height: 30, width: 30}}
                                source={require('../../../assets/tick.png')}
                                resizeMode="contain"
                              />
                            )}

                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={{
                                fontSize: 14,
                                width: '45%',
                              }}>
                              {prd.brand}-{prd.name}
                              {'\n'}
                              <AppText
                                fontType={SF_PRO_DISPLAY}
                                style={{
                                  fontSize: 14,
                                }}>
                                <AppText
                                  style={{
                                    fontSize: 14,
                                  }}>
                                  {prd.unit}
                                </AppText>
                              </AppText>
                            </AppText>

                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={{
                                fontSize: 14,
                                width: '16%',
                                marginHorizontal: '4.5%',
                              }}>
                              x{prd.count}
                            </AppText>

                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={{
                                fontSize: 14,
                                width: '30%',
                                justifyContent: 'flex-end',
                              }}>
                              Rs. {+prd.totalAmount.toFixed(2)}
                            </AppText>
                          </View>
                        );
                      },
                    )}

                    <View style={styles.divider} />

                    <View
                      style={[styles.orderItemInnerList, {marginTop: '5%'}]}>
                      <AppText
                        fontType={SF_PRO_DISPLAY_SEMIBOLD}
                        style={[styles.prdName, styles.sunTotal]}>
                        Subtotal
                      </AppText>
                      <AppText
                        fontType={SF_PRO_DISPLAY_SEMIBOLD}
                        style={[styles.prdName, styles.sunTotal]}>
                        ₹ {Math.round(order.amount).toFixed()}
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
                        style={[styles.prdName, styles.help]}>
                        {' '}
                        - ₹ {Math.round(order.discount).toFixed()}
                      </AppText>
                    </View>
                    {order.cartrequest.hasOwnProperty('loyaltyDiscount') &&
                      Math.round(order.cartrequest.loyaltyDiscount).toFixed() >
                        0 && (
                        <View style={styles.orderItemInnerList}>
                          <AppText
                            fontType={SF_PRO_DISPLAY_SEMIBOLD}
                            style={[styles.prdName, styles.discount]}>
                            Loyalty Discount
                          </AppText>
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={[styles.prdName, styles.help]}>
                            - ₹{' '}
                            {Math.round(
                              order.cartrequest.loyaltyDiscount,
                            ).toFixed()}
                          </AppText>
                        </View>
                      )}

                    {Math.round(order.cartrequest?.handlingCharges).toFixed() >
                      0 && (
                      <View style={styles.orderItemInnerList}>
                        <AppText
                          fontType={SF_PRO_DISPLAY_SEMIBOLD}
                          style={[styles.prdName, styles.discount]}>
                          Handling Charges
                        </AppText>
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={[styles.prdName, styles.discount]}>
                          {' '}
                          ₹{' '}
                          {Math.round(
                            order.cartrequest.handlingCharges,
                          ).toFixed()}
                        </AppText>
                      </View>
                    )}

                    <View style={styles.orderItemInnerList}>
                      <AppText
                        fontType={SF_PRO_DISPLAY_SEMIBOLD}
                        style={[styles.prdName, styles.discount]}>
                        Delivery Charges
                      </AppText>
                      <AppText
                        fontType={SF_PRO_DISPLAY}
                        style={[styles.prdName, styles.discount]}>
                        {' '}
                        ₹{' '}
                        {Math.round(
                          order.cartrequest.deliveryCharges,
                        ).toFixed()}
                      </AppText>
                    </View>

                    <View style={styles.orderItemInnerList}>
                      <AppText
                        fontType={SF_PRO_DISPLAY_BOLD}
                        style={[styles.prdName, styles.total]}>
                        Total
                      </AppText>
                      <AppText
                        fontType={SF_PRO_DISPLAY_BOLD}
                        style={[styles.prdName, styles.total]}>
                        ₹ {Math.round(order.cartrequest.amountTotal).toFixed()}
                      </AppText>
                    </View>
                  </View>
                  <View style={styles.rightPriceContainer}></View>
                  {item?.loyaltyRefund > 0 || item.isCancelled ? (
                    <>
                      <View style={styles.divider} />
                      {item.isOpen &&
                      (item.isCancelled ||
                        (item.isDelivered && item?.refundValue > 0)) ? (
                        <View>
                          <View
                            style={{
                              flexDirection: 'row',
                              alignItems: 'center',
                              paddingHorizontal: HORIZONTALMARGIN,
                              top: 7,
                            }}>
                            <AppIcon
                              iconType={IconType.fontAwsome}
                              name="redo-alt"
                              color="#868686"
                              size={18}
                            />
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={styles.return}>
                              Refund of ₹{' '}
                              {item.isCancelled
                                ? item.amountTotal
                                : item.refundValue}{' '}
                              processed
                              {/* need to change to refundValue ,once refundValue gets captured */}
                            </AppText>
                          </View>
                        </View>
                      ) : null}

                      {item.isOpen && item?.loyaltyRefund > 0 ? (
                        <View>
                          <View
                            style={{
                              flexDirection: 'row',
                              alignItems: 'center',
                              paddingHorizontal: HORIZONTALMARGIN,
                              top: 7,
                              marginTop: 10,
                            }}>
                            <AppIcon
                              iconType={IconType.fontAwsome}
                              name="redo-alt"
                              color="#868686"
                              size={18}
                            />
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={styles.return}>
                              Refund of Loyalty cash {item?.loyaltyRefund}{' '}
                              processed
                              {/* need to change to refundValue ,once refundValue gets captured */}
                            </AppText>
                          </View>
                        </View>
                      ) : null}
                      <View style={styles.divider} />
                    </>
                  ) : null}
                </View>
                <View style={styles.viewDetails}>
                  <TouchableOpacity
                    onPress={() => {
                      this.onViewLessPress(item, index, masterIndex);
                    }}>
                    <AppText
                      fontType={SF_PRO_DISPLAY_MEDIUM}
                      style={{
                        ...styles.serviceViewDetails,
                        fontSize: 16,
                      }}>
                      <Image
                        style={{height: 18, width: 18}}
                        source={require('../../../assets/minus.png')}
                        resizeMode="contain"
                      />{' '}
                      View Less
                    </AppText>
                  </TouchableOpacity>
                </View>
              </Collapsible>
            )}

            <View style={styles.helpCancelContainer}>
              <TouchableOpacity onPress={() => this.needHelp(item)}>
                <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.help}>
                  Need help?
                </AppText>
              </TouchableOpacity>
              <View style={styles.centerBadge}>
                <GroceryBadge />
              </View>

              {item.hasOwnProperty('subscribeId') ? null : (
                <>
                  {order.isCancelled ? (
                    <TouchableOpacity onPress={() => this.cancelOrder(item)}>
                      <AppText
                        fontType={SF_PRO_DISPLAY_BOLD}
                        style={styles.reOrder}>
                        Re-Order
                      </AppText>
                    </TouchableOpacity>
                  ) : (
                    <>
                      {order['nonPerishableId'].orderStatus.toLowerCase() ===
                      'out for delivery' ? (
                        <AppText
                          fontType={SF_PRO_DISPLAY_BOLD}
                          style={{color: '#999'}}>
                          Cancel
                        </AppText>
                      ) : (
                        <TouchableOpacity
                          onPress={() => this.cancelOrder(item)}>
                          <AppText
                            fontType={SF_PRO_DISPLAY_SEMIBOLD}
                            style={styles.cancel}>
                            {order.isCancelled ? (
                              <AppText
                                fontType={SF_PRO_DISPLAY_BOLD}
                                style={styles.reOrder}>
                                Re-Order
                              </AppText>
                            ) : !order.isCancelled && !order.isDelivered ? (
                              <AppText
                                fontType={SF_PRO_DISPLAY_BOLD}
                                style={styles.cancel}>
                                Cancel
                              </AppText>
                            ) : (
                              <AppText
                                fontType={SF_PRO_DISPLAY_BOLD}
                                style={styles.reOrder}>
                                'Re-order'
                              </AppText>
                            )}
                          </AppText>
                        </TouchableOpacity>
                      )}
                    </>
                  )}
                </>
              )}
            </View>
          </View>
        );
      } else {
        return (
          <View style={styles.orderContainer}>
            <View style={styles.ordertDetailTile}>
              <AppIcon
                iconType={IconType.materialCommunityIcons}
                name="toolbox-outline"
                color="#868686"
                size={25}
              />
              <AppText fontType={SF_PRO_DISPLAY} style={styles.orderId}>
                Order ID:
                <AppText fontType={SF_PRO_DISPLAY} style={{fontSize: 15}}>
                  {' '}
                  #{item.id}
                </AppText>
              </AppText>
              <AppText
                fontType={SF_PRO_DISPLAY_MEDIUM}
                style={styles.orderStatus}>
                {item[perishability]?.orderStatus.toLowerCase() ===
                'cancelled' ? (
                  <AppText
                    style={{...styles.orderStatus, color: '#D3455B'}}
                    fontType={SF_PRO_DISPLAY_MEDIUM}>
                    {item[perishability]?.orderStatus}
                  </AppText>
                ) : (
                  <AppText
                    style={styles.orderStatus}
                    fontType={SF_PRO_DISPLAY_MEDIUM}>
                    {item[perishability]?.orderStatus}
                  </AppText>
                )}
              </AppText>
            </View>
            <View style={[styles.orderStatusContainer]}>
              <View>
                {item[perishability]?.orderStatus.toLowerCase() !==
                'cancelled' ? (
                  <AppText fontType={SF_PRO_DISPLAY} style={styles.ordered}>
                    Ordered
                  </AppText>
                ) : null}
              </View>
              <View style={[styles.statusOrderSlideCenterContainer]}>
                {item[perishability]?.orderStatus.toLowerCase() ===
                'cancelled' ? (
                  <></>
                ) : (
                  <Slider
                    style={{
                      width: '90%',
                      height: 10,
                      marginHorizontal: '5%',
                    }}
                    minimumValue={0}
                    // {"1": "Under Process", "2": "Partner Assigned", "3": "Completed", "4": "Canceled"}
                    value={
                      item[perishability]?.orderStatus.toLowerCase() ===
                      'under process'
                        ? 1
                        : item[perishability]?.orderStatus.toLowerCase() ===
                          'completed'
                        ? 2
                        : 1
                    }
                    maximumValue={2}
                    disabled={true}
                    minimumTrackTintColor={SECONDRY_COLOR}
                    thumbTintColor={SECONDRY_COLOR}
                    maximumTrackTintColor="#d8d8d8"
                    thumbStyle={{height: 8, width: 8}}
                  />
                )}
              </View>
              <View style={styles.rightContainer}>
                {item[perishability]?.orderStatus.toLowerCase() !==
                'cancelled' ? (
                  <AppText fontType={SF_PRO_DISPLAY} style={styles.ordered}>
                    Expected
                  </AppText>
                ) : null}
              </View>
            </View>

            {item.isDelivered || item.isCancelled ? (
              <View
                style={[
                  styles.orderStatusContainer,
                  {justifyContent: 'space-between', marginTop: 0},
                ]}>
                <View>
                  <AppText fontType={SF_PRO_DISPLAY} style={{fontSize: 13.5}}>
                    Placed on
                  </AppText>
                  <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                    {moment(item.createdAt).format('DD MMM, hh:mm a')}
                  </AppText>
                </View>

                <View style={styles.rightContainer}>
                  <AppText fontType={SF_PRO_DISPLAY} style={{fontSize: 13.5}}>
                    on{' '}
                    <AppText style={{fontSize: 14}}>
                      {moment(item[perishability]?.shipmentDeliveryDate).format(
                        'DD MMM, hh:mm a',
                      ) === 'Invalid date'
                        ? item[perishability]?.shipmentDeliveryDate
                        : moment(item[perishability]?.shipmentDeliveryDate)
                            .format('DD MMM, hh:mm a')
                            .substr(0, 6)}
                    </AppText>
                  </AppText>
                  <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                    {moment(item[perishability]?.shipmentDeliveryDate).format(
                      'DD MMM, hh:mm a',
                    ) === 'Invalid date'
                      ? item[perishability]?.shipmentDeliveryDate
                      : moment(item[perishability]?.shipmentDeliveryDate)
                          .format('DD MMM, hh:mm a')
                          .substr(9, 16)}
                  </AppText>
                </View>
              </View>
            ) : (
              <View
                style={[
                  styles.orderStatusContainer,
                  {justifyContent: 'space-between', marginTop: 0},
                ]}>
                <View>
                  <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                    {moment(item.createdAt).format('DD MMM, hh:mm a')}
                  </AppText>
                </View>

                <View style={styles.rightContainer}>
                  <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                    {moment(item[perishability]?.shipmentDeliveryDate).format(
                      'DD MMM, hh:mm a',
                    ) === 'Invalid date'
                      ? item[perishability]?.shipmentDeliveryDate
                      : moment(
                          item[perishability]?.shipmentDeliveryDate,
                        ).format('DD MMM, hh:mm a')}
                  </AppText>
                </View>
              </View>
            )}
            <View style={styles.divider} />
            {!item.isOpen ? (
              <View>
                <View
                  style={[
                    {
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      marginTop: 8,
                    },
                  ]}>
                  <View style={styles.orderDetaile}>
                    <View style={styles.ItemList}>
                      <AppText
                        fontType={SF_PRO_DISPLAY}
                        style={styles.serviceOrder}>
                        Total items: {item[perishability]?.cartItem.length}
                      </AppText>
                    </View>
                  </View>
                  <View style={styles.rightContainer2}>
                    <AppText fontType={SF_PRO_DISPLAY} style={{fontSize: 16}}>
                      Rs. {item.amountTotal}
                    </AppText>
                    {item.isCancelled ? (
                      <View style={styles.refundStyle}>
                        <Image
                          style={styles.rotateImage}
                          source={require('../../../assets/rotate.png')}
                          resizeMode="contain"
                          size={22}
                        />
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={{fontSize: 14, fontWeight: 'bold'}}>
                          Refunded
                        </AppText>
                      </View>
                    ) : (
                      <AppText
                        fontType={SF_PRO_DISPLAY}
                        style={{
                          fontSize: 16,
                          paddingHorizontal: 3.8,
                          fontWeight: 'bold',
                        }}>
                        Paid
                      </AppText>
                    )}
                  </View>
                </View>
                <View style={styles.viewDetails}>
                  <TouchableOpacity
                    // style={styles.otherContainer}
                    onPress={() => {
                      this.onOtherPress(item, index, masterIndex);
                    }}>
                    <AppText
                      fontType={SF_PRO_DISPLAY_MEDIUM}
                      style={{
                        ...styles.serviceViewDetails,
                        fontSize: 16,
                      }}>
                      <Image
                        style={{height: 18, width: 18}}
                        source={require('../../../assets/plus.png')}
                        resizeMode="contain"
                      />{' '}
                      View Details
                    </AppText>
                  </TouchableOpacity>
                  {this.ratings(item)}
                </View>
              </View>
            ) : null}
            {this.state.isLoadingOrder ? (
              <View
                style={{
                  ...styles.progrssBar,
                  backgroundColor: 'tranparent',
                }}>
                <Progressbar color={PRIMARY_COLOR} size="small" />
              </View>
            ) : (
              <Collapsible collapsed={!item.isOpen}>
                <View style={styles.orderItemList}>
                  {item.cartrequest && !item[cartPerishability] && (
                    <View style={styles.shipmentContainer}>
                      <AppText
                        style={[
                          styles.orderStatusContainer,
                          {marginTop: 0, paddingHorizontal: 0},
                        ]}
                        fontType={SF_PRO_DISPLAY}>
                        Shipment 1 of{' '}
                        {!item.nonPerishableId && item.perishableId ? '1' : '1'}
                      </AppText>

                      {item.isCancelled ? (
                        <AppText
                          style={[
                            styles.orderStatusContainer,
                            {marginTop: 0, paddingHorizontal: 0},
                          ]}
                          // style={{...styles.orderStatus, color: '#D3455B'}}
                          fontType={SF_PRO_DISPLAY_MEDIUM}>
                          {item[perishability]?.orderStatus}
                        </AppText>
                      ) : item.isDelivered ? (
                        <AppText
                          style={[
                            styles.orderStatus,
                            {
                              marginTop: 0,
                              paddingHorizontal: 0,
                              color: '#1AAE9F',
                            },
                          ]}
                          fontType={SF_PRO_DISPLAY_MEDIUM}>
                          {item[perishability]?.orderStatus}
                        </AppText>
                      ) : (
                        <AppText
                          style={[
                            styles.orderStatus,
                            {marginTop: 0, paddingHorizontal: 0},
                          ]}
                          fontType={SF_PRO_DISPLAY_MEDIUM}>
                          {item[perishability]?.orderStatus}
                          {'\n'}
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={styles.date}>
                            {moment(
                              item[perishability]?.shipmentDeliveryDate,
                            ).format('DD MMM, hh:mm a') === 'Invalid date'
                              ? item[perishability]?.shipmentDeliveryDate
                              : moment(
                                  item[perishability]?.shipmentDeliveryDate,
                                ).format('DD MMM, hh:mm a')}
                          </AppText>
                        </AppText>
                      )}
                    </View>
                  )}

                  <View>
                    {item.cartrequest[cartPerishability].cartItem.map(
                      (prd, index) => {
                        console.log('TTTTTT', prd);
                        return (
                          <View
                            style={{
                              ...styles.orderStatusContainer,

                              flex: 1,
                              paddingHorizontal: 0,
                              flexDirection: 'row',
                              justifyContent: 'space-between',
                            }}>
                            {item.isCancelled ? (
                              <Image
                                style={{height: 30, width: 30}}
                                source={require('../../../assets/cancelled.png')}
                                resizeMode="contain"
                              />
                            ) : prd.status.toLowerCase() === 'pending' ? (
                              <Image
                                style={{height: 30, width: 30}}
                                source={require('../../../assets/pending.png')}
                                resizeMode="contain"
                              />
                            ) : prd.status.toLowerCase() === 'cancelled' ? (
                              <Image
                                style={{height: 30, width: 30}}
                                source={require('../../../assets/cancelled.png')}
                                resizeMode="contain"
                              />
                            ) : prd.status.toLowerCase() ===
                                'out for delivery' ||
                              prd.status.toLowerCase() === 'completed' ? (
                              <Image
                                style={{height: 30, width: 30}}
                                source={require('../../../assets/delivered.png')}
                                resizeMode="contain"
                              />
                            ) : (
                              <Image
                                style={{height: 30, width: 30}}
                                source={require('../../../assets/tick.png')}
                                resizeMode="contain"
                              />
                            )}

                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={{
                                fontSize: 14,
                                width: '45%',
                              }}>
                              {prd.brand}-{prd.name}
                              {'\n'}
                              <AppText
                                fontType={SF_PRO_DISPLAY}
                                style={{
                                  fontSize: 14,
                                }}>
                                <AppText
                                  style={{
                                    fontSize: 14,
                                  }}>
                                  {prd.unit}
                                </AppText>
                              </AppText>
                            </AppText>

                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={{
                                fontSize: 14,
                                width: '16%',
                                marginHorizontal: '4.5%',
                              }}>
                              x{prd.count}
                            </AppText>

                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={{
                                fontSize: 14,
                                width: '30%',
                                justifyContent: 'flex-end',
                              }}>
                              Rs. {+prd.totalAmount.toFixed(2)}
                            </AppText>
                          </View>
                        );
                      },
                    )}
                    <View style={[styles.orderDivider]} />

                    <View
                      style={[styles.orderItemInnerList, {marginTop: '5%'}]}>
                      <AppText
                        fontType={SF_PRO_DISPLAY_SEMIBOLD}
                        style={[styles.prdName, styles.sunTotal]}>
                        Subtotal
                      </AppText>
                      <AppText
                        fontType={SF_PRO_DISPLAY_SEMIBOLD}
                        style={[styles.prdName, styles.sunTotal]}>
                        ₹ {Math.round(order.amount).toFixed()}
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
                        style={[styles.prdName, styles.help]}>
                        {' '}
                        - ₹ {Math.round(order.discount).toFixed()}
                      </AppText>
                    </View>

                    {order.cartrequest.hasOwnProperty('loyaltyDiscount') &&
                      Math.round(order.cartrequest.loyaltyDiscount).toFixed() >
                        0 && (
                        <View style={styles.orderItemInnerList}>
                          <AppText
                            fontType={SF_PRO_DISPLAY_SEMIBOLD}
                            style={[styles.prdName, styles.discount]}>
                            Loyalty Discount
                          </AppText>
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={[styles.prdName, styles.help]}>
                            - ₹{' '}
                            {Math.round(
                              order.cartrequest.loyaltyDiscount,
                            ).toFixed()}
                          </AppText>
                        </View>
                      )}

                    {Math.round(order.cartrequest?.handlingCharges).toFixed() >
                      0 && (
                      <View style={styles.orderItemInnerList}>
                        <AppText
                          fontType={SF_PRO_DISPLAY_SEMIBOLD}
                          style={[styles.prdName, styles.discount]}>
                          Handling Charges
                        </AppText>
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={[styles.prdName, styles.discount]}>
                          {' '}
                          ₹{' '}
                          {Math.round(
                            order.cartrequest.handlingCharges,
                          ).toFixed()}
                        </AppText>
                      </View>
                    )}

                    <View style={styles.orderItemInnerList}>
                      <AppText
                        fontType={SF_PRO_DISPLAY_SEMIBOLD}
                        style={[styles.prdName, styles.discount]}>
                        Delivery Charges
                      </AppText>
                      <AppText
                        fontType={SF_PRO_DISPLAY}
                        style={[styles.prdName, styles.discount]}>
                        {' '}
                        ₹{' '}
                        {Math.round(
                          order.cartrequest.deliveryCharges,
                        ).toFixed()}
                      </AppText>
                    </View>

                    <View style={styles.orderItemInnerList}>
                      <AppText
                        fontType={SF_PRO_DISPLAY_BOLD}
                        style={[styles.prdName, styles.total]}>
                        Total
                      </AppText>
                      <AppText
                        fontType={SF_PRO_DISPLAY_BOLD}
                        style={[styles.prdName, styles.total]}>
                        ₹ {Math.round(order.cartrequest.amountTotal).toFixed()}
                      </AppText>
                    </View>
                  </View>
                  <View style={styles.rightPriceContainer}></View>
                  {item?.loyaltyRefund > 0 || item.isCancelled ? (
                    <>
                      <View style={styles.divider} />
                      {item.isOpen &&
                      (item.isCancelled ||
                        (item.isDelivered && item?.refundValue > 0)) ? (
                        <View>
                          <View
                            style={{
                              flexDirection: 'row',
                              alignItems: 'center',
                              paddingHorizontal: HORIZONTALMARGIN,
                              top: 7,
                            }}>
                            <AppIcon
                              iconType={IconType.fontAwsome}
                              name="redo-alt"
                              color="#868686"
                              size={18}
                            />
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={styles.return}>
                              Refund of ₹{' '}
                              {item.isCancelled
                                ? item.amountTotal
                                : item.refundValue}{' '}
                              processed
                              {/* need to change to refundValue ,once refundValue gets captured */}
                            </AppText>
                          </View>
                        </View>
                      ) : null}

                      {item.isOpen && item?.loyaltyRefund > 0 ? (
                        <View>
                          <View
                            style={{
                              flexDirection: 'row',
                              alignItems: 'center',
                              paddingHorizontal: HORIZONTALMARGIN,
                              top: 7,
                              marginTop: 10,
                            }}>
                            <AppIcon
                              iconType={IconType.fontAwsome}
                              name="redo-alt"
                              color="#868686"
                              size={18}
                            />
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={styles.return}>
                              Refund of Loyalty cash {item?.loyaltyRefund}{' '}
                              processed
                              {/* need to change to refundValue ,once refundValue gets captured */}
                            </AppText>
                          </View>
                        </View>
                      ) : null}
                      <View style={styles.divider} />
                    </>
                  ) : null}
                </View>
                <View style={styles.viewDetails}>
                  <TouchableOpacity
                    onPress={() => {
                      this.onViewLessPress(item, index, masterIndex);
                    }}>
                    <AppText
                      fontType={SF_PRO_DISPLAY_MEDIUM}
                      style={{
                        ...styles.serviceViewDetails,
                        fontSize: 16,
                      }}>
                      <Image
                        style={{height: 18, width: 18}}
                        source={require('../../../assets/minus.png')}
                        resizeMode="contain"
                      />{' '}
                      View Less
                    </AppText>
                  </TouchableOpacity>
                </View>
              </Collapsible>
            )}

            <View style={styles.helpCancelContainer}>
              <TouchableOpacity onPress={() => this.needHelp(item)}>
                <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.help}>
                  Need help?
                </AppText>
              </TouchableOpacity>
              <View style={styles.centerBadge}>
                {item.hasOwnProperty('subscribeId') ? (
                  item.subscribeId.length > 2 ? (
                    <SubBadge />
                  ) : (
                    <GroceryBadge />
                  )
                ) : (
                  <GroceryBadge />
                )}
              </View>

              {item.hasOwnProperty('subscribeId') ? null : (
                <>
                  {order.isCancelled ? (
                    <TouchableOpacity onPress={() => this.cancelOrder(item)}>
                      <AppText
                        fontType={SF_PRO_DISPLAY_BOLD}
                        style={styles.reOrder}>
                        Re-Order
                      </AppText>
                    </TouchableOpacity>
                  ) : (
                    <>
                      {order[perishability].orderStatus.toLowerCase() ===
                      'out for delivery' ? (
                        <AppText
                          fontType={SF_PRO_DISPLAY_BOLD}
                          style={{color: '#999'}}>
                          Cancel
                        </AppText>
                      ) : (
                        <TouchableOpacity
                          onPress={() => this.cancelOrder(item)}>
                          <AppText
                            fontType={SF_PRO_DISPLAY_SEMIBOLD}
                            style={styles.cancel}>
                            {order.isCancelled ? (
                              <AppText
                                fontType={SF_PRO_DISPLAY_BOLD}
                                style={styles.reOrder}>
                                Re-Order
                              </AppText>
                            ) : !order.isCancelled && !order.isDelivered ? (
                              <AppText
                                fontType={SF_PRO_DISPLAY_BOLD}
                                style={styles.cancel}>
                                Cancel
                              </AppText>
                            ) : (
                              <AppText
                                fontType={SF_PRO_DISPLAY_BOLD}
                                style={styles.reOrder}>
                                'Re-order'
                              </AppText>
                            )}
                          </AppText>
                        </TouchableOpacity>
                      )}
                    </>
                  )}
                </>
              )}
            </View>
          </View>
        );
      }
    }
  }

  getValueByKey(object, row) {
    return object[row];
  }

  // {"servicesEnum": {"Canceled": 3, "Completed": 2, "Pending": 1}, "slotEnum": {"12pm - 3pm": 2, "3pm - 6pm": 3, "6pm - 8pm": 4, "9am - 12pm": 1}, "statusEnum": {"1": "Under Prcoess", "2": "Partner Assigned", "3": "Completed", "4": "Canceled"}}
  getColorByStatus(status) {
    if (status === 1) {
      return '#323B4C';
    } else if (status === 2) {
      return '#323B4C';
    } else if (status === 3) {
      return SECONDRY_COLOR;
    } else if (status === 4) {
      return '#CE455A';
    } else {
      return '#323B4C';
    }
  }
  getKeyByStatus(status) {
    if (status === 'under process') return 1;
    else if (status === 'out for delivery') return 2;
    else if (status === 'pending') return 3;
    else if (status === 'completed') return 4;
    else if (status === 'cancelled') return 5;
  }
  getValueByKeyOrder(status) {
    if (status === 1) return 'Under Process';
    else if (status === 2) return 'Out for delivery';
    else if (status === 3) return 'Pending';
    else if (status === 4) return 'Completed';
    else if (status === 5) return 'Cancelled';
  }
  getCancelColorByStatus(status) {
    if (status === 1) {
      return '#CE455A';
    } else if (status === 2) {
      return '#9AA9B8';
    } else if (status === 3) {
      return '#E57D43';
    } else if (status === 4) {
      return '#D3455B';
    } else {
      return '#323B4C';
    }
  }

  renderDetailsView(item, index, masterIndex) {
    return (
      <>
        <View style={styles.orderStatusContainer}>
          <View>
            <AppText fontType={SF_PRO_DISPLAY} style={styles.serviceOrder}>
              Placed on
            </AppText>
            <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
              {moment(item.orderData.createdAt).format('DD MMM, hh:mm a')}
            </AppText>
          </View>
          <View style={styles.statusCenterContainer}></View>
          <View style={styles.rightContainer}>
            <AppText fontType={SF_PRO_DISPLAY} style={styles.serviceOrder}>
              Rs. {item.orderData.amountTotal}
            </AppText>
            <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
              {item.orderData.isPaid ? 'Paid' : 'Pay on delivery'}
            </AppText>
          </View>
        </View>
        <View style={[styles.divider]} />
        {/* shipment */}

        {item.orderShipment.map((shipmentItem, shipmentIndex) => {
          return (
            <>
              <AppText
                style={styles.orderStatusContainer}
                fontType={SF_PRO_DISPLAY_BOLD}>{`Shipment ${
                shipmentIndex + 1
              } of ${item.orderShipment.length}`}</AppText>
              <View style={styles.orderStatusContainer}>
                <View>
                  <AppText
                    fontType={SF_PRO_DISPLAY}
                    style={styles.serviceOrder}>
                    Ordered
                  </AppText>
                </View>
                <View style={[styles.statusCenterContainer]}>
                  {shipmentItem.statusCode === 1 ||
                  shipmentItem.statusCode === 2 ? (
                    <>
                      <Slider
                        style={{
                          width: '90%',
                          height: 10,
                          marginHorizontal: '3%',
                        }}
                        minimumValue={0}
                        value={1}
                        maximumValue={2}
                        disabled={true}
                        minimumTrackTintColor={SECONDRY_COLOR}
                        thumbTintColor={SECONDRY_COLOR}
                        maximumTrackTintColor="#d8d8d8"
                        thumbStyle={{height: 8, width: 8}}
                      />
                    </>
                  ) : shipmentItem.statusCode === 3 ? (
                    <>
                      <Slider
                        style={{
                          width: '90%',
                          height: 10,
                          marginHorizontal: '3%',
                        }}
                        minimumValue={0}
                        value={2}
                        maximumValue={2}
                        disabled={true}
                        minimumTrackTintColor={SECONDRY_COLOR}
                        thumbTintColor={SECONDRY_COLOR}
                        maximumTrackTintColor="#d8d8d8"
                        thumbStyle={{height: 8, width: 8}}
                      />
                    </>
                  ) : (
                    <></>
                  )}
                </View>
                <View style={styles.rightContainer}>
                  <AppText
                    fontType={SF_PRO_DISPLAY}
                    style={styles.serviceOrder}>
                    {this.getValueByKey(
                      enums.statusEnum,
                      `${shipmentItem.statusCode}`,
                    ) === 'Partner Assigned'
                      ? 'Appointment'
                      : this.getValueByKey(
                          enums.statusEnum,
                          `${shipmentItem.statusCode}`,
                        )}
                  </AppText>
                </View>
              </View>

              <View
                style={[
                  styles.orderStatusContainer,
                  {justifyContent: 'space-between', marginTop: 2},
                ]}>
                <View>
                  <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                    {moment(shipmentItem.createdAt).format('DD MMM, hh:mm a')}
                  </AppText>
                </View>

                <View style={styles.rightContainer}>
                  <AppText
                    fontType={SF_PRO_DISPLAY}
                    style={[styles.date, {marginTop: 8}]}>
                    {moment(shipmentItem.date).format('DD MMM')},
                    {this.getValueByKey(
                      enums.slotEnum,
                      `${shipmentItem.slotId}`,
                    )}
                  </AppText>
                </View>
              </View>

              {shipmentItem.services.map((serviceItems, serviceIndex) => {
                return (
                  <View
                    style={{
                      ...styles.orderStatusContainer,
                      justifyContent: 'center',
                      flex: 1,
                      alignItems: 'center',
                      paddingHorizontal: 30,
                      flexDirection: 'row',
                    }}>
                    {serviceItems.status === 5 ? (
                      <Image
                        style={{height: 30, width: 30}}
                        source={require('../../../assets/cancelled.png')}
                        resizeMode="contain"
                      />
                    ) : serviceItems.status === 2 ||
                      serviceItems.status === 4 ? (
                      <Image
                        style={{height: 30, width: 30}}
                        source={require('../../../assets/delivered.png')}
                        resizeMode="contain"
                      />
                    ) : serviceItems.status === 3 ? (
                      <Image
                        style={{height: 30, width: 30}}
                        source={require('../../../assets/pending.png')}
                        resizeMode="contain"
                      />
                    ) : (
                      <Image
                        style={{height: 30, width: 30}}
                        source={require('../../../assets/tick.png')}
                        resizeMode="contain"
                      />
                    )}
                    <AppText
                      fontType={SF_PRO_DISPLAY}
                      style={{
                        fontSize: 14,
                        width: '45%',
                      }}>
                      {serviceItems?.serviceCategoryName}
                      {'\n'}
                      {serviceItems.serviceName}
                    </AppText>

                    <AppText
                      fontType={SF_PRO_DISPLAY}
                      style={{
                        fontSize: 14,
                        width: '16%',
                        marginHorizontal: '4.5%',
                      }}>
                      x{serviceItems.qty}
                    </AppText>
                    <AppText
                      fontType={SF_PRO_DISPLAY}
                      style={{
                        fontSize: 14,
                        width: '30%',
                        justifyContent: 'flex-end',
                      }}>
                      Rs. {serviceItems.maxPrice}
                    </AppText>
                  </View>
                );
              })}
              <View style={[styles.serviceDivider]} />
            </>
          );
        })}

        <View
          style={[
            styles.orderStatusContainer,
            {justifyContent: 'space-between'},
          ]}>
          <View>
            <AppText fontType={SF_PRO_DISPLAY} style={styles.serviceOrder}>
              Subtotal
            </AppText>
          </View>
          <View style={styles.rightContainer}>
            <AppText fontType={SF_PRO_DISPLAY} style={styles.serviceOrder}>
              Rs. {item.orderData.amount}
            </AppText>
          </View>
        </View>

        {item.orderData.convFee > 0 ? (
          <View
            style={[
              styles.orderStatusContainer,
              {justifyContent: 'space-between'},
            ]}>
            <View>
              <AppText fontType={SF_PRO_DISPLAY} style={styles.serviceOrder}>
                Convenience
              </AppText>
            </View>
            <View style={styles.rightContainer}>
              <AppText fontType={SF_PRO_DISPLAY} style={styles.serviceOrder}>
                + Rs. {item.orderData.convFee}
              </AppText>
            </View>
          </View>
        ) : null}
        <View
          style={[
            styles.priceStatusContainer,
            {justifyContent: 'space-between'},
          ]}>
          <View>
            <AppText fontType={SF_PRO_DISPLAY} style={styles.serviceOrder}>
              Discount
            </AppText>
          </View>

          <View style={styles.rightContainer}>
            <AppText fontType={SF_PRO_DISPLAY} style={styles.help}>
              - Rs. {item.orderData.discount}
            </AppText>
          </View>
        </View>

        {item.orderData.couponDiscount > 0 ? (
          <View
            style={[
              styles.priceStatusContainer,
              {justifyContent: 'space-between'},
            ]}>
            <View>
              <AppText fontType={SF_PRO_DISPLAY} style={styles.serviceOrder}>
                Coupon Discount
              </AppText>
            </View>

            <View style={styles.rightContainer}>
              <AppText fontType={SF_PRO_DISPLAY} style={styles.help}>
                - Rs. {item.orderData.couponDiscount}
              </AppText>
            </View>
          </View>
        ) : (
          <></>
        )}

        {item.orderData.hasOwnProperty('loyaltyDiscount') &&
          Math.round(item.orderData.loyaltyDiscount).toFixed() > 0 && (
            <View
              style={[
                styles.priceStatusContainer,
                {justifyContent: 'space-between'},
              ]}>
              <View>
                <AppText fontType={SF_PRO_DISPLAY} style={styles.serviceOrder}>
                  Loyalty Discount
                </AppText>
              </View>

              <View style={styles.rightContainer}>
                <AppText fontType={SF_PRO_DISPLAY} style={styles.help}>
                  - Rs {Math.round(item.orderData.loyaltyDiscount).toFixed()}
                </AppText>
              </View>
            </View>
          )}

        <View
          style={[
            styles.orderStatusContainer,
            {justifyContent: 'space-between'},
          ]}>
          <View>
            <AppText
              fontType={SF_PRO_DISPLAY_SEMIBOLD}
              style={{...styles.serviceOrder, fontWeight: '500'}}>
              Total
            </AppText>
          </View>

          <View style={styles.rightContainer}>
            <AppText
              fontType={SF_PRO_DISPLAY_SEMIBOLD}
              style={{...styles.serviceOrder, fontWeight: '500'}}>
              Rs. {item.orderData.amountTotal}
            </AppText>
          </View>
        </View>

        {item.orderData.refundStatus === 1 ? (
          <>
            <View style={{alignItems: 'center'}}>
              <View style={styles.divider} />
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingHorizontal: HORIZONTALMARGIN,
                  top: 7,
                }}>
                <AppIcon
                  iconType={IconType.fontAwsome}
                  name="redo-alt"
                  color="#868686"
                  size={18}
                />
                <AppText fontType={SF_PRO_DISPLAY} style={styles.return}>
                  Refund of Rs. {item.orderData.refundValue} was processed.
                  {/* need to change to refundValue ,once refundValue gets captured */}
                </AppText>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingHorizontal: HORIZONTALMARGIN,
                  top: 7,
                  marginTop: 10,
                }}>
                <AppIcon
                  iconType={IconType.fontAwsome}
                  name="redo-alt"
                  color="#868686"
                  size={18}
                />
                <AppText fontType={SF_PRO_DISPLAY} style={styles.return}>
                  Refund of Loyalty cash {item.orderData.loyaltyRefund}{' '}
                  processed
                  {/* need to change to refundValue ,once refundValue gets captured */}
                </AppText>
              </View>
              <View style={styles.divider} />
            </View>
          </>
        ) : (
          <></>
        )}

        <View style={styles.viewDetails}>
          <TouchableOpacity
            onPress={() => {
              this.setState({
                serviceDetailsVisible: false,
                currentServiceId: item.orderData.id,
              });
              var servicehistory = this.state.oderHistory;
              servicehistory[masterIndex].data[index].isOpen = false;
              this.setState({servicehistory});
            }}>
            <AppText
              fontType={SF_PRO_DISPLAY_MEDIUM}
              style={{
                ...styles.serviceViewDetails,
                fontSize: 16,
              }}>
              <Image
                style={{height: 18, width: 18}}
                source={require('../../../assets/minus.png')}
                resizeMode="contain"
              />{' '}
              View Less
            </AppText>
          </TouchableOpacity>
        </View>
      </>
    );
  }

  viewMoreOrders() {
    return (
      <View>
        <TouchableOpacity
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 50,
            marginTop: 30,
          }}
          onPress={() => this.loadMorePastOrders()}>
          <AppText
            fontType={SF_PRO_DISPLAY_SEMIBOLD}
            style={styles.subTitleGreen}
            color={SECONDRY_COLOR}>
            View previous orders
          </AppText>
        </TouchableOpacity>
      </View>
    );
  }

  viewUpcomingOrders() {
    return (
      <View>
        <TouchableOpacity
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 50,
            marginTop: 30,
          }}
          onPress={() => this.loadMoreFutureOrders()}>
          <AppText
            fontType={SF_PRO_DISPLAY_SEMIBOLD}
            style={styles.subTitleGreen}
            color={SECONDRY_COLOR}>
            View more orders
          </AppText>
        </TouchableOpacity>
      </View>
    );
  }
  viewPrevoiusOrders() {
    return (
      <View>
        <TouchableOpacity
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            // marginBottom: 50,
            // marginTop: 30,
          }}
          onPress={() => this.loadMorePastOrders()}>
          <AppText
            fontType={SF_PRO_DISPLAY_SEMIBOLD}
            style={styles.subTitleGreen}
            color={SECONDRY_COLOR}>
            View previous orders
          </AppText>
        </TouchableOpacity>
      </View>
    );
  }
  renderDetailsViewSub(item, index, masterIndex) {
    return (
      <>
        <View style={styles.orderStatusContainer}>
          <View>
            <AppText fontType={SF_PRO_DISPLAY} style={styles.serviceOrder}>
              {item.isDeliverd ? 'Placed On' : 'Arriving by'}
            </AppText>
            {/* <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
              {moment(item.dates).format('DD MMM, hh:mm a')}
            </AppText> */}
          </View>
          <View style={styles.statusCenterContainer}></View>
          <View style={styles.rightContainer}>
            <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
              {item.product.selectedTime}
            </AppText>
          </View>
        </View>
        <View style={[styles.divider]} />
        <View
          style={[
            {
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 8,
            },
          ]}>
          <View style={styles.orderDetaile}>
            <View style={styles.ItemList}>
              <View
                style={{
                  ...styles.orderStatusContainer,
                  justifyContent: 'center',
                  flex: 1,
                  alignItems: 'center',
                  paddingHorizontal: 10,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginLeft: -10,
                }}>
                {item.isDeliverd && (
                  <Image
                    style={{height: 30, width: 30}}
                    source={require('../../../assets/delivered.png')}
                    resizeMode="contain"
                  />
                )}
                {item.isCancled && (
                  <Image
                    style={{height: 30, width: 30}}
                    source={require('../../../assets/cancelled.png')}
                    resizeMode="contain"
                  />
                )}

                {!item.isDeliverd && !item.isCancled && (
                  <Image
                    style={{height: 30, width: 30}}
                    source={require('../../../assets/tick.png')}
                    resizeMode="contain"
                  />
                )}
                <AppText
                  fontType={SF_PRO_DISPLAY}
                  style={{
                    fontSize: 14,
                    width: '70%',
                  }}>
                  {item.product.name} x {item.product.quantityCount}
                  {'\n'}
                  {item.product.unit}
                </AppText>

                <AppText
                  fontType={SF_PRO_DISPLAY}
                  style={{
                    fontSize: 14,
                  }}>
                  Rs. {item.product.priceDiscounted}
                </AppText>
              </View>
            </View>
          </View>
        </View>
        <View style={styles.viewDetails}>
          <AppText
            onPress={() => {
              this.onViewLessPress(item, index, masterIndex);
            }}
            fontType={SF_PRO_DISPLAY_MEDIUM}
            style={{
              ...styles.serviceViewDetails,
              fontSize: 16,
              marginTop: 20,
            }}>
            <Image
              style={{height: 18, width: 18}}
              source={require('../../../assets/plus.png')}
              resizeMode="contain"
            />
            View Less
          </AppText>
        </View>
      </>
    );
  }
  refressControll() {
    this.setState({isOrderLoading: true});
    this.getUserOrder();
  }

  renderServiceItem({item, index}) {}

  onSelectType(type) {
    console.log('TYPEE', type);

    if (type === 5) {
      this.props.navigation.navigate('DMOrderHistory');
      return;
    }

    this.setState(
      {
        selectedOrderType: type,
        isOrderLoading: true,
      },
      () => this.getUserOrder(),
    );
  }
  render() {
    const {currentUser} = this.props.context;
    let rightActions = [
      {
        type: RightActionType.setVacation,
      },
    ];
    const typesOfOrders = [
      {id: 1, name: 'All'},
      {id: 2, name: 'Grocery orders'},
      {id: 3, name: 'Services orders'},
      {id: 4, name: 'Subscriptions'},
    ];

    return (
      <>
        <MasterView>
          <Header
            title={'Order History Page'}
            headerTitle={styles.headerTitle}
            leftAction={LeftActionType.back}
            navigation={this.props.navigation}
            rightActions={rightActions}
          />
          {this.state.isOrderLoading ? (
            <View style={styles.progrssBar}>
              <View style={{flex: 1}}>
                <Progressbar color={PRIMARY_COLOR} size="small" />
                <AppText
                  fontType={SF_PRO_DISPLAY}
                  style={{
                    position: 'absolute',
                    top: '53%',
                    alignSelf: 'center',
                  }}>
                  Fetching your orders
                </AppText>
              </View>
            </View>
          ) : (
            <>
              <ScrollView
                style={{
                  flex: 1,
                  backgroundColor: '#f4f4f4',
                }}>
                {this.state.ordersCounts != null && (
                  <SortTitles
                    ordersCount={this.state.ordersCounts}
                    selectedType={this.state.selectedOrderType}
                    onSelectType={this.onSelectType}
                  />
                )}

                {this.state.selectedOrderType == 1 ||
                this.state.selectedOrderType == 4
                  ? this.viewPrevoiusOrders()
                  : null}

                {this.state.oderHistory.length > 0 && (
                  <FlatList
                    contentContainerStyle={{paddingBottom: HORIZONTALMARGIN}}
                    data={this.state.oderHistory}
                    renderItem={this.renderItem}
                    initialNumToRender={2}
                    keyExtractor={
                      (item) => item.dates.toString()
                      // item.type === 'services'
                      //   ? item.orderData._id.toString()
                      //   : item._id.toString()
                    }

                    // ListFooterComponent={
                    //   this.state.oderHistory.length != 0 &&
                    //   this.state.orderResponse != this.state.oderHistory.length
                    //     ? this.renderFotter
                    //     : null
                    // }
                  />
                )}

                {this.state.selectedOrderType == 2 ||
                this.state.selectedOrderType == 3
                  ? this.viewMoreOrders()
                  : this.viewUpcomingOrders()}
              </ScrollView>
            </>
          )}
          <CustomAlert
            isShow={this.state.alertVisible}
            title="Cancel Order"
            description={`Are you sure? Click Yes to continue`}
            cancelButton="No"
            okButton="Yes"
            okButtonClick={this.okButtonClick.bind(this)}
            cancelButtonClick={this.cancelButtonClick.bind(this)}
          />
          <CustomAlert
            isShow={this.state.alertMarketVisible}
            title="Cancel Order"
            description={`Are you sure? Click Yes to continue`}
            cancelButton="No"
            okButton="Yes"
            okButtonClick={this.okButtonMarketClick.bind(this)}
            cancelButtonClick={this.cancelButtonClick.bind(this)}
          />
          <CustomAlert
            isShow={this.state.reorderDialog}
            title="Re-Order"
            description={`Some products might be out of stock.\n Do you wish to continue?`}
            cancelButton="No"
            okButton="Yes"
            okButtonClick={this.reOrderokClick.bind(this)}
            cancelButtonClick={this.reOrderCancelClick.bind(this)}
          />
          <CustomAlert
            isShow={this.state.errorDialog}
            title="Uh-oh! "
            description={`Looks like we are unable to cancel this order at the moment. Kindly raise a ticket through "Need Help" & our support team would be able to assist you.`}
            okButton="OK"
            okButtonClick={this.errorOkClick.bind(this)}
          />
          {/* <Modal
            animationType={'fade'}
            transparent={true}
            visible={this.state.isCancel}>
            <View style={styles.outerContainer}>
              <View style={styles.progressContainer}>
                <Progressbar color={PRODUC_COLOR} />
              </View>
            </View>
          </Modal> */}

          <Modal
            animationType={'fade'}
            transparent={true}
            visible={this.state.isCancelling}>
            <View style={styles.outerContainer}>
              <View style={styles.progressContainer}>
                <Progressbar color={PRODUC_COLOR} />
              </View>
            </View>
          </Modal>
        </MasterView>
      </>
    );
  }
}

export default withContext()(Profile);
