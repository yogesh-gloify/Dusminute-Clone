import React, {Component, createRef} from 'react';
import {
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  DeviceEventEmitter,
} from 'react-native';
import {
  MasterView,
  Header,
  AppText,
  LeftActionType,
  calculateDicount,
  AppActionSheet,
  Progressbar,
  AppIcon,
  IconType,
  AppButton,
  CustomAlert,
  CART_CHANGE,
} from '../shared';
import styles from './style';
import Service from '../../utilities/Service';
import {
  TOUCHABLE_ACTIVE_OPACITY,
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY,
  SF_PRO_DISPLAY_SEMIBOLD,
  SF_PRO_DISPLAY_MEDIUM,
  PRIMARY_COLOR,
  HORIZONTALMARGIN,
} from '../shared/AppTheme';
import {
  clearCart,
  setCart,
  getCart,
  getDeliverable,
  getUser,
} from '../../utilities/AppStorage';
import CardSnakbar from '../shared/components/cardSnakbar';
import Toast, {DURATION} from 'react-native-easy-toast';

var pageProps = {};
export default class ServiceDetail extends Component {
  constructor(props) {
    super(props);
    pageProps = props.route.params || {};
    this.state = {
      isLoading: true,
      service: {},
      options: [],
      cartItem: {},
      replaceItem: {},
      outOfDeliverable: false,
      alertVisible: false,
    };
    this.actionSheetRef = createRef();
    this.priceSelct = this.priceSelct.bind(this);
    this.closeSheet = this.closeSheet.bind(this);
    this.goCart = this.goCart.bind(this);
  }

  componentDidMount() {
    getUser().then((dbUser) => {
      if (dbUser != null) {
        var user = JSON.parse(dbUser);
        getDeliverable().then( (response) => {
    
          var outDelivery = JSON.parse(response);
          this.setState({outOfDeliverable: true});
        });
      }
    });
    this.initPage();
  }

  initPage() {
    this.getServiceDetail();
    this.getCartValue();
  }

  getServiceDetail() {
    var serviceId = pageProps.service.id;
    Service.getSeviceDetail({serviceId}).then((response) => {
      if (response.success) {
        var service = response.data;
     
        this.setState({service, isLoading: false});
      } else {
        this.setState({isLoading: false});
      }
    });
  }

  goCart() {
    this.props.navigation.push('Cart');
  }

  getCartValue() {
    getCart().then((dbCart) => {
      if (dbCart != null) {
        var cartItem = JSON.parse(dbCart);
        this.setState({cartItem});
      } else {
        this.setState({cartItem: {}});
      }
    });
  }

  closeSheet() {
    this.setState({selectedItem: {}});
    this.actionSheetRef.current.hide();
  }

  priceSelct(index) {
    var serviceItem = this.state.service;
    serviceItem.selectedSizeIndex = index;
    this.changeType(serviceItem, index);
    this.setState(
      {
        service: serviceItem,
      },
      () => {
        this.closeSheet();
      },
    );
  }

  changeType(item, selectedSlotIndex) {
    var cartItem = this.state.cartItem;
    if (cartItem && cartItem.items) {
      var item = cartItem.items[item._id];
      if (item) {
        var priceDetail = this.getCurrrentStorePrice();
        var type = Object.keys(priceDetail)[selectedSlotIndex];
        var isBhkService = item.service.serviceType.toLowerCase() == 'bhk';
        item.service.selectedSizeIndex = selectedSlotIndex;
        item.selectSizeType = type;
        item.service.totalAmount =
          (isBhkService
            ? priceDetail[type].priceDiscounted
            : priceDetail.priceDiscounted) * item.count;
        setCart(cartItem);
        this.setState({cartItem}, () => {
          this.cartChange();
        });
      }
    }
  }

  getCurrrentStorePrice() {
    var prices = this.state.service.price;
    if (Array.isArray(prices[0].priceDetail)) {
      var index = prices[0].priceDetail.findIndex(
        (x) => x.storeId == pageProps.user.communityId._id,
      );
      if (index > -1) return prices[0].priceDetail[index].priceDetail;
      else return null;
    } else {
      // var index = 0;//prices.findIndex(x => x.storeId == pageProps.user.communityId._id);
      var index = prices.findIndex(
        (x) => x.storeId == pageProps.user.communityId._id,
      );
      if (index > -1) return prices[index || 0].priceDetail;
      else return null;
    }
  }

  onDropDownPress(item) {
    var serviceItem = this.state.serviceItem;
    var cartItem = this.state.cartItem;
    item.selectedSizeIndex = item.selectedSizeIndex || 0;
    if (cartItem && cartItem.items) {
      var dbitem = cartItem.items[item._id];
      if (dbitem) {
        item.selectedSizeIndex = dbitem.service.selectedSizeIndex || 0;
      }
    }
    serviceItem = item;
    var options = [];
    var type = Object.entries(this.getCurrrentStorePrice());
    type.map((t, index) => {
      options.push({type: t[0], price: t[1]});
    });
    this.setState({options, service: serviceItem}, () => {
      this.actionSheetRef.current.setModalVisible();
    });
  }

  okButtonClick() {
    clearCart();
    this.setState({alertVisible: false, cartItem: {}}, () => {
      this.addToCart(this.state.replaceItem);
    });
  }

  cancelButtonClick() {
    this.setState({alertVisible: false});
  }

  addToCart(item) {
    var count = 1;
    var priceDetail = this.getCurrrentStorePrice();
    var type = Object.keys(priceDetail)[item.selectedSizeIndex || 0];
    var isBhkService = item.serviceType.toLowerCase() == 'bhk';
    var newCartItem = {
      service: {
        ...item,
        totalAmount:
          (isBhkService
            ? priceDetail[type].priceDiscounted
            : priceDetail.priceDiscounted) * count,
      },
      count: count,
      selectSizeType: type,
    };
    var cartValue = {
      amountTotal:
        (isBhkService
          ? priceDetail[type].priceDiscounted
          : priceDetail.priceDiscounted) * count,
      deliveryCharges: 0,
      couponDiscount: 0,
      couponName: null,
    };
    var cart = {
      ...cartValue,
      items: {
        [item._id]: newCartItem,
      },
    };
    var cartItem = this.state.cartItem;
    if (cartItem.items && Object.keys(cartItem.items).length > 0) {
      var cartEntries = Object.entries(cartItem.items);
      if (cartEntries[0][1].product) {
        //replace product to cart // check cart value [isProduct/isSevices]
        this.setState({alertVisible: true, replaceItem: item});
      } else {
        cartItem.items[item._id] = newCartItem;
        setCart(cartItem);
        this.setState({cartItem}, () => {
          this.cartChange();
        });
      }
    } else {
      var cart = {
        ...cartValue,
        items: {
          [item._id]: newCartItem,
        },
      };
      setCart(cart);
      this.setState({cartItem: cart}, () => {
        this.cartChange();
      });
    }
  }

  addSubItem(item, cartItem, isAdd) {
    var count = cartItem.count;
    var priceDetail = this.getCurrrentStorePrice();
    var type = Object.keys(priceDetail)[item.selectedSizeIndex || 0];
    var isBhkService = item.serviceType.toLowerCase() == 'bhk';
    if (isAdd) {
      count += 1;
    } else {
      count -= 1;
    }
    var cartItem = this.state.cartItem;
    if (count > 0) {
      cartItem.items[item._id].count = count;
      cartItem.items[item._id].selectSizeType = type;
      cartItem.items[item._id].service.selectedSizeIndex =
        item.selectedSizeIndex || 0;
      cartItem.items[item._id].service.totalAmount =
        (isBhkService
          ? priceDetail[type].priceDiscounted
          : priceDetail.priceDiscounted) * count;
    } else {
      delete cartItem.items[item._id];
    }

    this.setState({cartItem}, () => {
      this.cartChange();
    });
    setCart(cartItem);
  }

  alreadyBook(item) {
    this.toast.show('Service already booked', 2000);
  }

  cartChange() {
    this.changeCartEvent = DeviceEventEmitter.emit(CART_CHANGE);
  }

  render() {
    let {service, isLoading} = this.state;
    var price = !isLoading ? this.getCurrrentStorePrice() : null;
    var cartItem =
      this.state.cartItem.items && price
        ? this.state.cartItem.items[service._id]
        : null; //cartItem ? cartItem.service.selectedSizeIndex || 0
    var type = price
      ? isLoading
        ? 0
        : service.serviceType.toLowerCase() == 'bhk'
        ? Object.keys(price)[
            cartItem
              ? cartItem.service.selectedSizeIndex || 0
              : service.selectedSizeIndex || 0
          ]
        : 0
      : null;
    return (
      <MasterView>
        <Header
          title={pageProps.service.title}
          headerTitle={styles.headerTitle}
          leftAction={LeftActionType.back}
          navigation={this.props.navigation}
        />
        {isLoading ? (
          <View style={styles.progrssBar}>
            <Progressbar color={PRIMARY_COLOR} size="small" />
          </View>
        ) : !price ? (
          <View style={styles.noItemContainer}>
            <AppText fontType={SF_PRO_DISPLAY}>No service available</AppText>
          </View>
        ) : (
          <ScrollView>
            <View style={styles.subItemContainer}>
              <View style={styles.prdContainer}>
                <View>
                  <Image
                    style={styles.prdImage}
                    source={require('../../images/serviceprd.png')}
                  />
                </View>
                <View style={{flex: 1}}>
                  <View style={styles.prdNameContainer}>
                    <AppText fontType={SF_PRO_DISPLAY} style={styles.subItem}>
                      {service.serviceName}
                      {service.serviceType.toLowerCase() == 'bhk' ? (
                        price[type].priceDiscount > 0 ? (
                          <View>
                            <AppText
                              fontType={SF_PRO_DISPLAY_MEDIUM}
                              style={styles.offerText}>
                              {calculateDicount(
                                price[type].price,
                                price[type].discountedPrice,
                              )}
                              % OFF
                            </AppText>
                          </View>
                        ) : null
                      ) : price.priceDiscount > 0 ? (
                        <View>
                          <AppText
                            fontType={SF_PRO_DISPLAY_MEDIUM}
                            style={styles.offerText}>
                            {calculateDicount(price.price, price.discountedPrice)}
                            % OFF
                          </AppText>
                        </View>
                      ) : null}
                    </AppText>
                  </View>
                  {service.serviceType.toLowerCase() == 'bhk' ? (
                    <View style={styles.subItemBottomContainer}>
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.sizelbl}>
                        Select size
                      </AppText>
                      <TouchableOpacity
                        activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
                        style={styles.dropdowContainer}
                        onPress={() => this.onDropDownPress(service)}>
                        <AppText
                          fontType={SF_PRO_DISPLAY_MEDIUM}
                          style={styles.drdTitle}>
                          {type.toLowerCase()}{' '}
                        </AppText>
                        <AppIcon
                          iconType={IconType.materialIcons}
                          name="keyboard-arrow-down"
                          color={PRIMARY_COLOR}
                          size={16}
                        />
                      </TouchableOpacity>
                    </View>
                  ) : (
                    <View style={styles.generalPriceMar}>
                      <View style={styles.generalPriceCon}>
                        <AppText
                          fontType={SF_PRO_DISPLAY_SEMIBOLD}
                          style={styles.offerPrice}>
                          ₹ {price.priceDiscounted}{' '}
                        </AppText>
                        {price.priceDiscounted ? (
                          <AppText
                            fontType={SF_PRO_DISPLAY_MEDIUM}
                            style={styles.price}>
                            ₹ {price.price}
                          </AppText>
                        ) : null}
                      </View>
                      {!cartItem ? (
                        <AppButton
                          text="Add"
                          style={
                            !this.state.outOfDeliverable
                              ? styles.bookNowButtonDisable
                              : styles.bookNowButton
                          }
                          textStyle={
                            !this.state.outOfDeliverable
                              ? styles.btnBookDisable
                              : styles.btnBook
                          }
                          onPress={() => {
                            if (this.state.outOfDeliverable) {
                              this.addToCart(service);
                            }
                          }}
                        />
                      ) : (
                        <View style={styles.addButtonContainer}>
                          <AppButton
                            style={[styles.btnText, styles.leftButton]}
                            text="-"
                            onPress={() => {
                              this.addSubItem(service, cartItem, false);
                            }}
                          />
                          <AppText
                            fontType={SF_PRO_DISPLAY_BOLD}
                            style={[styles.btnText, styles.qty]}>
                            {cartItem.count}
                          </AppText>
                          <AppButton
                            style={[styles.btnText, styles.rightButton]}
                            text="+"
                            onPress={() => {
                              this.addSubItem(service, cartItem, true);
                            }}
                          />
                        </View>
                      )}
                    </View>
                  )}
                </View>
              </View>
              <View style={styles.prdDetail}>
                <AppText
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={styles.provider}>
                  {service.description}
                </AppText>
                <View style={[styles.bookContainer]}>
                  {service.serviceType.toLowerCase() == 'bhk' && (
                    <AppText
                      fontType={SF_PRO_DISPLAY_SEMIBOLD}
                      style={styles.offerPrice}>
                      ₹ {price[type].priceDiscounted}{' '}
                    </AppText>
                  )}
                  {service.serviceType.toLowerCase() == 'bhk' &&
                    (price[type].priceDiscounted ? (
                      <AppText
                        fontType={SF_PRO_DISPLAY_MEDIUM}
                        style={styles.price}>
                        ₹ {price[type].price}
                      </AppText>
                    ) : null)}
                  {!cartItem && service.serviceType.toLowerCase() == 'bhk' ? (
                    <AppButton
                      text={
                        service.serviceType.toLowerCase() == 'bhk'
                          ? 'Book now'
                          : 'Add'
                      }
                      style={styles.bookNowButton}
                      textStyle={styles.btnBook}
                      onPress={() => {
                        this.addToCart(service);
                      }}
                    />
                  ) : (
                    service.serviceType.toLowerCase() == 'bhk' && (
                      <AppButton
                        text="Booked"
                        style={styles.bookNowButton}
                        textStyle={styles.btnBook}
                        onPress={() => {
                          this.alreadyBook(service);
                        }}
                      />
                    )
                  )}
                </View>
              </View>
            </View>
          </ScrollView>
        )}
        <AppActionSheet
          title="Select type"
          options={this.state.options}
          actionSheetRef={this.actionSheetRef}
          closeSheet={this.closeSheet}
          active={this.state.service.selectedSizeIndex || 0}
          onSelect={this.priceSelct}
        />
        <CustomAlert
          isShow={this.state.alertVisible}
          title="Replace cart items?"
          description={`Your cart already contains products. Do you want to discard the selection & add new category?`}
          cancelButton="No"
          okButton="Yes"
          okButtonClick={this.okButtonClick.bind(this)}
          cancelButtonClick={this.cancelButtonClick.bind(this)}
        />
        <CardSnakbar
          navigation={this.props.navigation}
          message="Proceed to pay"
          icon="cart-outline"
          onPress={this.goCart}
          isCart={true}
        />
        <Toast
          ref={(toast) => (this.toast = toast)}
          style={{backgroundColor: 'green'}}
          textStyle={{color: 'white', fontFamily: SF_PRO_DISPLAY}}
          positionValue={60}
          fadeInDuration={750}
          fadeOutDuration={1000}
        />
      </MasterView>
    );
  }
}
