import React, {Component, createRef} from 'react';
import {
  DeviceEventEmitter,
  Dimensions,
  FlatList,
  Image,
  Modal,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';

import moment from 'moment';
import CalendarPicker from 'react-native-calendar-picker';
import CheckBox from 'react-native-check-box';
import Collapsible from 'react-native-collapsible';
import ConfettiCannon from 'react-native-confetti-cannon';
import Toast from 'react-native-easy-toast';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';

import IIcon from '../../images/icons/ibutton.svg';

import Popover from 'react-native-popover-view';
import {
  clearCart,
  getCart,
  getSettings,
  getUser,
  setCart,
  setDeliverable,
  setSettings,
  setUser,
} from '../../utilities/AppStorage';
import Service from '../../utilities/Service';
import {
  ANALYTICS,
  AppActionSheet,
  AppButton,
  AppIcon,
  AppProgressModal,
  AppText,
  CART_CHANGE,
  COMMUNITY_CHANGE,
  CardView,
  CustomAlert,
  DD_MMM_YYYY,
  GroceryRecommended,
  Header,
  IconType,
  LeftActionType,
  MasterView,
  PaymentType,
  RightActionType,
  YYYY_MM_DD,
  calculateDicount,
  convertGKG,
  convertKg,
  logEvent,
  priceFormat,
} from '../shared';
import {
  CHECK_BOX_COLOR,
  HORIZONTALMARGIN,
  PRIMARY_COLOR,
  SECONDRY_COLOR,
  SF_PRO_DISPLAY,
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY_MEDIUM,
  SF_PRO_DISPLAY_SEMIBOLD,
  TOUCHABLE_ACTIVE_OPACITY,
} from '../shared/AppTheme';
import PaymentSubProduct from '../shared/components/PaymentSubProduct';
import {FrequentlyBoughtStd} from '../shared/components/frequentlyBought/frequentlyBoughtStd';
import PaymentSnakbar from '../shared/components/paymentSnakbar';
import DeleteIcon from './../../images/icons/delete.svg';
import styles from './style';
var {width, height} = Dimensions.get('screen');

// const TIME = ['9:00 am - 12:00 pm', '12:00 pm - 3:00 pm', '3:00 pm - 6:00 pm', '6:00 pm - 8:00 pm']

var pageProps = {};
export default class Cart extends Component {
  constructor(props) {
    super(props);

    this.scrollViewRef = React.createRef();
    this.targetComponentRef = React.createRef();
    pageProps = props.route.params;
    this.state = {
      selectedSuggestedProductType: 1,
      subProducts: [],
      isSubProduct: false,

      user: {},
      currentStoreId: '',
      recommandItem: [],
      popular: [{id: 1}, {id: 2}, {id: 3}, {id: 4}],
      code: '',
      colapseDatePicker: true,
      openTimePicker: false,
      openDatePicker: false,
      outOfStockModal: false,
      activeTime: -1,
      selectedTime: '',
      selectedDate: '',
      reRender: false,
      firstRender: true,
      changeDate: '',
      grocerList: [], //,{id: 2},{id: 3},{id: 4}
      serviceList: [],
      groceryStoreProductList: [],
      subscribeProducts: [
        {id: 1, name: 'Fruits'},
        {id: 2, name: 'Vegetables'},
        {id: 3, name: 'Herbs and flowers'},
      ],
      groceryOutStockProduct: [],
      groceryDCproduct: [],
      isMarketPlaceOpen: false,
      outOfStockProduct: [],
      isService: false,
      isVendor: false,
      cartItem: {},
      discountTotal: 0,
      deliveries: 0,
      handlingCharges: 0,
      countTotal: 0,
      amountTotal: 0,
      grandTotal: 0,
      tax: 0,
      expectedDelMarket: '',
      outOfStockProductList: {},
      marketPlaceCloseMsg: '',
      outOfStock: [],
      InStock: [],
      apiCart: {},
      isLoading: false,
      options: [],
      selectedItem: {},
      selectedItemTimeDate: {},
      selectedItemTimeDateIndex: null,
      selectedTimeIndex: null,
      TIME: [],
      alertVisible: false,
      outOfStockProductTotal: 0,
      settings: {},
      isPay: true,
      couponItem: {},
      currentTime: '',
      today: '',
      tomorrow: '',
      dayAfterTomorrow: '',
      day: '',
      satDate: '',
      alertReferesh: false,
      quantityCheckModal: false,
      outOfDeliverable: false,
      outOfDeliverableModal: false,
      outOfDeliverableMsg: '',
      orignalDate: moment().format(YYYY_MM_DD),
      discountOfCoupon: 0,
      serviceItemTotal: 0,
      serviceTotalDiscount: 0,
      serviceConvFee: 0,
      serviceAmountToPay: 0,
      discountOfCouponType: '',
      serviceCouponDiscount: 0,
      overAllTotalAmount: 0,
      discountWithoutCoupon: 0,
      shipmentData: [],
      dateandtimeSlot: [],
      isShipDateEmpty: true,
      isMarketPlace: false,
      marketAmountTotal: 0,
      marketCouponDiscountAmt: 0,
      marketExpectedDelivery: '',
      shopClosed: false,
      dcProductDeliveryTime: '',
      regularProductsDeliveryTime: '',
      tureDeliveryTime: '',
      trueCounter: 0,
      recomendedIds: [],
      balanceToAdd: 0,
      walletbalance: 0,
      loyaltyCash: 0,
      loyaltyDiscount: 0,
      isLoyaltyAppplied: false,
      isLoyaltyApppliedForceDisabled: false,
      shoot: false,
      timeoutId: null,
    };
    this.onApplyCoupon = this.onApplyCoupon.bind(this);
    this.removeCode = this.removeCode.bind(this);
    this.showDatePicker = this.showDatePicker.bind(this);
    this.onSelectTime = this.onSelectTime.bind(this);
    this.onTimeDone = this.onTimeDone.bind(this);
    this.onDateDone = this.onDateDone.bind(this);
    this.onDateChange = this.onDateChange.bind(this);
    this.addSubItem = this.addSubItem.bind(this);
    this.renderServiceItem = this.renderServiceItem.bind(this);
    this.renderServiceSlot = this.renderServiceSlot.bind(this);
    this.groceryItem = this.groceryItem.bind(this);
    this.closeSheet = this.closeSheet.bind(this);
    this.priceSelct = this.priceSelct.bind(this);
    this.onDropDownPress = this.onDropDownPress.bind(this);
    this.actionSheetRef = createRef();
    this.deleteItem = this.deleteItem.bind(this);
    this.handleReRender = this.handleReRender.bind(this);
    this.deleteRetailItem = this.deleteRetailItem.bind(this);

    this.okButtonRefreshClick = this.okButtonRefreshClick.bind(this);

    this.navigteToCreateSub = this.navigteToCreateSub.bind(this);

    this.subscribeItem = this.subscribeItem.bind(this);
    this.availLoyalty = this.availLoyalty.bind(this);
  }

  componentDidMount() {
    logEvent(ANALYTICS.Cart, ANALYTICS.Cart);
    this.getUserData();
    this.getCartItems();
    this.getSettings();
    this.getDbSettings();
    this.getDeliveryTimeDc();
    this.getDeliveryTime();
    this.getDeliveryTimeTrue();
    this.changeCartEvent = DeviceEventEmitter.addListener(
      CART_CHANGE,
      this.onCartChange.bind(this),
    );

    this.focusListener = this.props.navigation.addListener('focus', () => {
      this.setState({isPay: false});
      //Put your Data loading function here instead of my this.loadData()
    });
  }

  componentWillUnmount() {
    if (this.changeCartEvent) this.changeCartEvent.remove();
  }

  getDbSettings() {
    getSettings().then((dbSettings) => {
      if (dbSettings != null) {
        var settings = JSON.parse(dbSettings);
        var currentTime = moment().format('HH');
        var today = moment().format('DD-MM-YYYY');
        var tomorrow = moment().add(1, 'days').format('DD-MM-YYYY');
        var dayAfterTomorrow = moment().add(2, 'days').format('DD-MM-YYYY');
        var day = moment().format('dddd');
        var satDate = moment().add(3, 'days').format('DD-MM-YYYY');

        var perishableShipmentDate = '';
        var nonPerishableShipmentDate = '';
        if (currentTime > settings.deliveryStoreTime) {
          nonPerishableShipmentDate = tomorrow;
        } else {
          nonPerishableShipmentDate = today;
        }
        if (settings.delayDeliveryDays.includes(day)) {
          if (currentTime > settings.deliveryDCTime) {
            perishableShipmentDate = satDate;
          } else {
            perishableShipmentDate = dayAfterTomorrow;
          }
        } else {
          if (currentTime > settings.deliveryDCTime) {
            perishableShipmentDate = dayAfterTomorrow;
          } else {
            perishableShipmentDate = tomorrow;
          }
        }
        this.setState({
          settings,
          currentTime,
          today,
          tomorrow,
          dayAfterTomorrow,
          day,
          satDate,
        });
      }
    });
  }

  getSettings() {
    Service.getSettings().then((response) => {
      console.log('settingresss', response);
      if (response.success) {
        setSettings(response.data);
        this.setState({settings: response.data});
      }
    });
  }

  onCartChange() {
    this.getCartItems();
  }

  async getUserData() {
    getUser().then(async (dbUser) => {
      if (dbUser != null) {
        var user = JSON.parse(dbUser);
        this.setState({user, currentStoreId: user.communityId._id});
        this.getCommunityDeliverable(user.communityId._id);

        var userId = user._id;
        await Service.getUserDetail({userId}).then((response) => {
          if (response.success) {
            this.setState({
              user: response?.data?.user,
              currentStoreId: response.data.user._id,
            });
            this.getCommunityDeliverable(response.data.user._id);
            setUser(response?.data?.user);
            DeviceEventEmitter.emit(COMMUNITY_CHANGE);
          }
        });
      }
    });
  }
  async getCommunityDeliverable(comId) {
    var communityId = comId;

    Service.getCommunityDeliverable({communityId}).then(async (response) => {
      if (response.success) {
        console.log('DLSTTTT', response.data.isDeliverable);
        if (!response.data.isDeliverable) {
          this.setState({
            outOfDeliverable: true,
            outOfDeliverableModal: true,
            outOfDeliverableMsg: response.message,
          });
          setDeliverable(false);
          // await AsyncStorage.setItem(:'')
        } else {
          setDeliverable(true);
          this.setState({
            outOfDeliverable: false,
            outOfDeliverableModal: false,
            outOfDeliverableMsg: '',
          });
        }
      }
    });
  }
  getCurrrentStorePrice(prices) {
    // var index = prices.findIndex(x => x.storeId == this.state.currentStoreId);
    // return prices[index || 0].priceDetail;
    // if (Array.isArray(prices[0].priceDetail)) {
    //     var index = prices[0].priceDetail.findIndex(x => x.storeId == this.state.currentStoreId);
    //     return prices[0].priceDetail[index].priceDetail;
    // } else {
    //     var index = prices.findIndex(x => x.storeId == this.state.currentStoreId);
    //     return prices[index || 0].priceDetail;
    // }
    return prices;
  }
  handleReRender() {
    this.setState({reRender: true});
  }
  getCartItems() {
    getCart().then((dbCartItem) => {
      if (dbCartItem != null) {
        var cartItem = JSON.parse(dbCartItem);
        console.log('CARTTT@@@', cartItem);
        if (cartItem.items && Object.keys(cartItem.items).length > 0) {
          console.log('Cart#$', cartItem);

          // product
          var cartItemLIst = Object.entries(cartItem.items);
          var grocerList = this.state.grocerList;
          var serviceList = [];
          var productIds = [];
          var subProducts = [];
          var dc_productIds = [];
          var countTotal = 0;
          var amountTotal = 0;
          var discountTotal = 0;
          var grandTotal = 0;
          var groceryDCproduct = this.state.groceryDCproduct;
          var groceryStoreProductList = this.state.groceryStoreProductList;
          var outOfStockProduct = this.state.outOfStockProduct;
          var isMarketPlace;

          console.log('SSCARTTYPESUBB', cartItemLIst[0][1]?.subProduct);
          if (cartItemLIst[0][1].product) {
            isMarketPlace =
              cartItemLIst[0][1].product.isMarketPlace === undefined
                ? false
                : true;
            // products
            cartItemLIst.map((prd) => {
              var isArray = Array.isArray(prd[1].product.unitSellQuantity);
              var selectedQty = prd[1].product.selectedQtyIndex || 0;
              console.log('hell#', selectedQty);
              countTotal += prd[1].count;
              // amountTotal =  (prd[1].product.priceDiscounted || prd[1].product.price) * prd[1].count ;
              amountTotal += !prd[1].product.isFraction
                ? (prd[1].product.priceDiscounted || prd[1].product.price) *
                  prd[1].count
                : isArray
                ? priceFormat(
                    prd[1].product.unitSellQuantity[selectedQty] *
                      prd[1].product.priceDiscounted,
                  ) * prd[1].count
                : priceFormat(
                    prd[1].product.unitSellQuantity *
                      prd[1].product.priceDiscounted,
                  ) * prd[1].count;
              // discountTotal += prd[1].product.priceDiscount * prd[1].count;
              grandTotal += prd[1].product.price * prd[1].count;
              var index = this.state.grocerList.findIndex(
                (x) => x.product._id == prd[0],
              );
              var isOutOfStock = this.state.outOfStock.find((x) => x == prd[0]);
              if (isOutOfStock) {
                if (
                  outOfStockProduct.product &&
                  outOfStockProduct.product[prd[0]]
                ) {
                  outOfStockProduct.product[list.product._id] = list;
                }
                // if (prd[1].product.procurement || prd[1].product.trueProduct) {
                //   dc_productIds.push(prd[0]);
                // } else {
                //   productIds.push(prd[0]);
                // }
              }
              if (prd[1].product.procurement || prd[1].product.trueProduct) {
                dc_productIds.push(prd[0]);
                if (index > -1 && this.state.outOfStockProduct.length == 0) {
                  groceryDCproduct[index] = prd[1];
                } else if (index == -1) groceryDCproduct.push(prd[1]);
              } else {
                productIds.push(prd[0]);
                if (index > -1 && this.state.outOfStock.length == 0) {
                  groceryStoreProductList[index] = prd[1];
                } else if (index == -1 && this.state.outOfStock.length == 0)
                  groceryStoreProductList.push(prd[1]);
              }
              // if(!this.state.outOfStock.includes(prd[0].toString())){
              if (index > -1) grocerList[index] = prd[1];
              else grocerList.push(prd[1]);

              // }
            });
            console.log('cart3', outOfStockProduct);
            groceryDCproduct = groceryDCproduct.flat();
            groceryStoreProductList = groceryStoreProductList.flat();

            let isLoyApplied = true;
            // console.log('adasdasd', this.state.loyaltyCash);
            // if (this.state.loyaltyCash > 0) {
            //   isLoyApplied = true;
            // }

            console.log('amountTotalcalllll', amountTotal);
            this.setState(
              {
                isLoyaltyAppplied:
                  isLoyApplied & this.state.isLoyaltyAppplied ? true : false,
                subProducts: [],
                isSubProduct: false,
                grocerList,
                groceryDCproduct,
                groceryStoreProductList,
                outOfStockProduct,
                productIds,
                dc_productIds,
                isMarketPlace,
                cartItem,
                countTotal,
                amountTotal,
                grandTotal,
                isService: false,
                isLoading: false,
                isPay: true,
              },

              () => {
                this.checkAvailability(grocerList);
              },
            );
          } else if (cartItemLIst[0][1].service) {
            console.log('cartItemLIstSERVRRRRT', cartItem);
            // services
            cartItemLIst.map((srv) => {
              var priceDetail = this.getCurrrentStorePrice(
                srv[1].service.price,
              );
              var type =
                Object.keys(priceDetail)[srv[1].service.selectedSizeIndex || 0];
              var isBhkService =
                srv[1].service.type.toLowerCase() == 'bhk' ||
                srv[1].service.type.toLowerCase() == 'exact';
              countTotal += srv[1].count;
              amountTotal +=
                (isBhkService
                  ? priceDetail[type].discountedPrice
                  : priceDetail[0].discountedPrice) * srv[1].count;

              grandTotal +=
                (isBhkService
                  ? priceDetail[type].maxPrice
                  : priceDetail[0].maxPrice) * srv[1].count;
              discountTotal += priceDetail[type].discountedPrice
                ? priceDetail[type].discountedPrice * srv[1].count
                : 0;
              serviceList.push(srv[1]);
            });

            let isLoyApplied = true;
            // if (amountTotal > 100) {
            //   isLoyApplied = true;
            // }

            this.setState({
              isLoyaltyAppplied:
                isLoyApplied & this.state.isLoyaltyAppplied ? true : false,
              serviceList,
              // discountTotal,
              subProducts: [],
              isSubProduct: false,
              cartItem,
              countTotal,
              amountTotal,
              grandTotal,
              isService: true,
              isLoading: false,
              isPay: false,
            });

            this.serviceOrdeCalculation(false, this.state.firstRender);

            if (cartItem?.isCouponApplied) {
              console.log('CALLLEDDPPPPP');
              this.onApplyCoupon(
                cartItem.couponDetails.couponName,
                cartItem.couponDetails,
              );
            }
          } else if (cartItemLIst[0][1].subProduct) {
            cartItemLIst.map((prd) => {
              console.log('PRDDDDDD', prd);
              var isArray = Array.isArray(prd[1].subProduct.unitSellQuantity);
              var selectedQty = prd[1].subProduct.selectedQtyIndex || 0;
              console.log('hell#', selectedQty);
              countTotal += prd[1].count;
              // amountTotal =  (prd[1].subProduct.priceDiscounted || prd[1].subProduct.price) * prd[1].count ;
              amountTotal += !prd[1].subProduct.isFraction
                ? (prd[1].subProduct.priceDiscounted ||
                    prd[1].subProduct.price) *
                  prd[1].count *
                  prd[1].subProduct.selectedDeliveries
                : isArray
                ? priceFormat(
                    prd[1].subProduct.unitSellQuantity[selectedQty] *
                      prd[1].subProduct.priceDiscounted,
                  ) *
                  prd[1].count *
                  prd[1].subProduct.selectedDeliveries
                : priceFormat(
                    prd[1].subProduct.unitSellQuantity *
                      prd[1].subProduct.priceDiscounted,
                  ) *
                  prd[1].count *
                  prd[1].subProduct.selectedDeliveries;
              discountTotal +=
                prd[1].subProduct.priceDiscount *
                prd[1].count *
                prd[1].subProduct.selectedDeliveries;
              grandTotal +=
                prd[1].subProduct.price *
                prd[1].count *
                prd[1].subProduct.selectedDeliveries;

              subProducts.push(prd[1]);

              // }
            });

            this.setState(
              {
                subProducts,
                isSubProduct: true,
                isService: false,
                cartItem,
                countTotal,
                amountTotal,
                grandTotal,
                isLoading: false,
                isPay: false,
              },
              () => this.subProductOrderCalculation(),
            );

            console.log('subProducts => ', subProducts);

            // this.serviceOrdeCalculation(false, this.state.firstRender);
          }
        }
      } else {
        this.setState({
          serviceList: [],
          cartItem: {},
          grocerList: [],
          groceryDCproduct: [],
          groceryStoreProductList: [],
          subProducts: [],
          isSubProduct: false,
          isService: false,
          isLoading: false,
          isPay: false,
        });
      }

      this.getRecommandation();
    });
  }

  getRecommandation() {
    var storeId = this.state.user.communityId._id;

    let param = {
      storeId,
      tag: ['sale'],
    };

    Service.popularProdcutList(param).then((response) => {
      if (response.success) {
        console.log('respopppppCARTTTWW', response.data);
        this.setState({recommandItem: response.data?.data});
      }
    });

    // Service.getCartRecommendedProducts({storeId}).then((response) => {
    //   if (response.success) {
    //     var recommandItem = response.data;
    //     this.setState({recommandItem});
    //   }
    // });
  }

  checkAvailability() {
    var storeId = this.state.user.communityId._id;
    var productIds = this.state.productIds;
    var dc_productIds = this.state.dc_productIds;
    var grocerList = this.state.grocerList;
    var type = this.state.isMarketPlace ? 'marketPlace' : '';
    Service.getProductAvailability({
      storeId,
      productIds,
      dc_productIds,
      type,
    }).then((response) => {
      if (response.success) {
        var outOfStockProductList = {};
        if (response.data.out_of_stock_products.length > 0) {
          response.data.out_of_stock_products.map((prductId) => {
            outOfStockProductList[prductId] =
              this.state.cartItem.items[prductId];
          });
        }
        var outOfStockProductTotal = 0;
        var groceryDCproduct = this.state.groceryDCproduct;
        var groceryStoreProductList = this.state.groceryStoreProductList;
        var outOfStockProduct = this.state.outOfStockProduct;
        if (response.data.out_of_stock_products.length > 0) {
          var availableProduct = [];
          groceryDCproduct = [];
          groceryStoreProductList = [];
          outOfStockProduct = [];
          // sort product
          grocerList.map((list) => {
            var isOutOfStock = response.data.out_of_stock_products.find(
              (x) => x == list.product._id,
            );
            if (isOutOfStock) {
              if (
                outOfStockProduct.product &&
                outOfStockProduct.product[list.product._id]
              ) {
                outOfStockProduct.product[list.product._id] = list;
              } else {
                outOfStockProduct.push(list);
              }
            } else if (list.product.procurement || list.product.trueProduct) {
              // availableProduct.push(list);
              if (
                groceryDCproduct.product &&
                groceryDCproduct.product[list.product._id]
              ) {
                groceryDCproduct.product[list.product._id] = list;
              } else {
                groceryDCproduct.push(list);
              }
            } else {
              // availableProduct.push(list);
              if (
                groceryStoreProductList.product &&
                groceryStoreProductList.product[list.product._id]
              ) {
                groceryStoreProductList.product[list.product._id] = list;
              } else {
                groceryStoreProductList.push(list);
              }
            }
          });
          // grocerList = [...availableProduct, ...outOfStockProduct];
          // grocerList = [...availableProduct];
          // remove outof stock item from cart..
          var outOfItemList = Object.entries(outOfStockProductList);
          outOfItemList.map((prd) => {
            var isArray = Array.isArray(prd[1].product.unitSellQuantity);
            var selectedQty = prd[1].product.selectedQtyIndex || 0;
            outOfStockProductTotal += !prd[1].product.isFraction
              ? (prd[1].product.priceDiscounted || prd[1].product.price) *
                prd[1].count
              : isArray
              ? priceFormat(
                  prd[1].product.unitSellQuantity[selectedQty] *
                    prd[1].product.priceDiscounted,
                ) * prd[1].count
              : priceFormat(
                  prd[1].product.unitSellQuantity *
                    prd[1].product.priceDiscounted,
                ) * prd[1].count;
          });
        }

        this.setState(
          {
            outOfStock: response.data.out_of_stock_products,
            InStock: response.data.available_products,
            // outOfStockModal: response.data.out_of_stock_products.length > 0,
            outOfStockProductList,
            outOfStockProductTotal,
            amountTotal: this.state.amountTotal - outOfStockProductTotal,
            grocerList,
            outOfStockProduct,
            groceryDCproduct,
            groceryStoreProductList,
            isLoading: false,
            isPay: false,
          },
          () => this.orderCalculation(),
        );
      }
    });
  }

  subProductOrderCalculation() {
    this.setState({
      isPay: true,
    });

    var cartItem = this.state.cartItem; // remove item from order calculation
    var cartItemList = Object.entries(cartItem.items);
    var cart = {
      orderType: 'subscribe',
      items: cartItem.items,
      outOfStock: this.state.outOfStockProductList,
      countTotal: this.state.countTotal,
      amountTotal: this.state.amountTotal,
      amountTotalWeekly: 0,
      deliveries: 0,
      deliveryDates: [],
      deliveryCharges: 0,
      couponDiscount: 0,
      couponName: this.state.code || null,
    };
    console.log('SUBCARTCALCRTT', cart);
    Service.getSubOrderCalculation({cart}).then((response) => {
      console.log('SUBPRODUCT CAAL', response);
      if (response.success) {
        console.log('SUBPRODUCT CAAL', response);
        console.log('amountTotalSS', this.state.amountTotal);
        var apiCart = response.data;
        var deliveries = apiCart.deliveryCharges;
        var discountTotal = apiCart.couponDiscount;
        var balanctoadd = apiCart.balanctoadd;
        var walletbalance = parseInt(apiCart.walletbalance);

        console.log('balanctoadd', balanctoadd);
        this.setState({
          apiCart,
          deliveries,
          balanceToAdd: balanctoadd,
          walletbalance,
          isLoading: false,
          isPay: false,
          discountTotal,
        });
      }
    });
  }

  componentDidUpdate(prevProps, prevState) {
    // Check if the state has changed
    if (this.state.isLoyaltyAppplied !== prevState.isLoyaltyAppplied) {
      if (this.state.isLoyaltyAppplied) {
        this.setState({shoot: false});
        const timeoutId = setTimeout(() => {
          this.setState({shoot: true});
        }, 0);
        this.setState({timeoutId});
      }
    }
  }

  availLoyalty() {
    console.log('amountTotalcalllllloyyyy', this.state.amountTotal);
    if (this.state.amountTotal > 0 || this.state.isLoyaltyAppplied) {
      this.setState(
        {
          isLoyaltyAppplied: !this.state.isLoyaltyAppplied,
          isPay: true,
        },
        () => {
          if (this.state.isService) {
            this.serviceOrdeCalculation(false);
          } else {
            this.orderCalculation();
          }
        },
      );
    }
    //  else {
    //   this.toast.show('Minimum order should be above 100', 2000);
    // }
  }

  orderCalculation() {
    console.log('====================================');
    console.log('ORDERCALLLLLLL');
    console.log('====================================');

    this.setState({
      isPay: true,
    });

    // var cartItem = this.state.cartItem;
    var cartItem = this.state?.cartItem; // remove item from order calculation
    var cartItemList = Object.entries(cartItem.items);

    if (this.state.outOfStock.length > 0) {
      cartItem = {};
      var items = {};
      cartItemList.map((prd) => {
        if (!this.state.outOfStock.includes(prd[0].toString()))
          items[prd[0]] = prd[1];
      });
      cartItem['items'] = items;
    }

    var cart = {
      orderType: 'oneTime',
      items: cartItem.items,
      outOfStock: this.state.outOfStockProductList,
      countTotal: this.state.countTotal,
      amountTotal: this.state.amountTotal,
      amountTotalWeekly: 0,
      deliveries: 0,
      deliveryDates: [],
      deliveryCharges: 0,
      couponDiscount: 0,
      couponName: this.state.code || null,
      loyaltyRedeem: this.state.isLoyaltyAppplied,
    };
    if (this.state.isMarketPlace) {
      return this.marketPlaceOrderCalculation();
    }

    console.log('cartpayload', cart);

    Service.getOrderCalculation({cart})
      .then((response) => {
        console.log('getOrderCalculation', response);
        if (response.success) {
          console.log('orderCheckoutCALLL', response);
          var apiCart = response.data;
          console.log(
            'LOYALLLCASHBEFORE',
            apiCart.loyaltyCash,
            this.state.amountTotal,
          );
          console.log(
            'LOYALLLCASHAFTER',

            Math.round(this.state.amountTotal - apiCart.loyaltyCash) - 1,
          );

          var loyaltyCashCalculated = Math.round(
            this.state.amountTotal - apiCart.loyaltyCash,
          );

          var loyaltyCashs =
            loyaltyCashCalculated > 50
              ? 50
              : loyaltyCashCalculated <= 5
              ? 5
              : loyaltyCashCalculated;
          console.log('FINALCASHHHLOYY', loyaltyCashs, apiCart.loyaltyDiscount);

          // var loyaltyCash = loyaltyCashs;

          var loyaltyCash = apiCart.loyaltyCash;
          var loyaltyDiscount = apiCart.loyaltyDiscount;

          var deliveries = apiCart.deliveryCharges;
          var handlingCharges = apiCart.handlingCharges;
          var discountTotal = apiCart.couponDiscount;
          var grocerList = this.state.grocerList;
          var amountTotal = apiCart.amountTotal;
          var groceryDCproduct = [];
          var groceryStoreProductList = [];
          var outOfStockProduct = [];

          // update price changes
          // var apiCartItem = response.data.items
          //price changes end

          var currentTime = moment().format('HH');
          var today = moment().format('DD-MM-YYYY');
          var tomorrow = moment().add(1, 'days').format('DD-MM-YYYY');
          var dayAfterTomorrow = moment().add(2, 'days').format('DD-MM-YYYY');
          var day = moment().format('dddd');
          var satDate = moment().add(3, 'days').format('DD-MM-YYYY');
          var {settings} = this.state;

          var perishableShipmentDate = '';
          var nonPerishableShipmentDate = '';
          if (currentTime > settings.deliveryStoreTime) {
            nonPerishableShipmentDate = tomorrow;
          } else {
            nonPerishableShipmentDate = today;
          }
          if (settings.delayDeliveryDays.includes(day)) {
            if (currentTime > settings.deliveryDCTime) {
              perishableShipmentDate = satDate;
            } else {
              perishableShipmentDate = dayAfterTomorrow;
            }
          } else {
            if (currentTime > settings.deliveryDCTime) {
              perishableShipmentDate = dayAfterTomorrow;
            } else {
              perishableShipmentDate = tomorrow;
            }
          }
          let op = Object.keys(this.state.outOfStockProductList);
          let trueCounter = 0;
          grocerList.map((list) => {
            var isOutOfStock = op.includes(list.product._id.toString());

            if (isOutOfStock) {
              outOfStockProduct.push(list);
            } else if (list.product.procurement || list.product.trueProduct) {
              groceryDCproduct.push(list);
              if (list.product.trueProduct) {
                trueCounter++;
              }
            } else {
              groceryStoreProductList.push(list);
            }
          });

          this.setState({
            apiCart,
            grocerList,
            groceryDCproduct,
            groceryStoreProductList,
            outOfStockProduct,
            deliveryCharges: deliveries,
            deliveries,
            handlingCharges,
            discountTotal,
            currentTime,
            today,
            tomorrow,
            dayAfterTomorrow,
            day,
            satDate,
            trueCounter,
            isLoading: false,
            isPay: false,
            loyaltyCash,
            loyaltyDiscount,
          });

          if (apiCart.couponName) {
            if (apiCart.couponMessage.success) {
            } else {
              this.removeCode();

              this.toast.show(apiCart.couponMessage.message, 2000);
            }
          }
        }
      })
      .catch((e) => {
        console.log('CART ERROR', e);
      });
  }

  async marketPlaceOrderCalculation(isCheckout) {
    var cart = [];
    var finalVariable = {};
    var close = false;

    Object.values(this.state.cartItem.items).map((item, index) => {
      var abc = item.product;
      delete abc['__v'];
      delete abc['buyCount'];
      delete abc['category'];
      delete abc['createdAt'];
      delete abc['updatedAt'];
      delete abc['totalAmount'];

      delete abc['productDetail'];

      delete abc['parentCategory'];

      delete abc['updatedAt'];
      // delete abc['isMarketPlace'];

      var obj = Object.assign(abc, {
        sortEquation: 1,
        parentId: 1,
        qty: item.count,
      });
      cart.push(obj);

      if (index === 0) {
        finalVariable = {cart, vendorId: item.product.vendorId};
      }
    });
    let expectedDelMarket = this.state.expectedDelMarket;
    Service.marketPlaceOrderCalc(finalVariable)
      .then((response) => {
        console.log('marketPlace', response);

        if (response.success) {
          this.setState({
            amountTotal: response.data.amount,
            discountTotal: response.data.discount,
            deliveries: response.data.deliveryCharges,
            marketAmountTotal: response.data.amountTotal,
            expectedDelMarket: response.data.sellerExpectedDelivery,
            marketExpectedDelivery: `Delivery by ${moment(
              response.data.sellerExpectedDelivery,
            ).format('DD MMM, hh:mm a')}`,
            isPay: false,
          });

          if (
            this.state.discountOfCoupon !== 0 &&
            this.state.discountOfCouponType !== ''
          ) {
            var items = {
              amountTotal: response.data.amountTotal,
              couponDiscount: this.state.discountOfCoupon,
              discountType: this.state.discountOfCouponType,
            };
            Service.marketCouponApi(items)
              .then((couponResp) => {
                console.log('couponres', couponResp);
                // {"code": "", "data": {"amountTotal": 105, "discountAmount": 52.5, "finalAmount": 52.5}, "message": "success", "success": true}
                this.setState({
                  amountTotal: couponResp.data.amountTotal,
                  marketAmountTotal: couponResp.data.finalAmount,
                  marketCouponDiscountAmt: couponResp.data.discountAmount,
                });
              })
              .catch((e) => {
                console.log('Coupon repsonse', e);
              });
          }
        } else {
          this.setState({
            isMarketPlaceOpen: true,
            marketPlaceCloseMsg: response.message,
          });
        }
      })
      .catch((error) => {
        console.log('market calc error', error);
      });

    if (isCheckout) {
      this.marketCheckOutOrder(finalVariable);
    }
  }

  async marketCheckOutOrder(finalVariable) {
    var makeOrder = {
      cart: finalVariable.cart,
      vendorId: finalVariable.vendorId,
      shippingCommunity: this.state.user.communityId._id,
      shippingWing: this.state.user.addressWing,
      shippingFlat: this.state.user.addressFlat,
      comments: '',

      sellerExpectedDelivery: this.state.expectedDelMarket,
      amount: this.state.amountTotal,
      discount: this.state.discountTotal,
      finalAmount: this.state.marketAmountTotal,
      deliveryCharges: this.state.deliveries,
      couponCode: this.state.code,
    };
    console.log('markt##', makeOrder);
    Service.marketOrderCheckout(makeOrder)
      .then((response) => {
        var orderDetail = response.data;
        // this.makePayment(orderDetail._id);
        this.setState({isLoading: false}, () => {
          this.props.navigation.push('Payment', {
            orderDetail: orderDetail,
            user: this.state.user,
            orderSuccess: this.onOrderPlaceSuccess.bind(this),
            amountTotal: response.data.amountTotal,
            settingData: this.state.settings,
            isMarketPlace: true,
          });
        });
      })
      .catch((e) => {
        console.log('error', e);
      });
  }

  async serviceOrdeCalculation(isCheckOut, firstRender) {
    console.log('callingORDERRR', this.state.code);
    var cartItem = this.state.cartItem;
    var cart = {
      items: cartItem.items,
      amountTotal: this.state.amountTotal.toString(),
      deliveryCharges: 0,
      couponDiscount: 0,
      couponName: this.state.code || null,
    };
    var services = [];
    Object.entries(cart.items).map(([key, value], index) => {
      if (
        value.service.type.toLowerCase() === 'bhk' ||
        value.service.type.toLowerCase() === 'exact'
      ) {
        services.push({
          serviceName: `${value.service.serviceName}`,
          serviceId: `${key}`,
          cmsId: `${value.service.cmsId}`,
          serviceCategoryName: `${value.service.serviceCategoryName}`,
          serviceCategoryId: `${value.service.serviceCategoryId}`,
          locationEnum: 1000,
          maxPrice: value.service.price[value.selectSizeType].maxPrice,
          discount: value.service.price[value.selectSizeType].discount,
          discountedPrice:
            value.service.price[value.selectSizeType].discountedPrice,
          qty: value.count,
          variance: `${value.service.price[value.selectSizeType].variance}`,
        });
      } else {
        services.push({
          serviceName: `${value.service.serviceName}`,
          serviceCategoryName: `${value.service.serviceCategoryName}`,
          serviceId: `${key}`,
          cmsId: `${value.service.cmsId}`,
          serviceCategoryId: `${value.service.serviceCategoryId}`,
          locationEnum: 1000,
          maxPrice: value.service.price[0].maxPrice,
          discount: value.service.price[0].discount,
          discountedPrice: value.service.price[0].discountedPrice,
          qty: value.count,
        });
      }
    });
    console.log('services###', services);

    Service.getServiceOrderCalculation({
      services,
      loyaltyRedeem: this.state.isLoyaltyAppplied,
      couponCode: this.state.code || null,
    }).then(async (response) => {
      if (response.success) {
        console.log(
          'PAYLOAD',
          services,
          this.state.isLoyaltyAppplied,
          this.state.code,
        );
        console.log('SERVICERESPONSE', response);
        if (!isCheckOut && firstRender) {
          var shipData = response.data.shipmentData.map((v) => ({
            ...v,
            date: '',
            slotTime: '',
            isDatePicker: false,
          }));

          this.setState({shipmentData: shipData, firstRender: false});
        }

        this.setState({
          isPay: false,
          serviceItemTotal: response.data.amount,
          discountWithoutCoupon: response.data.discount,
          serviceConvFee: response.data.convFee,
          loyaltyDiscount: response.data.loyaltyDiscount,

          loyaltyCash: response.data.loyaltyCash,
          serviceAmountToPay: response.data.finalAmount,
          overAllTotalAmount: response.data.amountTotal,

          // serviceTotalDiscount:
          //   response.data.discountAmount + response.data.discount,
          // serviceAmountToPay: response.data.finalAmount,
          // serviceCouponDiscount: response.data.discountAmount,
          // overAllTotalAmount: response.data.amountTotal,
          // loyaltyCash: response.data.loyaltyCash,
        });

        if (
          this.state.discountOfCoupon !== 0 &&
          this.state.discountOfCouponType !== ''
        ) {
          var items = {
            amountTotal: response.data.amountTotal,
            serviceCouponName: this.state.code,
            loyaltyRedeem: this.state.isLoyaltyAppplied,
          };
          await Service.getCouponDiscountOfService(items).then(
            async (resCoupon) => {
              console.log('resCoupon', resCoupon);

              if (resCoupon.success) {
                this.setState({
                  serviceTotalDiscount:
                    resCoupon.data.discountAmount + response.data.discount,
                  serviceAmountToPay: resCoupon.data.finalAmount,
                  serviceCouponDiscount: resCoupon.data.discountAmount,
                  overAllTotalAmount: resCoupon.data.amountTotal,
                  loyaltyCash: resCoupon.data.loyaltyCash,
                });
              }
            },
          );
        } else {
          // this.removeCode();
          this.setState({
            serviceTotalDiscount: 0,
            serviceCouponDiscount: 0,
          });
        }
      }
      if (isCheckOut) {
        console.log('services###3', this.state.shipmentData);
        console.log('loycashhh', this.state.loyaltyDiscount);
        await Service.serviceOrderCheckout({
          services,
          shippingCommunity: this.state.user.communityId._id,
          shippingWing: this.state.user.addressWing,
          shippingFlat: this.state.user.addressFlat,
          comments: '',
          slotTime: '9am - 12pm',
          convFee: this.state.serviceConvFee,
          couponCode: this.state.code || null,
          finalAmount: this.state.serviceAmountToPay,
          amountTotal: this.state.overAllTotalAmount,
          discountAmount: this.state.serviceCouponDiscount,
          amount: this.state.serviceItemTotal,
          discount: this.state.discountWithoutCoupon,
          shipmentData: this.state.shipmentData,
          loyaltyDiscount: this.state.loyaltyDiscount,
        }).then((response) => {
          if (response.success) {
            var orderDetail = response.data.orderData;

            console.log('servicermakeppaymm', orderDetail);

            if (orderDetail.amountTotal == 0) {
              this.serviceMakePayment(orderDetail.id, orderDetail);
            } else {
              this.setState({isLoading: false}, () => {
                this.props.navigation.push('Payment', {
                  orderDetail: orderDetail,
                  user: this.state.user,
                  orderSuccess: this.onOrderPlaceSuccess.bind(this),
                  amountTotal: orderDetail.amountTotal,
                  settingData: this.state.settings,
                });
              });
            }
          } else {
            this.setState({isLoading: false}, () => {
              this.toast.show(response.message, 2000);
              // Alert.alert('error');
            });
          }
        });
      }
    });
  }

  onCheckOut() {
    if (this.state.apiCart) {
      var cart = this.state.apiCart;
      console.log('cart##3', cart);
      //check service order and product order
      var cartItemList = Object.entries(this.state.cartItem.items);
      if (cartItemList[0][1].product) {
        delete cart.amountTotal;
        console.log('cartsejao2', cart);
        Service.orderCheckout({cart})
          .then((response) => {
            console.log('responseresponseorderCheckout', response);
            if (response.success) {
              console.log('cartsejao', response);
              var orderDetail = response.data;

              if (orderDetail.amountTotal == 0) {
                this.makePayment(orderDetail._id, orderDetail);
              } else {
                this.setState({isLoading: false}, () => {
                  this.props.navigation.push('Payment', {
                    orderDetail: orderDetail,
                    user: this.state.user,
                    amountTotal: orderDetail.amountTotal,
                    orderSuccess: this.onOrderPlaceSuccess.bind(this),
                    settingData: this.state.settings,
                  });
                });
              }
            } else {
              this.setState({isLoading: false});
            }
          })
          .catch((err) => console.log('ERRRR', err));
      } else if (cartItemList[0][1].service) {
        // service
        var cartItem = this.state.cartItem;
        var cartItemList = Object.entries(cartItem.items);
        var isDateTimeSelected = false;
        this.state.shipmentData.map((it) => {
          if (!it.date || !it.slotTime) {
            isDateTimeSelected = true;
            return;
          }
        });

        if (!isDateTimeSelected) {
          this.serviceOrdeCalculation(true);
        } else {
          this.setState({isLoading: false}, () => {
            this.toast.show('Please select date and time', 2000);
          });
        }
      } else if (cartItemList[0][1].subProduct) {
        // sub products
        this.subProductOrderCalculation();
      }
    }
  }

  //DIRECT COD CHECKOUT
  makePayment(orderId, orderDetail) {
    var orderId = orderId;
    var paymentType = PaymentType.cod;
    var onlinePaymentId = '';
    Service.makePayment({orderId, paymentType, onlinePaymentId}).then(
      (response) => {
        console.log('makepaymentsss', response);
        if (response.success) {
          this.toast.show(response.message, 2000);
          clearCart();
          this.getCartItems();
          console.log('LOGGG', this.state.apiCart);
          this.props.navigation.push('OrderSuccess', {
            orderHistory: orderDetail,
          });
        } else {
          this.toast.show(response.message, 2000);
        }
      },
    );
  }

  //DIRECT COD CHECKOUT
  serviceMakePayment(refServiceOrderId, orderDetail) {
    var paymentType = PaymentType.cod;
    var onlinePaymentId = '';

    console.log(
      'serviceMakePayment',
      refServiceOrderId,
      paymentType,
      onlinePaymentId,
    );

    Service.serviceMakePayment({
      refServiceOrderId,
      paymentType,
      onlinePaymentId,
    }).then((response) => {
      console.log('serviceMakePaymentRESSS', response);

      if (response.success) {
        Service.serviceOtherAction(response.data).then((response) => {
          console.log('serviceOtherActionRESSS', response);
        });

        this.toast.show(response.message, 2000);
        clearCart();
        this.getCartItems();
        this.props.navigation.push('OrderSuccess', {
          orderHistory: orderDetail,
        });
      } else {
        // this.toast.show(response.message, 2000);
        this.setState({isLoading: false});
        this.props.navigation.replace('PaymentFail');
      }
    });
  }

  onApplyCoupon(couponName, couponItem) {
    console.log('onApplyCoupon', couponName, couponItem);
    this.setState(
      {
        code: couponName,
        couponItem: couponItem.couponName ? couponItem : {},
        discountOfCoupon: couponItem.discount,
        discountOfCouponType: couponItem.discountType,
      },
      () => {
        if (this.state.serviceList.length > 0) {
          this.serviceOrdeCalculation(false, this.state.firstRender);
        } else if (this.state.isSubProduct) {
          this.subProductOrderCalculation();
        } else {
          this.orderCalculation();
        }
      },
    );
  }

  goCouponCode({place}) {
    console.log('placeeee_coupooo', place);
    var cartItem = {};
    if (this.state.serviceList.length > 0) {
      cartItem = {
        items: this.state.cartItem.items,
        amountTotal: this.state.amountTotal.toString(),
        deliveryCharges: 0,
        couponDiscount: 0,
        couponName: this.state.code || null,
      };
    } else if (this.state.isSubProduct) {
      cartItem = {
        orderType: 'subscribe',
        items: this.state.cartItem.items,
        outOfStock: this.state.outOfStockProductList,
        countTotal: this.state.countTotal,
        amountTotal: this.state.amountTotal,
        amountTotalWeekly: 0,
        deliveries: 0,
        deliveryDates: [],
        deliveryCharges: 0,
        couponDiscount: 0,
        couponName: this.state.code || null,
      };
    } else {
      cartItem = {
        orderType: 'oneTime',
        items: this.state.cartItem.items,
        outOfStock: this.state.outOfStockProductList,
        countTotal: this.state.countTotal,
        amountTotal: this.state.amountTotal,
        amountTotalWeekly: 0,
        deliveries: 0,
        deliveryDates: [],
        deliveryCharges: 0,
        couponDiscount: 0,
        couponName: this.state.code || null,
      };
    }
    this.props.navigation.push('CouponCode', {
      cartValue: this.state.amountTotal - this.state.loyaltyDiscount,
      onApplyCoupon: this.onApplyCoupon,
      cartItem,
      place,
    });
  }

  checkOutSubProduct() {
    this.setState({isPay: true});
    var user = this.state.user;
    if (user && user.addressFlat && user.addressWing && user.communityId.name) {
      var cartItem = this.state.cartItem; // remove item from order calculation
      var cartItemList = Object.entries(cartItem.items);
      var cart = {
        orderType: 'subscribe',
        items: cartItem.items,
        outOfStock: this.state.outOfStockProductList,
        countTotal: this.state.countTotal,
        amountTotal: this.state.amountTotal,
        amountTotalWeekly: 0,
        deliveries: 0,
        deliveryDates: [],
        deliveryCharges: 0,
        couponDiscount: 0,
        couponName: this.state.code || null,
      };

      console.log('CARTTTTTPREPAREE', cart);
      if (this.state.balanceToAdd > 0) {
        this.props.navigation.push('Wallet', {
          walletBalance: this.state.walletbalance,
          rechargeAmount: this.state.balanceToAdd,
          redirectToCart: true,
          orderDetail: cart,
        });
      } else {
        // if (!isNaN(this.state.walletbalance)) {

        console.log('CHECKOUTSUBBB', cart);
        Service.subProductCheckout({cart}).then((response) => {
          console.log('SUBPRODUCT CAAL', response);
          if (response.success) {
            this.props.navigation.push('SubribeOrderSuccess');
            this.okButtonClick();
          } else {
            alert(response.message);
            this.setState({isPay: false});
          }
        });
        // } else {
        //   this.setState({
        //     isPay: true,
        //   });
        // }
      }
    } else {
      this.toast.show('Please complete profile', 2000);
    }
  }

  goPayment() {
    var user = this.state.user;
    if (user && user.addressFlat && user.addressWing && user.communityId.name) {
      if (this.state.isMarketPlace) {
        this.state.shopClosed
          ? {}
          : this.setState({isLoading: true}, () => {
              this.marketPlaceOrderCalculation(true);
            });
      } else {
        this.setState({isLoading: true}, () => {
          this.onCheckOut();
        });
      }
    } else {
      this.toast.show('Please complete profile', 2000);
    }
  }

  removeCode() {
    this.setState(
      {
        code: '',
        discountOfCoupon: '',
        discountOfCouponType: '',
        marketCouponDiscountAmt: 0,
        serviceCouponDiscount: 0,
      },
      () => {
        if (this.state.serviceList.length > 0) {
          this.serviceOrdeCalculation(false, this.state.firstRender);
        } else if (this.state.isSubProduct) {
          this.subProductOrderCalculation();
        } else {
          this.orderCalculation();
        }
      },
    );
  }

  cartChange() {
    DeviceEventEmitter.emit(CART_CHANGE);
  }

  showDatePicker(item, index) {
    //new
    var shipmentData = this.state.shipmentData;
    item.isDatePicker = item.isDatePicker ? !item.isDatePicker : true;
    shipmentData[index] = item;
    this.setState({shipmentData});
  }

  onSelectTime(id) {
    this.setState({activeTime: id});
  }

  openTimePickerSheet(item) {
    console.log('time##', item.date);
    var index = this.state.TIME.findIndex((x) => x == item.time);
    var activeTime = index > -1 ? index : -1;

    Service.getTimeSlots(item.date).then((res) => {
      console.log('restime#', res);
      if (res.success) {
        console.log('TIMEEEMMM', res.data);
        this.setState({
          TIME: res.data,
          openTimePicker: true,
          activeTime,
        });
      } else {
        this.toast.show(res.message, 2000);
        this.setState({
          openTimePicker: false,
          activeTime,
        });
      }
    });
  }

  onTimeDone() {
    // var cartItem = this.state.cartItem;
    // var serviceList = this.state.serviceList;
    // var selectedItem = this.state.selectedItem;
    // var item = cartItem.items[selectedItem.service._id];
    // selectedItem.service.time = this.state.TIME[this.state.activeTime];
    // item.service.time = this.state.TIME[this.state.activeTime];
    // var index = serviceList.map((srv) => srv.service._id == selectedItem._id);
    // serviceList[index] = selectedItem;
    // this.setState({
    //   openTimePicker: false,
    //   serviceList,
    //   selectedItem: {},
    //   cartItem,
    // });
    // delete cartItem.items[selectedItem.service._id].isDatePicker;
    // setCart(cartItem);
    this.state.shipmentData[this.state.selectedTimeIndex].slotTime =
      this.state.TIME[this.state.activeTime];
    this.setState({
      openTimePicker: false,
      // serviceList,
      // selectedItem: {},
      // cartItem,
    });
    delete this.state.shipmentData[this.state.selectedTimeIndex].isDatePicker;
  }

  onDateDone() {
    // new
    if (this.state.changeDate != '') {
      this.state.shipmentData[this.state.selectedItemTimeDateIndex].date =
        this.state.changeDate;
      this.state.shipmentData[this.state.selectedItemTimeDateIndex].slotTime =
        null;
    } else {
      this.state.shipmentData[this.state.selectedItemTimeDateIndex].date =
        this.state.changeDate = moment().format(YYYY_MM_DD);
      // item.service.date = moment().format(`YYYY-DD-MMMM`);
      this.state.shipmentData[this.state.selectedItemTimeDateIndex].slotTime =
        null;
    }
    this.setState({openDatePicker: false}, () => {
      // this.cartChange();
    });
  }

  onDateChange(date) {
    this.setState({
      changeDate: moment(date).format(YYYY_MM_DD),
      orignalDate: moment(date).format(YYYY_MM_DD),
    });
  }
  addSubItem(item, index, isAdd) {
    if (item.product) {
      var quantityAvailable = parseFloat(item.product.quantity);
      var selectQty = item?.selectedQtyIndex || 0;
      var unitSell =
        item.product?.unitSellQuantity[selectQty] ||
        item.product?.unitSellQuantity;
      if (!item.product.isFraction) {
        if (isAdd && item.purchasedQuantity + 1 > quantityAvailable) {
          this.setState({quantityCheckModal: true});
          return;
        }
      } else {
        if (
          isAdd &&
          item.purchasedQuantity + parseFloat(parseFloat(unitSell).toFixed(2)) >
            quantityAvailable
        ) {
          this.setState({quantityCheckModal: true});
          return;
        }
      }
    }

    if (
      item.product &&
      this.state.outOfStock.includes(item.product._id.toString()) &&
      isAdd
    ) {
      this.setState({outOfStockModal: true});
      return;
    }

    var cartItem = this.state.cartItem;
    var grocerList = Object.assign([], this.state.grocerList);
    var groceryDCproduct = this.state.groceryDCproduct;
    var groceryStoreProductList = this.state.groceryStoreProductList;
    var outOfStockProduct = this.state.outOfStockProduct;
    var serviceList = this.state.serviceList;
    var countTotal = this.state.countTotal;
    var amountTotal = this.state.amountTotal;
    var discountTotal = this.state.discountTotal;
    var grandTotal = this.state.grandTotal;
    var tempIndex = index;

    if (isAdd) {
      var count = item.count + 1;

      countTotal += 1;

      if (item.product) {
        index = this.state.grocerList.findIndex(
          (x) => x.product._id == item.product._id,
        );

        var isArray = Array.isArray(item.product?.unitSellQuantity);
        var selectedQty = item.selectedQtyIndex || 0;
        grocerList[index].count = count;
        grocerList[index].product.totalAmount = !item.product.isFraction
          ? (item.product.priceDiscounted || item.product.price) * count
          : (isArray
              ? priceFormat(
                  item.product?.unitSellQuantity[selectedQty] *
                    item.product?.priceDiscounted,
                )
              : priceFormat(
                  item.product?.unitSellQuantity * item.product.priceDiscounted,
                )) * count;
        // cartItem.items[item.product._id] = grocerList[index];
        // amountTotal += (item.product.priceDiscounted || item.product.price); //
        amountTotal += !item.product.isFraction
          ? item.product.priceDiscounted || item.product.price
          : isArray
          ? priceFormat(
              item.product.unitSellQuantity[selectedQty] *
                item.product.priceDiscounted,
            )
          : priceFormat(
              item.product.unitSellQuantity * item.product.priceDiscounted,
            );

        // discountTotal += item.product.priceDiscount;
        grandTotal += item.product.price;
        var checkGKG = item.product.unit
          .replace(/\d+/g, '')
          .trim()
          .toLocaleLowerCase();
        var isGKG = checkGKG == 'g' || checkGKG == 'kg';
        grocerList[index].purchasedQuantity = isGKG
          ? item.product.isFraction
            ? convertKg(item.product.unit) * count
            : (isArray
                ? item.product.unitSellQuantity[item.selectedQtyIndex || 0]
                : item.product.unitSellQuantity) * count
          : count;

        // if(item.product.procurement){
        //     groceryDCproduct[tempIndex] = grocerList[index];
        // }else{
        //     groceryStoreProductList[tempIndex] = grocerList[index];
        // }
      } else if (item.service) {
        var price = this.getCurrrentStorePrice(item.service.price);
        var type = Object.keys(price)[item.service.selectedSizeIndex || 0];
        var isBhkService =
          item.service.type.toLowerCase() == 'bhk' ||
          item.service.type.toLowerCase() == 'exact';
        serviceList[index].count = count;
        amountTotal += price[type].discountedPrice || price[type];
        serviceList[index].service.totalAmount =
          (isBhkService
            ? price[type].discountedPrice
            : price[0].discountedPrice) * count;
        grandTotal += price[type].maxPrice || price[type];
        cartItem.items[item.service._id] = serviceList[index];
      }
    } else {
      var count = item.count - 1;
      countTotal -= 1;
      if (item.product) {
        index = this.state.grocerList.findIndex(
          (x) => x.product._id == item.product._id,
        );
        var isArray = Array.isArray(item.product.unitSellQuantity);
        var selectedQty = item.selectedQtyIndex || 0;
        // amountTotal -= (item.product.priceDiscounted || item.product.price);
        amountTotal -= !item.product.isFraction
          ? item.product.priceDiscounted || item.product.price
          : isArray
          ? priceFormat(
              item.product?.unitSellQuantity[selectedQty] *
                item.product.priceDiscounted,
            )
          : priceFormat(
              item.product.unitSellQuantity * item.product.priceDiscounted,
            );
        grandTotal -= item.product.price;
        var checkGKG = item.product.unit
          .replace(/\d+/g, '')
          .trim()
          .toLocaleLowerCase();
        var isGKG = checkGKG == 'g' || checkGKG == 'kg';
        grocerList[index].purchasedQuantity = isGKG
          ? !item.product.isFraction
            ? convertKg(item.product.unit) * count
            : (isArray
                ? item.product?.unitSellQuantity[item.selectedQtyIndex || 0]
                : item.product.unitSellQuantity) * count
          : count;
        if (count > 0) {
          grocerList[index].count = count;
          grocerList[index].product.totalAmount = !item.product.isFraction
            ? (item.product.priceDiscounted || item.product.priceDiscounted) *
              count
            : (isArray
                ? item.product?.unitSellQuantity[item.selectedQtyIndex || 0]
                : item.product?.unitSellQuantity) * count;
          cartItem.items[item.product._id] = grocerList[index];
          if (this.state.outOfStock.includes(item.product._id.toString())) {
            outOfStockProduct[tempIndex] = grocerList[index];
          } else if (item.product.procurement) {
            groceryDCproduct[tempIndex] = grocerList[index];
          } else {
            groceryStoreProductList[tempIndex] = grocerList[index];
          }
        } else {
          if (this.state.outOfStock.includes(item.product._id.toString())) {
            outOfStockProduct.splice(tempIndex, 1);
          } else if (item.product.procurement) {
            groceryDCproduct.splice(tempIndex, 1);
          } else {
            groceryStoreProductList.splice(tempIndex, 1);
          }
          grocerList.splice(index, 1);
          delete cartItem.items[item.product._id];
        }
      } else if (item.service) {
        var price = this.getCurrrentStorePrice(item.service.price);
        var type = Object.keys(price)[item.service.selectedSizeIndex || 0];
        amountTotal -= price[type].discountedPrice || price[type];
        var isBhkService =
          item.service.type.toLowerCase() == 'bhk' ||
          item.service.type.toLowerCase() == 'exact';
        // discountTotal = price[type].priceDiscount * (count);
        grandTotal -= price[type].maxPrice || price[type];
        if (count > 0) {
          serviceList[index].count = count;
          serviceList[index].service.totalAmount =
            (isBhkService
              ? price[type].discountedPrice
              : price[0].discountedPrice) * count;
          cartItem.items[item.service._id] = serviceList[index];
        } else {
          serviceList.splice(index, 1);
          delete cartItem.items[item.service._id];
        }
      }
    }

    this.setState(
      {
        grocerList,
        serviceList,
        countTotal,
        amountTotal,
        grandTotal,
        groceryDCproduct,
        groceryStoreProductList,
        outOfStockProduct,
      },
      () => {
        setCart(cartItem);
        this.cartChange();
        // this.forceUpdate();
      },
    );
  }

  onOrderPlaceSuccess() {
    this.setState({
      grocerList: [],
      cartItem: {},
      outOfStockProductList: {},
      outOfStock: [],
      InStock: [],
      apiCart: {},
    });
  }

  closeModal(name) {
    this.setState({[name]: false});
  }

  closeSheet() {
    this.setState({selectedItem: {}});
    this.actionSheetRef.current.hide();
  }

  priceSelct(index) {
    var grocerList = this.state.grocerList;

    if (grocerList.length > 0) {
      var itemIndex = grocerList.findIndex(
        (prd) => prd.product._id == this.state.selectedItem.product._id,
      );
      grocerList[itemIndex].selectedQtyIndex = index;

      this.setState({grocerList}, () => {
        this.orderCalculation();
      });
      let purchasedQty = this.state.options[index].type.split(' ');
      if (purchasedQty[1] === 'G') {
        purchasedQty[0] = parseFloat(purchasedQty[0]) / 1000;
      }
      var cartItem = this.state.cartItem;
      cartItem.items[this.state.selectedItem.product._id].selectedQtyIndex =
        index;
      cartItem.items[
        this.state.selectedItem.product._id
      ].product.selectedQtyIndex = index;

      cartItem.items[this.state.selectedItem.product._id].purchasedQuantity =
        purchasedQty[0].toString();

      setCart(cartItem);
      this.setState({cartItem}, () => {
        this.cartChange();
        this.orderCalculation();
      });
      this.closeSheet();
    } else {
      var serviceList = this.state.serviceList;
      var itemIndex = serviceList.findIndex(
        (s) => s.service._id == this.state.selectedItem._id,
      );
      serviceList[itemIndex].selectedSizeIndex = index;
      this.changeType(serviceList[itemIndex], index);
      this.setState(
        {
          serviceList,
        },
        () => {
          this.closeSheet();
        },
      );
    }
  }

  round(value, decimals) {
    return Number(Math.round(value + 'e' + decimals) + 'e-' + decimals);
  }

  onDropDownPress(item, index) {
    var serviceList = this.state.serviceList;
    item.service.selectedSizeIndex = item.selectSizeType || 0;
    serviceList[index] = item;
    var options = [];
    var type = this.getCurrrentStorePrice(item.service.price);
    type.map((t, index) => {
      options.push({
        type: t.variance,
        price: t.maxPrice,
        priceDiscounted: t.discountedPrice,
      });
    });
    this.setState({options, selectedItem: item.service, serviceList}, () => {
      this.actionSheetRef.current.setModalVisible();
    });
  }

  onGroceryDropDownPress(item, index) {
    var options = [];
    if (Array.isArray(item.product.unitSellQuantity)) {
      item.product.unitSellQuantity.map((qty) => {
        options.push({
          type: convertGKG(qty),
          price: item.product.price * qty,
          priceDiscounted:
            item.product.priceDiscount > 0
              ? item.product.priceDiscounted * qty
              : 0,
        });
      });
    } else {
      var qty = item.unitSellQuantity;
      options.push({
        type: convertGKG(qty),
        price: item.product.price * qty,
        priceDiscounted:
          item.product.priceDiscount > 0
            ? item.product.priceDiscounted * qty
            : 0,
      });
    }

    this.setState({options, selectedItem: item}, () => {
      this.actionSheetRef.current.setModalVisible();
    });
  }

  changeType(_item, selectedSlotIndex) {
    var cartItem = this.state.cartItem;
    var item = cartItem.items[_item.service._id];
    var priceDetail = this.getCurrrentStorePrice(item.service.price);
    var type = Object.keys(priceDetail)[selectedSlotIndex];
    var amountTotal = this.state.amountTotal;
    amountTotal -=
      (priceDetail[type].discountedPrice || priceDetail[type]) * item.count;
    amountTotal +=
      (priceDetail[type].discountedPrice || priceDetail[type]) * item.count;

    item.service.selectedSizeIndex = selectedSlotIndex;
    item.selectSizeType = type;
    item.service.totalAmount =
      (priceDetail[type].discountedPrice || priceDetail[type]) * item.count;
    setCart(cartItem);
    this.setState({cartItem, amountTotal}, () => {
      this.cartChange();
    });
  }

  clearCartPress() {
    this.setState({alertVisible: true});
  }

  cancelButtonClick() {
    this.setState({alertVisible: false, isMarketPlaceOpen: false});
  }

  okButtonClick() {
    console.log('clearrrrrcarrtttt');
    clearCart();
    this.setState({alertVisible: false, isMarketPlaceOpen: false}, () => {
      this.cartChange();
    });
  }
  okButtonRefreshClick() {
    this.setState({alertReferesh: false}, () => {
      this.cartChange();
    });
  }

  afterSave() {
    this.getUserData();
  }

  getToPayAmount() {
    return this.state.isService
      ? Math.round(this.state.serviceAmountToPay)
      : this.state.isMarketPlace
      ? Math.round(this.state.marketAmountTotal)
      : Math.round(
          this.state.amountTotal +
            this.state.deliveries +
            this.state.handlingCharges -
            this.state.discountTotal -
            Math.round(this.state.loyaltyDiscount),
        );
  }

  navigteToCreateSub(item) {
    console.log('pASSINGPRD', item);
    this.props.navigation.navigate('CreateSubscription', {
      productDetails: item,
    });
  }

  onEditPress() {
    this.props.navigation.push('EditUser', {
      user: this.state.user,
      afterSave: this.afterSave.bind(this),
      fromCart: true,
    });
  }
  deleteItem(item, index) {
    var cartItem = this.state.cartItem;
    var shipmentData = this.state.shipmentData;
    var cmsIds = shipmentData.map((i) =>
      i.cmsId.filter((it) => it === item.service.cmsId),
    );
    var shipmentIndex = cmsIds.findIndex((i) => i.length !== 0);
    var serviceIndex = shipmentData[shipmentIndex].services.findIndex(
      (i) => i.serviceId === item.service._id,
    );
    shipmentData[shipmentIndex].services.splice(serviceIndex, 1);
    if (shipmentData[shipmentIndex].services.length === 0) {
      shipmentData.splice(shipmentIndex, 1);
    }
    var serviceList = this.state.serviceList;

    serviceList.splice(index, 1);
    console.log('selected service 4', serviceList);
    delete cartItem.items[item.service._id];

    this.setState(
      {
        shipmentData,
        serviceList,
        cartItem,
      },
      () => {
        setCart(cartItem);
        this.cartChange();
      },
    );
  }
  renderServiceItem({item, index}) {
    let indexes = this.state.serviceList.findIndex(
      (i) => i.service._id === item.serviceId,
    );
    let items = this.state.serviceList.filter(
      (it) => it.service._id === item.serviceId,
    )[0];

    if (items !== undefined) {
      var price = this.getCurrrentStorePrice(items.service?.price);
      var type =
        Object.keys(price)[
          items.service?.type.toLowerCase() == 'bhk' ||
          items.service?.type.toLowerCase() == 'exact'
            ? items.selectSizeType || 0
            : items.service?.selectedSizeIndex || 0
        ]; //cartItem ? cartItem.service.selectedSizeIndex || 0 :
      var isBhkService =
        items.service?.type.toLowerCase() == 'bhk' ||
        items.service?.type.toLowerCase() == 'exact';

      return (
        <>
          <View
            style={[
              styles.serviceItemContainer,
              // {marginTop: indexes == 0 ? 0 : 12},
            ]}>
            <TouchableOpacity onPress={() => this.deleteItem(items, indexes)}>
              <AppIcon
                iconType={IconType.materialIcons}
                name="close"
                style={{flex: 1, alignSelf: 'flex-end'}}
                size={20}
                color={PRIMARY_COLOR}
              />
            </TouchableOpacity>
            <View style={[styles.prdContainer]}>
              <View style={styles.imageCard}>
                <Image
                  style={styles.prdImage}
                  source={{uri: `${items.service?.image}`}}
                />
              </View>

              <View>
                <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.subItem}>
                  {items.service?.serviceCategoryName}
                </AppText>
                <View
                  fontType={SF_PRO_DISPLAY}
                  style={[styles.subItem2]}
                  numberOfLines={2}>
                  <AppText
                    fontType={SF_PRO_DISPLAY}
                    style={[
                      styles.subItem,
                      {
                        width:
                          items.service?.serviceName.length >= 30
                            ? '85%'
                            : '100%',
                      },
                    ]}
                    numberOfLines={2}>
                    {/* {items.service.serviceCategoryName}{"\n"} */}
                    {items.service?.serviceName}
                  </AppText>
                </View>
                {isBhkService ? (
                  <View style={styles.subItemBottomContainer}>
                    <TouchableOpacity
                      activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
                      style={styles.dropdowContainer}
                      onPress={() => {
                        this.onDropDownPress(items, indexes);
                      }}>
                      <AppText
                        fontType={SF_PRO_DISPLAY_MEDIUM}
                        style={styles.drdTitle}>
                        {items.service.price[type].variance.toLowerCase()}{' '}
                      </AppText>
                      <AppIcon
                        iconType={IconType.materialIcons}
                        name="keyboard-arrow-down"
                        color={PRIMARY_COLOR}
                        size={16}
                      />
                    </TouchableOpacity>
                  </View>
                ) : null}
              </View>
            </View>
            <View style={styles.priceContainer}>
              <AppText fontType={SF_PRO_DISPLAY_SEMIBOLD} style={styles.price}>
                ₹{' '}
                {isBhkService
                  ? price[type].discountedPrice
                  : price[0].discountedPrice}
              </AppText>
              {price[type].discountedPrice ? (
                <AppText
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={styles.offerPrice}>
                  ₹ {price[type].maxPrice ? price[type].maxPrice : price[type]}
                </AppText>
              ) : price[0].discountedPrice > 0 ? (
                <AppText
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={styles.offerPrice}>
                  ₹ {price[0].maxPrice}
                </AppText>
              ) : null}
              {
                <View>
                  <AppText
                    fontType={SF_PRO_DISPLAY_MEDIUM}
                    style={styles.offerText}>
                    {isBhkService
                      ? `${calculateDicount(
                          price[type].maxPrice,
                          price[type].discountedPrice,
                        )}% OFF`
                      : `${calculateDicount(
                          price[0].maxPrice,
                          price[0].discountedPrice,
                        )}% OFF`}
                  </AppText>
                </View>
              }
              {console.log('items', items)}
              {isBhkService ? null : (
                // <AppButton text="Book now" style={styles.bookButton} textStyle={styles.book} onPress={()=> {this.addToCart(item)}}/> :
                <View style={styles.addButtonContainer}>
                  <AppButton
                    style={[styles.leftButton]}
                    textStyle={styles.btnAddSub}
                    text="-"
                    disable={items.count <= 1}
                    onPress={() => this.addSubItem(items, indexes, false)}
                  />
                  <AppText
                    fontType={SF_PRO_DISPLAY_BOLD}
                    style={[styles.btnText, styles.qty]}>
                    {items.count}
                  </AppText>
                  <AppButton
                    style={[styles.rightButton]}
                    textStyle={styles.btnAddSub}
                    text="+"
                    onPress={() => this.addSubItem(items, indexes, true)}
                  />
                </View>
              )}
            </View>
            {items.service.serviceDescription.length > 0 ? (
              <View style={styles.divider} />
            ) : null}

            {items.service.checkoutRemarks.length > 0 ? (
              <>
                {/* <AppText
                style={styles.descriptionHeadingName}
                fontType={SF_PRO_DISPLAY_BOLD}>
                Checkout remarks
              </AppText> */}
                <AppText fontType={SF_PRO_DISPLAY} style={[styles.detailText]}>
                  •{' '}
                  {Platform.OS === 'ios'
                    ? items.service.checkoutRemarks.replace(/[\n]/g, `\r\n• `)
                    : items.service.checkoutRemarks.replace(
                        /[\n]/g,
                        `\r\n\n• `,
                      )}
                </AppText>
              </>
            ) : null}
            {/* <AppText fontType={SF_PRO_DISPLAY} style={ styles.detailText }>• Complete inspection and servicing for all major/minor repairs</AppText>
            <AppText fontType={SF_PRO_DISPLAY} style={styles.detailText}>• Plumber | Electrician | Carpenter</AppText> */}
            <View style={[styles.divider2]} />
          </View>
        </>
      );
    }
  }
  renderServiceSlot({item, index}) {
    console.log('shipment Data', item);
    return (
      <>
        {/* {index === 0 ? <View style={styles.divider} /> : null} */}
        <View style={styles.shippmentContainer}>
          <AppText fontType={SF_PRO_DISPLAY_BOLD}>Shipment {index + 1}</AppText>
          {/* <AppText fontType={SF_PRO_DISPLAY} style={[styles.subItem]}>
            Services:
          </AppText> */}

          <FlatList
            data={item.services}
            renderItem={this.renderServiceItem}
            keyExtractor={(item) => item.serviceId.toString()}
          />
        </View>

        <TouchableOpacity
          activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
          style={styles.dateContainer}
          onPress={() => this.showDatePicker(item, index)}>
          <AppIcon
            iconType={IconType.materialIcons}
            name="event"
            size={20}
            color={PRIMARY_COLOR}
          />
          <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.selectDate}>
            {!item.isDatePicker && item.date && item.time
              ? `${moment(item.date, YYYY_MM_DD).format(DD_MMM_YYYY)},  ${
                  item.time.split('-')[0]
                }`
              : 'Select date and time'}
          </AppText>
        </TouchableOpacity>
        <Collapsible
          collapsed={
            false
            //  !item.isDatePicker
          }>
          <View style={[styles.dateTimeContainer]}>
            <TouchableOpacity
              style={styles.dateTimeView}
              onPress={() => {
                this.setState({
                  openDatePicker: true,
                  selectedItemTimeDate: item,
                  selectedItemTimeDateIndex: index,
                });
              }}>
              <AppText
                fontType={SF_PRO_DISPLAY_SEMIBOLD}
                style={[
                  styles.selectDateTimeText,
                  {color: item.date ? '#DB6032' : '#828282'},
                ]}>
                {item.date
                  ? moment(item.date, YYYY_MM_DD).format(DD_MMM_YYYY)
                  : '+ Select Date'}
              </AppText>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.dateTimeView}
              onPress={() => {
                this.openTimePickerSheet(item);
                this.setState({
                  selectedTimeIndex: index,
                });
              }}>
              <AppText
                fontType={SF_PRO_DISPLAY_SEMIBOLD}
                style={[
                  styles.selectDateTimeText,
                  {color: item.slotTime ? '#DB6032' : '#828282'},
                ]}>
                {item.slotTime || '+ Select Time'}
              </AppText>
            </TouchableOpacity>
          </View>
        </Collapsible>
        <View style={styles.divider} />
      </>
    );
  }
  deleteRetailItem(item, index) {
    console.log('callllleeed>>>>>>');
    var cartItem = this.state.cartItem;
    var grocerList = this.state.grocerList;
    var groceryStoreProductList = this.state.groceryStoreProductList;
    var groceryDCproduct = this.state.groceryDCproduct;

    groceryStoreProductList = groceryStoreProductList.filter(
      (it) => it.product._id !== item?.product._id,
    );
    groceryDCproduct = groceryDCproduct.filter(
      (it) => it.product._id !== item?.product._id,
    );
    grocerList = grocerList.filter(
      (it) => it.product._id !== item?.product._id,
    );

    delete cartItem.items[item?.product._id];

    this.setState(
      {
        cartItem,
        grocerList,
        groceryStoreProductList,
        groceryDCproduct,
      },
      () => {
        setCart(cartItem);
        this.cartChange();
      },
    );
  }

  deleteSubscribeProduct(item) {
    var cartItem = this.state.cartItem;
    var subProducts = this.state.subProducts;
    console.log('subProductsSS', subProducts);

    subProducts = subProducts.filter((it) => it.subProduct._id !== item?._id);

    delete cartItem.items[item?._id];

    this.setState(
      {
        cartItem,
        subProducts,
      },
      () => {
        this.removeCode();
        setCart(cartItem);
        this.cartChange();
      },
    );
  }

  groceryItem({item, index}) {
    if (item.count > 0) {
      var isArray = Array.isArray(item.product.unitSellQuantity);
      return (
        <View>
          <TouchableOpacity onPress={() => this.deleteRetailItem(item, index)}>
            <AppIcon
              iconType={IconType.materialIcons}
              name="close"
              style={{flex: 1, alignSelf: 'flex-end'}}
              size={20}
              color={PRIMARY_COLOR}
            />
          </TouchableOpacity>
          <View style={styles.prdContainer}>
            <View style={styles.groceryImageView}>
              <Image
                style={styles.groceryImage}
                source={{uri: item.product.image}}
              />
            </View>
            <View style={{flex: 1}}>
              <AppText fontType={SF_PRO_DISPLAY} style={styles.groceryName}>
                {item.product.brand} - {item.product.name}
              </AppText>
              {item.product.isFraction &&
              isArray &&
              item.product.unitSellQuantity.length > 1 ? (
                <View style={styles.subItemBottomContainer}>
                  <TouchableOpacity
                    activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
                    style={styles.dropdowContainer}
                    onPress={() => {
                      this.onGroceryDropDownPress(item, index);
                    }}>
                    <AppText
                      fontType={SF_PRO_DISPLAY_MEDIUM}
                      style={styles.drdTitle}>
                      {isArray
                        ? convertGKG(
                            item.product.unitSellQuantity[
                              item.selectedQtyIndex || 0
                            ],
                          )
                        : convertGKG(item.product.unitSellQuantity)}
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
                <AppText
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={[styles.unitText, styles.unit]}>
                  {item.product.unit}
                </AppText>
              )}
              <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.outOfStock}>
                {this.state.outOfStock.includes(item.product._id.toString())
                  ? 'Out of Stock'
                  : null}
              </AppText>
            </View>
          </View>
          <View style={styles.priceContainer}>
            {item.product.isFraction ? (
              <AppText fontType={SF_PRO_DISPLAY_SEMIBOLD} style={styles.price}>
                ₹{' '}
                {isArray
                  ? priceFormat(
                      item.product.unitSellQuantity[
                        item.selectedQtyIndex || 0
                      ] * item.product.priceDiscounted,
                    )
                  : priceFormat(
                      item.product.unitSellQuantity *
                        item.product.priceDiscounted,
                    )}
              </AppText>
            ) : (
              <AppText fontType={SF_PRO_DISPLAY_SEMIBOLD} style={styles.price}>
                ₹ {item.product.priceDiscounted}
              </AppText>
            )}
            {item.product.priceDiscount > 0 ? (
              item.product.isFraction ? (
                <AppText
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={styles.offerPrice}>
                  ₹{' '}
                  {isArray
                    ? item.product.unitSellQuantity[
                        item.selectedQtyIndex || 0
                      ] * item.product.price
                    : item.product.unitSellQuantity * item.product.price}
                </AppText>
              ) : (
                <AppText
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={styles.offerPrice}>
                  ₹ {item.product.price}
                </AppText>
              )
            ) : null}
            {item.product.priceDiscount > 0 ? (
              <View>
                <AppText
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={styles.offerText}>
                  {calculateDicount(
                    item.product.price,
                    item.product.priceDiscounted,
                  )}
                  % OFF
                </AppText>
              </View>
            ) : null}
            <View style={styles.addButtonContainer}>
              <AppButton
                style={[styles.leftButton]}
                disable={
                  this.state.outOfStock.includes(item.product._id.toString())
                    ? true
                    : false
                }
                textStyle={styles.btnAddSub}
                text="-"
                onPress={() => this.addSubItem(item, index, false)}
              />
              <AppText
                fontType={SF_PRO_DISPLAY_BOLD}
                style={[styles.btnText, styles.qty]}>
                {item.count}
              </AppText>
              <AppButton
                style={[styles.rightButton]}
                textStyle={styles.btnAddSub}
                disable={
                  this.state.outOfStock.includes(item.product._id.toString())
                    ? true
                    : false
                }
                text="+"
                onPress={() => this.addSubItem(item, index, true)}
              />
            </View>
          </View>
        </View>
      );
    }
  }

  subscribeItem({item, index}) {
    if (true) {
      var isArray = Array.isArray(item.unitSellQuantity);
      let prd = item.subProduct;
      console.log('pRDD', prd);
      return (
        <>
          <View style={{marginHorizontal: HORIZONTALMARGIN, marginBottom: 10}}>
            <TouchableOpacity
              onPress={() => this.deleteSubscribeProduct(prd)}
              style={{height: 25}}>
              <View style={{marginTop: 5}}></View>
              <View style={styles.priceContainer}>
                <View style={styles.deleteIcon}>
                  <DeleteIcon
                    height={20}
                    width={20}
                    color={PRIMARY_COLOR}
                    style={{flex: 1, alignSelf: 'flex-end'}}
                  />
                </View>
              </View>
            </TouchableOpacity>

            <View style={styles.prdContainer}>
              <Image
                style={styles.productImg}
                source={{
                  uri: prd.image,
                }}
              />

              <View style={{flex: 1}}>
                <AppText
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={[styles.unitText, styles.unit]}>
                  {prd.brand}
                </AppText>
                <View style={{width: '70%'}}>
                  <AppText
                    adjustSpacing={true}
                    fontType={SF_PRO_DISPLAY_BOLD}
                    style={[styles.productDec, {textTransform: 'capitalize'}]}
                    numberOfLines={2}>
                    {prd.name}
                  </AppText>
                </View>
                <AppText
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={[styles.unitText, styles.unit]}>
                  {prd.unit}
                </AppText>
                <View
                  style={{
                    flexDirection: 'row',
                    marginTop: 20,
                    alignItems: 'center',
                  }}>
                  <AppText
                    fontType={SF_PRO_DISPLAY_MEDIUM}
                    style={styles.price}>
                    ₹{' '}
                    {!prd.isFraction
                      ? priceFormat(prd.priceDiscounted) *
                        prd.count *
                        prd.selectedDeliveries
                      : isArray
                      ? priceFormat(
                          prd.unitSellQuantity[selectedQty] *
                            prd.priceDiscounted *
                            prd.selectedDeliveries,
                        )
                      : priceFormat(
                          prd.unitSellQuantity *
                            prd.priceDiscounted *
                            prd.selectedDeliveries,
                        )}
                  </AppText>

                  {prd.priceDiscount > 0 ? (
                    <AppText
                      fontType={SF_PRO_DISPLAY_MEDIUM}
                      style={styles.offerPrice}>
                      {`₹ ${
                        !prd.isFraction
                          ? prd.price * prd.count * prd.selectedDeliveries
                          : isArray
                          ? priceFormat(
                              prd.unitSellQuantity[selectedQty] *
                                prd.price *
                                prd.selectedDeliveries,
                            )
                          : priceFormat(
                              prd.unitSellQuantity *
                                prd.price *
                                prd.selectedDeliveries,
                            )
                      }`}
                    </AppText>
                  ) : null}
                  {false ? (
                    <View>
                      <AppText
                        fontType={SF_PRO_DISPLAY_MEDIUM}
                        style={styles.offerText}>
                        10 % OFF
                      </AppText>
                    </View>
                  ) : null}
                </View>
              </View>
            </View>
            <View style={styles.priceContainer}>
              <View style={styles.quantityDisplay}>
                <AppText
                  adjustSpacing={true}
                  fontType={SF_PRO_DISPLAY_BOLD}
                  style={[styles.productDec, {textTransform: 'capitalize'}]}
                  numberOfLines={2}>
                  {/* {item.count} {prd.unit.match(/[a-zA-Z]+/g)} */}
                  {prd.quantity * parseInt(prd.selectedDeliveries)} Pcs
                </AppText>
              </View>
              <View style={[styles.quantityDisplay, {bottom: 10}]}>
                <AppText
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={[styles.unitText, styles.unit]}>
                  {prd.quantity} Pcs /Day
                </AppText>
              </View>
            </View>
          </View>
          <View style={styles.subDivider}>
            <TouchableOpacity
              onPress={() => this.navigteToCreateSub(prd)}
              style={{
                marginHorizontal: HORIZONTALMARGIN,
                marginTop: 10,
              }}>
              <AppText
                fontType={SF_PRO_DISPLAY}
                style={[styles.subDesc, styles.unit]}>
                Starting from {moment(prd.selectedDate).format('DD MMM')}
              </AppText>
              <AppText
                fontType={SF_PRO_DISPLAY}
                style={[styles.subDesc, styles.unit]}>
                Delivery at {prd.selectedTime}
              </AppText>
              <View style={[styles.priceContainer, {paddingTop: 10}]}>
                <View style={[styles.quantityDisplay]}>
                  <AppText
                    fontType={SF_PRO_DISPLAY_SEMIBOLD}
                    style={[
                      styles.unitText,
                      styles.unit,
                      {color: SECONDRY_COLOR, fontSize: 14},
                    ]}>
                    Edit
                  </AppText>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        </>
      );
    }
  }

  recommandRenderItem(item) {
    return (
      <CardView style={styles.cardView}>
        <View style={styles.itemRecContainer}>
          <View>
            <Image
              style={[styles.prdImage, {marginRight: 12}]}
              source={require('../../images/serviceprd.png')}
            />
            <AppText
              fontType={SF_PRO_DISPLAY_MEDIUM}
              style={[styles.offerText, styles.itemOffer]}>
              5% OFF
            </AppText>
          </View>
          <View style={{flex: 1}}>
            <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.prdName}>
              Sofa carpet cleaning
            </AppText>
            <View style={styles.bookContainer}>
              <AppText
                fontType={SF_PRO_DISPLAY_MEDIUM}
                style={styles.offerPriceRec}>
                ₹ 190
              </AppText>
              <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.price}>
                ₹ 200
              </AppText>
              <AppButton
                text="Book now"
                style={styles.bookNowButton}
                textStyle={styles.btnBook}
              />
            </View>
          </View>
        </View>
      </CardView>
    );
  }

  getDeliveryTime() {
    let param = {
      orderTime: `${new Date()}`,
      storeType: 1,
    };

    Service.getExpectedDelivery(param)
      .then((response) => {
        this.setState({
          regularProductsDeliveryTime: `Delivery by ${moment(
            response.data,
          ).format('DD MMM, hh:mm a')}`,
        });
      })
      .catch((e) => {
        console.log('error', e);
      });
  }

  getDeliveryTimeDc() {
    let param = {
      orderTime: `${new Date()}`,
      storeType: 2,
    };
    Service.getExpectedDelivery(param)
      .then((response) => {
        `Delivery by ${response.data}`;
        this.setState({
          dcProductDeliveryTime: `Delivery by ${moment(response.data).format(
            'DD MMM, hh:mm a',
          )}`,
        });
      })
      .catch((e) => {
        console.log('error', e);
      });
  }

  getDeliveryTimeTrue() {
    let param = {
      orderTime: `${new Date()}`,
      storeType: 3,
    };
    Service.getExpectedDelivery(param)
      .then((response) => {
        this.setState({
          tureDeliveryTime: `Delivery by ${moment(response.data).format(
            'DD MMM, hh:mm a',
          )}`,
        });
      })
      .catch((e) => {
        console.log('error', e);
      });
  }

  scrollToTarget = () => {
    setTimeout(() => {
      if (this.scrollViewRef.current && this.state.cartItem.items) {
        this.scrollViewRef.current.scrollTo({
          y: wp(35) * Object.keys(this.state.cartItem.items).length,
          animated: true,
        });
      }
    }, 2000);
  };

  render() {
    let rightActions = [
      {
        type:
          this.state.serviceList &&
          this.state.serviceList.length == 0 &&
          this.state.grocerList.length == 0 &&
          this.state.subProducts.length == 0
            ? RightActionType.none
            : RightActionType.delete,
        onPress: this.clearCartPress.bind(this),
      },
    ];

    return (
      <MasterView>
        {console.log('dc#', this.state.groceryDCproduct)}
        <Header
          title="Cart"
          headerTitle={styles.headerTitle}
          leftAction={LeftActionType.back}
          rightActions={rightActions}
          navigation={this.props.navigation}
        />
        <ScrollView ref={this.scrollViewRef}>
          <View style={styles.mainContainer}>
            {this.state?.serviceList &&
            this.state?.serviceList?.length == 0 &&
            this.state?.subProducts?.length == 0 &&
            this.state.grocerList?.length == 0 ? (
              <View style={styles.emptyCartContainer}>
                <AppText fontType={SF_PRO_DISPLAY} style={styles.empty}>
                  Your cart is empty!
                </AppText>
              </View>
            ) : (
              <>
                {this.state.isService ? (
                  <>
                    <FlatList
                      data={this.state.shipmentData}
                      renderItem={this.renderServiceSlot}
                      keyExtractor={(item) => item.id.toString()}
                    />
                  </>
                ) : this.state.isSubProduct ? (
                  <>
                    <View style={styles.refereContainer}></View>
                    <TouchableOpacity style={[styles.dateContainer]}>
                      <AppText
                        fontType={SF_PRO_DISPLAY_BOLD}
                        style={[{fontSize: 18}]}>
                        Subscription summary
                      </AppText>
                    </TouchableOpacity>
                    <View style={styles.refereContainer}></View>
                    <View
                      style={[
                        styles.subItemContainer,
                        {marginHorizontal: -HORIZONTALMARGIN},
                      ]}>
                      <FlatList
                        contentContainerStyle={{
                          paddingBottom: HORIZONTALMARGIN,
                        }}
                        data={this.state.subProducts}
                        // extraData={this.state.cartItem}
                        renderItem={this.subscribeItem}
                        keyExtractor={(item) => item.subProduct._id.toString()}
                        ItemSeparatorComponent={() => (
                          <View style={styles.dividerGrocery} />
                        )}
                        // ListFooterComponent={() => (
                        //   <View style={{paddingHorizontal: HORIZONTALMARGIN}}>
                        //     <View style={styles.dividerGrocery} />
                        //   </View>
                        // )}
                      />
                      {/* <TouchableOpacity
                        style={[styles.dateContainer, {marginTop: -25}]}>
                        <InfoIcon width={25} height={20} />
                        <AppText
                          numberOfLines={2}
                          fontType={SF_PRO_DISPLAY}
                          style={[{fontSize: 15, marginHorizontal: 15}]}>
                          Total number of deliveries may be adjusted as per
                          future market prices
                        </AppText>
                      </TouchableOpacity> */}
                    </View>
                  </>
                ) : (
                  <>
                    {/* <FlatList 
                                    contentContainerStyle={{ paddingBottom: HORIZONTALMARGIN }}
                                    data={ this.state.grocerList }
                                    renderItem={this.groceryItem}
                                    keyExtractor={item => item.product._id.toString()}
                                    ItemSeparatorComponent={() => <View style={styles.dividerGrocery} />}
                                /> */}
                    {this.state.productIds?.length > 0 ? (
                      <>
                        <View style={[styles.deliveryContainer]}>
                          <AppText
                            style={styles.deliveryDate}
                            fontType={SF_PRO_DISPLAY_BOLD}>
                            Shipment 1 of{' '}
                            {this.state.dc_productIds?.length == 0 ? '1' : '2'}
                          </AppText>
                          <AppText
                            style={[styles.deliveryDate, {color: 'green'}]}>
                            {this.state.isMarketPlace
                              ? this.state.marketExpectedDelivery
                              : this.state.regularProductsDeliveryTime}
                          </AppText>
                        </View>

                        <View style={styles.subItemContainer}>
                          <FlatList
                            contentContainerStyle={{
                              paddingBottom: HORIZONTALMARGIN,
                            }}
                            data={this.state.groceryStoreProductList}
                            // extraData={this.state.cartItem}
                            renderItem={this.groceryItem}
                            keyExtractor={(item) => item.product._id.toString()}
                            ItemSeparatorComponent={() => (
                              <View style={styles.dividerGrocery} />
                            )}
                          />
                        </View>
                      </>
                    ) : null}

                    {this.state.dc_productIds?.length > 0 ? (
                      <>
                        {/* <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.dcProductText}>DC PRODUCTS</AppText> */}
                        <View style={[styles.deliveryContainer]}>
                          <AppText
                            style={styles.deliveryDate}
                            fontType={SF_PRO_DISPLAY_BOLD}>
                            Shipment
                            {this.state.groceryStoreProductList.length > 0
                              ? ' 2 '
                              : ' 1 '}
                            of
                            {this.state.groceryStoreProductList.length > 0
                              ? ' 2'
                              : ' 1'}
                          </AppText>
                          {this.state.trueCounter === 0 ? (
                            <AppText
                              style={[styles.deliveryDate, {color: 'green'}]}>
                              {this.state.dcProductDeliveryTime}
                            </AppText>
                          ) : (
                            <AppText
                              style={[styles.deliveryDate, {color: 'green'}]}>
                              {this.state.tureDeliveryTime}
                            </AppText>
                          )}
                        </View>
                        <View style={styles.subItemContainer}>
                          <FlatList
                            contentContainerStyle={{
                              paddingBottom: HORIZONTALMARGIN,
                            }}
                            data={this.state.groceryDCproduct}
                            renderItem={this.groceryItem}
                            keyExtractor={(item) => item.product._id.toString()}
                            ItemSeparatorComponent={() => (
                              <View style={styles.dividerGrocery} />
                            )}
                          />
                        </View>
                      </>
                    ) : null}

                    {this.state.outOfStockProduct?.length > 0 ? (
                      <>
                        <AppText
                          fontType={SF_PRO_DISPLAY_BOLD}
                          style={styles.dcProductText}>
                          Out of Stock
                        </AppText>
                        <View style={styles.subItemContainer}>
                          <FlatList
                            contentContainerStyle={{
                              paddingBottom: HORIZONTALMARGIN,
                            }}
                            showsHorizontalScrollIndicator={false}
                            data={this.state.outOfStockProduct}
                            renderItem={this.groceryItem}
                            keyExtractor={(item) => item.product._id.toString()}
                            ItemSeparatorComponent={() => (
                              <View style={styles.dividerGrocery} />
                            )}
                          />
                        </View>
                      </>
                    ) : null}
                  </>
                )}

                {this.state.cartItem?.orderType === 'oneTime' && (
                  <>
                    <View
                      ref={this.targetComponentRef}
                      style={{
                        flexDirection: 'row',
                        marginHorizontal: HORIZONTALMARGIN,
                      }}>
                      <TouchableOpacity
                        onPress={() => {
                          this.setState({selectedSuggestedProductType: 1});
                        }}
                        style={{
                          borderBottomWidth:
                            this.state.selectedSuggestedProductType === 1
                              ? 2.5
                              : 0,
                          borderBottomColor: SECONDRY_COLOR,
                        }}>
                        <AppText
                          fontType={SF_PRO_DISPLAY_BOLD}
                          style={styles.tagText}>
                          Your Go-To Items
                        </AppText>
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => {
                          this.setState({selectedSuggestedProductType: 2});
                        }}
                        style={{
                          borderBottomWidth:
                            this.state.selectedSuggestedProductType === 2
                              ? 2.5
                              : 0,
                          borderBottomColor: SECONDRY_COLOR,
                          marginLeft: 10,
                        }}>
                        <AppText
                          fontType={SF_PRO_DISPLAY_BOLD}
                          style={styles.tagText}>
                          Sale
                        </AppText>
                      </TouchableOpacity>
                    </View>

                    <View
                      style={{
                        display:
                          this.state.selectedSuggestedProductType == 2
                            ? 'flex'
                            : 'none',
                      }}>
                      <>
                        {this.state.isService ? (
                          <>
                            {/* <AppText
                  fontType={SF_PRO_DISPLAY_BOLD}
                  style={styles.recommanText}>
                  Recommended for you
                </AppText>
                <View style={[styles.recomandListContainer]}>
                  <FlatList
                    contentContainerStyle={{paddingHorizontal: 18}}
                    horizontal={true}
                    data={this.state.recommandItem}
                    showsHorizontalScrollIndicator={false}
                    renderItem={({item}) => this.recommandRenderItem(item)}
                    keyExtractor={(item) => item._id.toString()}
                  />
                </View> */}
                          </>
                        ) : (
                          <>
                            {this.state.isMarketPlace ? (
                              <></>
                            ) : (
                              <>
                                {!this.state.isSubProduct && (
                                  <GroceryRecommended
                                    data={this.state.recommandItem}
                                    cartItem={this.state.cartItem}
                                    handleReRender={this.handleReRender}
                                    hideTitle
                                    onPressTargetScroll={this.scrollToTarget}
                                  />
                                )}
                              </>
                            )}
                          </>
                        )}
                      </>
                    </View>

                    <View
                      style={{
                        display:
                          this.state.selectedSuggestedProductType == 1
                            ? 'flex'
                            : 'none',
                      }}>
                      <FrequentlyBoughtStd
                        style={{paddingTop: -30, paddingBottom: -30}}
                        hideTitle
                        navigation={this.props.navigation}
                        onPressTargetScroll={this.scrollToTarget}
                      />
                    </View>

                    <View style={{marginBottom: 10}} />
                  </>
                )}

                <>
                  <>
                    {console.log(
                      'this.state.amountTotal',
                      this.state.amountTotal,
                    )}
                  </>
                  {!this.state.isSubProduct && this.state.loyaltyCash > 0 && (
                    <TouchableOpacity
                      style={[
                        styles.dateContainer,
                        styles.couponContainer,
                        {marginBottom: 0, alignItems: 'center'},
                      ]}>
                      <CheckBox
                        isChecked={this.state.isLoyaltyAppplied}
                        onClick={() => this.availLoyalty()}
                        // style={styles.checkbox}
                        checkedImage={
                          <AppIcon
                            iconType={IconType.materialIcons}
                            color={CHECK_BOX_COLOR}
                            name="check-box"
                            size={25}
                          />
                        }
                        unCheckedImage={
                          <AppIcon
                            iconType={IconType.materialIcons}
                            color={CHECK_BOX_COLOR}
                            name="check-box-outline-blank"
                            size={25}
                          />
                        }
                      />
                      <AppText
                        fontType={SF_PRO_DISPLAY_BOLD}
                        style={[
                          {
                            fontSize: 15,
                            color: PRIMARY_COLOR,
                            marginHorizontal: 12,
                          },
                        ]}>
                        Use Loyalty Cash of Rs.{this.state.loyaltyCash}
                      </AppText>
                      <Popover
                        backgroundStyle={{opacity: 0}}
                        popoverStyle={{
                          backgroundColor: '#4b5c6b',
                          padding: 10,
                          borderRadius: 10,
                        }}
                        from={
                          <TouchableOpacity>
                            <IIcon
                              width={18}
                              style={{
                                marginTop: -3,
                                marginLeft: 2,
                              }}
                            />
                          </TouchableOpacity>
                        }>
                        <AppText style={{color: 'white', fontSize: 15}}>
                          Enjoy upto 15% loyalty back on every purchase
                        </AppText>
                      </Popover>
                    </TouchableOpacity>
                  )}
                </>

                <>
                  {this.state.code == '' ? (
                    <TouchableOpacity
                      style={[styles.dateContainer, styles.couponContainer]}
                      onPress={() =>
                        this.state.isService
                          ? this.goCouponCode({place: 'services'})
                          : this.state.isMarketPlace
                          ? this.goCouponCode({place: 'market'})
                          : this.goCouponCode({place: ''})
                      }>
                      <AppIcon
                        iconType={IconType.materialCommunityIcons}
                        name="tag-outline"
                        size={22}
                        color={PRIMARY_COLOR}
                      />
                      <AppText
                        fontType={SF_PRO_DISPLAY_BOLD}
                        style={[styles.selectDate, {fontSize: 15}]}>
                        Apply Coupon
                      </AppText>
                      <AppIcon
                        iconType={IconType.materialIcons}
                        name="keyboard-arrow-right"
                        size={20}
                        color={PRIMARY_COLOR}
                      />
                    </TouchableOpacity>
                  ) : (
                    <View
                      style={[
                        styles.dateContainer,
                        styles.couponContainer,
                        styles.couponApply,
                      ]}>
                      <AppIcon
                        iconType={IconType.materialCommunityIcons}
                        name="tag-outline"
                        size={22}
                        color={'#DB6032'}
                      />
                      <View style={{flex: 1}}>
                        <AppText
                          fontType={SF_PRO_DISPLAY_BOLD}
                          style={[styles.selectDate, styles.couponCode]}>
                          {this.state.code}
                        </AppText>
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={styles.offerCodeText}>
                          Offer applied on the bill
                        </AppText>
                      </View>
                      <TouchableOpacity
                        style={styles.closeContainer}
                        onPress={this.removeCode}>
                        <AppIcon
                          iconType={IconType.materialIcons}
                          name="close"
                          size={20}
                          color="white"
                        />
                      </TouchableOpacity>
                    </View>
                  )}

                  <View style={styles.addressContainer}>
                    <AppText
                      fontType={SF_PRO_DISPLAY_BOLD}
                      style={styles.address}>
                      Address
                    </AppText>
                    <AppText
                      fontType={SF_PRO_DISPLAY}
                      style={[styles.address, styles.addressLine1]}>
                      {this.state.user.name}, {this.state.user.mobile}
                    </AppText>
                    {this.state.user.communityId ? (
                      <AppText
                        fontType={SF_PRO_DISPLAY}
                        style={[styles.address, styles.addressLine2]}>
                        {this.state.user.addressWing},{' '}
                        {this.state.user.addressFlat},{' '}
                        {this.state.user.communityId.name}
                      </AppText>
                    ) : null}
                    <TouchableOpacity
                      style={styles.btnChange}
                      onPress={() => this.onEditPress()}>
                      <AppText
                        fontType={SF_PRO_DISPLAY_SEMIBOLD}
                        style={styles.changeText}>
                        Change
                      </AppText>
                    </TouchableOpacity>
                  </View>
                  <View style={styles.prdList}>
                    <View style={styles.items}>
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.prdText}>
                        Item total{' '}
                      </AppText>
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.prdText}>
                        {this.state.isSubProduct
                          ? // Math.round(  Object.keys(this.state.cartItem.items).length )
                            '₹ ' + Math.round(this.state.amountTotal)
                          : this.state.isService
                          ? '₹ ' + Math.round(this.state.serviceItemTotal)
                          : '₹ ' + Math.round(this.state.amountTotal)}
                      </AppText>
                    </View>
                    <View style={[styles.items, styles.marginTop8]}>
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.prdText}>
                        Discount
                      </AppText>
                      <AppText
                        fontType={SF_PRO_DISPLAY}
                        style={[styles.prdText, styles.dicPrice]}>
                        -₹{' '}
                        {this.state.isService
                          ? Math.round(this.state.discountWithoutCoupon)
                          : this.state.discountTotal}
                      </AppText>
                    </View>

                    {!this.state.isService ||
                    this.state.serviceConvFee === 0 ? null : (
                      <View style={[styles.items, styles.marginTop8]}>
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={styles.prdText}>
                          Convenience Fee
                        </AppText>
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={[styles.prdText, styles.dicPrice]}>
                          ₹ {Math.round(this.state.serviceConvFee)}
                        </AppText>
                      </View>
                    )}
                    {this.state.isService ? (
                      <>
                        <View style={[styles.items, styles.marginTop8]}>
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={styles.prdText}>
                            Coupon Discount
                          </AppText>
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={[styles.prdText, styles.dicPrice]}>
                            -₹ {Math.round(this.state.serviceCouponDiscount)}
                          </AppText>
                        </View>
                      </>
                    ) : (
                      <>
                        {this.state.isMarketPlace ? (
                          <View style={[styles.items, styles.marginTop8]}>
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={styles.prdText}>
                              Coupon Discount
                            </AppText>
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={[styles.prdText, styles.dicPrice]}>
                              -₹{' '}
                              {Math.round(this.state.marketCouponDiscountAmt)}
                            </AppText>
                          </View>
                        ) : (
                          <></>
                        )}
                      </>
                    )}

                    {this.state.loyaltyDiscount > 0 ? (
                      <View style={[styles.items, styles.marginTop8]}>
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={styles.prdText}>
                          Loyalty Discount
                        </AppText>
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={[styles.prdText, styles.dicPrice]}>
                          -₹ {Math.round(this.state.loyaltyDiscount)}
                        </AppText>
                      </View>
                    ) : null}

                    {console.log(
                      'this.state.deliveries',
                      this.state.deliveries,
                    )}
                    {this.state.isService ? null : (
                      <View style={[styles.items, styles.marginTop8]}>
                        <View>
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={styles.prdText}>
                            Delivery Fee
                          </AppText>
                          {console.log(
                            'WWWWSSWWW',
                            this.state.user?.communityId?.minimumOrder,
                            this.state.deliveries,
                          )}
                          {!this.state.deliveries == 0 && (
                            <>
                              {this.state.amountTotal <
                                this.state.user?.communityId?.minimumOrder && (
                                <View style={styles.container}>
                                  <AppText
                                    fontType={SF_PRO_DISPLAY}
                                    style={[styles.prdTextFreeDel]}>
                                    {`Add item worth Rs ${this.state.user?.communityId?.minimumOrder} to avail Free Delivery`}
                                  </AppText>
                                  {/* <View style={styles.border} /> */}
                                </View>
                              )}
                            </>
                          )}
                        </View>
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={[styles.prdText]}>
                          {this.state.deliveries <= 0
                            ? 'FREE'
                            : '₹ ' + this.state.deliveries}
                        </AppText>
                      </View>
                    )}

                    {this.state.isService ? null : (
                      <View style={[styles.items, styles.marginTop8]}>
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={styles.prdText}>
                          Handling charges
                        </AppText>
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={[styles.prdText]}>
                          {this.state.handlingCharges <= 0
                            ? 'FREE'
                            : '₹ ' + this.state.handlingCharges}
                        </AppText>
                      </View>
                    )}

                    {/* <View style={styles.dividerT}/>
                                <View style={[styles.items, styles.marginTop8]}>
                                    <AppText fontType={SF_PRO_DISPLAY} style={styles.prdText}>Taxes and Charges</AppText>
                                    <AppText fontType={SF_PRO_DISPLAY} style={[styles.prdText]}>₹ {this.state.tax}</AppText>
                                </View> */}
                    <View style={styles.dividerT} />
                    <View style={[styles.items, styles.marginTop8]}>
                      <AppText
                        fontType={SF_PRO_DISPLAY_BOLD}
                        style={[styles.prdText, styles.toPay]}>
                        To Pay
                      </AppText>
                      <AppText
                        fontType={SF_PRO_DISPLAY_BOLD}
                        style={[styles.prdText, styles.toPay]}>
                        ₹{' '}
                        {this.state.isService
                          ? Math.round(this.state.serviceAmountToPay)
                          : this.state.isMarketPlace
                          ? Math.round(this.state.marketAmountTotal)
                          : Math.round(
                              this.state.amountTotal +
                                this.state.deliveries +
                                this.state.handlingCharges -
                                this.state.discountTotal -
                                Math.round(this.state.loyaltyDiscount),
                            )}
                        {/*  {this.state.amountTotal}
                        {this.state.deliveries}
                        {this.state.discountTotal} */}
                      </AppText>
                    </View>
                    {this.state.isSubProduct && (
                      <>
                        <View style={styles.dividerT} />
                        <View style={[styles.items, styles.marginTop8]}>
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={[styles.prdText, styles.toPay]}>
                            Current balance
                          </AppText>
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={[styles.prdText, styles.toPay]}>
                            ₹ {this.state.walletbalance}
                          </AppText>
                        </View>
                        {this.state.balanceToAdd > 0 && (
                          <View style={[styles.items, styles.marginTop8]}>
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={[styles.prdText, styles.toPay]}>
                              Money to be added to wallet
                            </AppText>
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={[styles.prdText, styles.toPay]}>
                              ₹ {this.state.balanceToAdd}
                            </AppText>
                          </View>
                        )}
                      </>
                    )}
                  </View>
                </>
              </>
            )}
          </View>
        </ScrollView>
        {this.state?.outOfDeliverable ? (
          <PaymentSnakbar
            navigation={this.props.navigation}
            message="Select payment"
            icon="credit-card"
            onPress={() => {}}
            isPayment={true}
            outNo={this.state.outOfStockProduct || []}
            deliveryCharges={this.state.deliveries + this.state.handlingCharges}
            discountTotal={this.state.discountTotal}
            amountTotal={
              this.state.isService
                ? this.state.serviceAmountToPay
                : this.state.amountTotal
            }
            outOfStockProductTotal={this.state.outOfStockProductTotal}
            isDisable={true}
            settingData={this.state.settings}
          />
        ) : (
          <>
            <View>
              {console.log(
                'loyaltyDiscountss',
                this.round(this.state.discountTotal, 2) +
                  this.round(this.state.loyaltyDiscount, 2),
              )}
            </View>
            <PaymentSnakbar
              navigation={this.props.navigation}
              message="Select payment"
              icon="credit-card"
              outNo={this.state.outOfStockProduct || []}
              onPress={() => {
                this.goPayment();
              }}
              isPayment={true}
              deliveryCharges={
                this.state.deliveries + this.state.handlingCharges
              }
              amountTotal={
                this.state.isService
                  ? this.state.serviceAmountToPay
                  : this.state.amountTotal
              }
              discountTotal={
                this.state.isService
                  ? this.state.discountTotal +
                    this.state.serviceCouponDiscount -
                    this.state.serviceConvFee +
                    Math.round(this.state.loyaltyDiscount)
                  : this.state.isMarketPlace
                  ? this.state.discountTotal +
                    this.state.marketCouponDiscountAmt
                  : parseInt(this.state.discountTotal) +
                    Math.round(this.state.loyaltyDiscount)
              }
              outOfStockProductTotal={this.state.outOfStockProductTotal}
              isDisable={this.state.isPay}
              settingData={this.state.settings}
            />
          </>
        )}

        {this.state.subProducts.length != 0 && (
          <>
            <PaymentSubProduct
              onPress={() => {
                this.checkOutSubProduct();
              }}
              isDisable={this.state.isPay}
              isPayment={true}
              savingAmount={
                this.state.isService
                  ? Math.round(this.state.discountWithoutCoupon)
                  : this.state.discountTotal
              }
              amountToBeAdded={this.state.balanceToAdd}
              amountToPay={Math.round(
                this.state.amountTotal +
                  this.state.deliveries -
                  this.state.discountTotal,
              )}
            />
          </>
        )}
        {/* <AppText>{this.state.outOfDeliverable}</AppText> */}
        <Toast
          ref={(toast) => (this.toast = toast)}
          style={{backgroundColor: 'green'}}
          textStyle={{color: 'white', fontFamily: SF_PRO_DISPLAY}}
          positionValue={60}
          fadeInDuration={750}
          fadeOutDuration={1000}
        />
        <AppProgressModal isShow={this.state.isLoading} />
        <AppActionSheet
          title="Select type"
          options={this.state.options}
          actionSheetRef={this.actionSheetRef}
          closeSheet={this.closeSheet}
          active={
            this.state.selectedItem.selectedSizeIndex ||
            this.state.selectedItem.selectedQtyIndex ||
            0
          }
          onSelect={this.priceSelct}
        />
        <Modal
          animationType={'fade'}
          transparent={true}
          visible={this.state.openTimePicker}
          onRequestClose={() => {}}>
          <View style={styles.outerContainer}>
            <View style={styles.timeContainer}>
              <AppText
                style={styles.modalTitle}
                fontType={SF_PRO_DISPLAY_SEMIBOLD}>
                Select time slot
              </AppText>
              {this.state.TIME.map((time, index) => (
                <TouchableOpacity
                  key={index}
                  activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
                  style={[
                    styles.timeList,
                    index == 0 ? styles.firstItem : null,
                  ]}
                  onPress={() => this.onSelectTime(index)}>
                  <AppText
                    fontType={SF_PRO_DISPLAY_SEMIBOLD}
                    style={[
                      styles.timeText,
                      time == this.state.TIME[this.state.activeTime]
                        ? styles.activeTime
                        : null,
                    ]}>
                    {time}
                  </AppText>
                </TouchableOpacity>
              ))}
              <AppButton
                style={styles.btnDone}
                textStyle={styles.doneText}
                text="DONE"
                onPress={this.onTimeDone}
              />
            </View>
          </View>
        </Modal>
        <Modal
          animationType={'fade'}
          transparent={true}
          visible={this.state.openDatePicker}
          onRequestClose={() => {}}>
          <View style={styles.outerContainer}>
            <View style={styles.dateModalContainer}>
              <View>
                <CalendarPicker
                  customDayHeaderStyles={() => {
                    return {
                      textStyle: styles.calendarHeaderTextStyle,
                      style: styles.calendarHeaderStyle,
                    };
                  }}
                  dayLabelsWrapper={{borderTopWidth: 0}}
                  headerWrapperStyle={{justifyContent: 'center'}}
                  monthTitleStyle={styles.yearStyles}
                  yearTitleStyle={styles.yearStyles}
                  startFromMonday={true}
                  minDate={new Date()}
                  customDatesStyles={() => {
                    return {
                      containerStyle: {
                        paddingBottom: 10,
                        marginTop: 10,
                        borderBottomColor: '#F2F4F6',
                        borderBottomWidth: 1,
                      },
                    };
                  }}
                  previousComponent={
                    <AppIcon
                      iconType={IconType.materialIcons}
                      name="keyboard-arrow-left"
                      color="#ACB4BC"
                      size={40}
                    />
                  }
                  nextComponent={
                    <AppIcon
                      iconType={IconType.materialIcons}
                      name="keyboard-arrow-right"
                      size={40}
                      color="#ACB4BC"
                    />
                  }
                  selectedDayColor="#4CAD91"
                  todayBackgroundColor="#d3d3d3"
                  selectedDayTextColor="white"
                  // initialDate={this.state.orignalDate}
                  // textStyle={{
                  //     fontFamily: SF_PRO_DISPLAY,
                  //     // color: PRIMARY_COLOR,
                  //   }}
                  onDateChange={this.onDateChange}
                />
              </View>
              <AppButton
                style={[styles.btnDone, styles.btndDateDone]}
                textStyle={styles.doneText}
                text="DONE"
                onPress={this.onDateDone}
              />
            </View>
          </View>
        </Modal>

        <Modal
          animationType={'fade'}
          transparent={true}
          visible={this.state.quantityCheckModal}
          onRequestClose={() => {}}>
          <View style={styles.outStockOuterContainer}>
            <View style={styles.outStockModalInContainer}>
              <TouchableOpacity
                style={styles.close}
                onPress={() => {
                  this.closeModal('quantityCheckModal');
                }}>
                <AppIcon
                  iconType={IconType.materialCommunityIcons}
                  name="close"
                  size={20}
                  color={PRIMARY_COLOR}
                />
              </TouchableOpacity>
              <AppText
                fontType={SF_PRO_DISPLAY_SEMIBOLD}
                style={styles.outStockTitlt}>
                Item out of Stock
              </AppText>
              <AppText fontType={SF_PRO_DISPLAY} style={styles.outStockMsg}>
                Additional quantities for this product is not availabale
              </AppText>
            </View>
          </View>
        </Modal>
        <Modal
          animationType={'fade'}
          transparent={true}
          visible={this.state.outOfStockModal}
          onRequestClose={() => {}}>
          <View style={styles.outStockOuterContainer}>
            <View style={styles.outStockModalInContainer}>
              <TouchableOpacity
                style={styles.close}
                onPress={() => {
                  this.closeModal('outOfStockModal');
                }}>
                <AppIcon
                  iconType={IconType.materialCommunityIcons}
                  name="close"
                  size={20}
                  color={PRIMARY_COLOR}
                />
              </TouchableOpacity>
              <AppText
                fontType={SF_PRO_DISPLAY_SEMIBOLD}
                style={styles.outStockTitlt}>
                Item out of Stock
              </AppText>
              <AppText fontType={SF_PRO_DISPLAY} style={styles.outStockMsg}>
                Additional quantities for this product is not availabale
              </AppText>
            </View>
          </View>
        </Modal>
        <Modal
          animationType={'fade'}
          transparent={true}
          visible={this.state.outOfDeliverableModal}
          onRequestClose={() => {}}>
          <View style={styles.outStockOuterContainer}>
            <View style={styles.outStockModalInContainer}>
              <TouchableOpacity
                style={styles.close}
                onPress={() => {
                  this.setState({outOfDeliverableModal: false});
                }}>
                <AppIcon
                  iconType={IconType.materialCommunityIcons}
                  name="close"
                  size={20}
                  color={PRIMARY_COLOR}
                />
              </TouchableOpacity>
              <AppText fontType={SF_PRO_DISPLAY} style={styles.outStockMsg}>
                {this.state.outOfDeliverableMsg}
              </AppText>
            </View>
          </View>
        </Modal>
        <CustomAlert
          isShow={this.state.isMarketPlaceOpen}
          title={this.state.marketPlaceCloseMsg}
          description={``}
          // cancelButton="No"
          okButton="OK"
          okButtonClick={this.okButtonClick.bind(this)}
          // cancelButtonClick={this.cancelButtonClick.bind(this)}
        />
        <CustomAlert
          isShow={this.state.alertVisible}
          title="Clear cart items?"
          description={`Do you want to clear cart?`}
          cancelButton="No"
          okButton="Yes"
          okButtonClick={this.okButtonClick.bind(this)}
          cancelButtonClick={this.cancelButtonClick.bind(this)}
        />
        <CustomAlert
          isShow={this.state.alertReferesh}
          title="Refresh Cart?"
          description={`!Uh-oh looks like some items in cart went out of stock , please remove out of stock items and proceed`}
          // cancelButton="No"
          okButton="Yes"
          okButtonClick={this.okButtonRefreshClick.bind(this)}
          // cancelButtonClick={this.cancelButtonRefreshClick.bind(this)}
        />
        {this.state.shoot ? (
          <ConfettiCannon fadeOut count={200} origin={{x: -10, y: 0}} />
        ) : null}
      </MasterView>
    );
  }
}
