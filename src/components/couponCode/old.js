import React, {Component, createRef} from 'react';
import {
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  FlatList,
  Modal,
  DeviceEventEmitter,
  Dimensions,
  Alert,
} from 'react-native';
import {
  MasterView,
  Header,
  AppText,
  LeftActionType,
  AppIcon,
  IconType,
  AppButton,
  CardView,
  PopuplarInSocity,
  GroceryRecommended,
  calculateDicount,
  CART_CHANGE,
  PaymentType,
  convertKg,
  Progressbar,
  AppProgressModal,
  logEvent,
  ANALYTICS,
  AppActionSheet,
  DD_MMM_YYYY,
  DDMMYYYY,
  convertGKG,
  priceFormat,
  RightActionType,
  CustomAlert,
  YYYY_MM_DD,
} from '../shared';
import styles from './style';
import {
  TOUCHABLE_ACTIVE_OPACITY,
  SF_PRO_DISPLAY,
  SF_PRO_DISPLAY_MEDIUM,
  PRIMARY_COLOR,
  SF_PRO_DISPLAY_SEMIBOLD,
  SF_PRO_DISPLAY_BOLD,
  HORIZONTALMARGIN,
} from '../shared/AppTheme';
import Collapsible from 'react-native-collapsible';
import CalendarPicker from 'react-native-calendar-picker';
import moment from 'moment';
import {
  getCart,
  getUser,
  setCart,
  clearCart,
  getSettings,
  setSettings,
  setDeliverable,
} from '../../utilities/AppStorage';
import Service from '../../utilities/Service';
import CardSnakbar from '../shared/components/cardSnakbar';
import Toast, {DURATION} from 'react-native-easy-toast';
import PaymentSnakbar from '../shared/components/paymentSnakbar';
var {width, height} = Dimensions.get('screen');

// const TIME = ['9:00 am - 12:00 pm', '12:00 pm - 3:00 pm', '3:00 pm - 6:00 pm', '6:00 pm - 8:00 pm']
var pageProps = {};
export default class Cart extends Component {
  constructor(props) {
    super(props);
    this.state = {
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
      reRender:false,
      changeDate: '',
      grocerList: [], //,{id: 2},{id: 3},{id: 4}
      serviceList: [],
      groceryStoreProductList: [],
      groceryOutStockProduct: [],
      groceryDCproduct: [],
     
      outOfStockProduct: [],
      isService: false,
      isVendor: false,
      cartItem: {},
      discountTotal: 0,
      deliveries: 0,
      countTotal: 0,
      amountTotal: 0,
      grandTotal: 0,
      tax: 0,
      outOfStockProductList: {},
      outOfStock: [],
      InStock: [],
      apiCart: {},
      isLoading: false,
      options: [],
      selectedItem: {},
      selectedItemTimeDate: {},
      selectedItemTimeDateIndex: null,
      selectedTimeIndex: null,
      TIME: [
        '9:00 am - 12:00 pm',
        '12:00 pm - 3:00 pm',
        '3:00 pm - 6:00 pm',
        '6:00 pm - 8:00 pm',
      ],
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
      outOfDeliverable: false,
      outOfDeliverableModal: false,
      outOfDeliverableMsg: '',
      orignalDate: moment().format(YYYY_MM_DD),
      discountOfCoupon: 0,
      serviceItemTotal: 0,
      serviceTotalDiscount: 0,
      serviceConvFee : 0,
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
      recomendedIds: [],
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
    this.handleReRender=this.handleReRender.bind(this)
  }

  componentDidMount() {
    logEvent(ANALYTICS.Cart, ANALYTICS.Cart);
    this.getUserData();
    this.getCartItems();
    this.getSettings();
    this.getDbSettings();
    this.getDeliveryTimeDc();
    this.getDeliveryTime();
    this.changeCartEvent = DeviceEventEmitter.addListener(
      CART_CHANGE,
      this.onCartChange.bind(this),
    );
  }
  

  // componentWillUnmount() {
  //   if (this.changeCartEvent) this.changeCartEvent.remove();
  // }
  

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
      if (response.success) {
        setSettings(response.data);
        this.setState({settings: response.data});
      }
    });
  }

  onCartChange() {
    this.getCartItems();
  }

  getUserData() {
    getUser().then((dbUser) => {
      if (dbUser != null) {
        var user = JSON.parse(dbUser);
        this.setState({user, currentStoreId: user.communityId._id});
        this.getCommunityDeliverable(user.communityId._id);
      }
    });
  }
  async getCommunityDeliverable(comId) {
 

    var communityId = comId;

    Service.getCommunityDeliverable({communityId}).then(async (response) => {
   
      if (response.success) {
        console.log(
          'check the is diliverable or not',
          response.data.isDeliverable,
        );
        if (!response.data.isDeliverable) {
          this.setState({
            outOfDeliverable: true,
            outOfDeliverableModal: true,
            outOfDeliverableMsg: response.data.app_close_msg,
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
handleReRender(){
  this.setState({reRender:true})
}
  getCartItems() {
    getCart().then((dbCartItem) => {
      if (dbCartItem != null) {
        var cartItem = JSON.parse(dbCartItem);
        console.log("CAAART",cartItem)
        if (cartItem.items && Object.keys(cartItem.items).length > 0) {
          // product
          var cartItemLIst = Object.entries(cartItem.items);
          var grocerList = this.state.grocerList;
          var serviceList = [];
          var productIds = [];
          var dc_productIds = [];
          var countTotal = 0;
          var amountTotal = 0;
          var discountTotal = 0;
          var grandTotal = 0;
          var groceryDCproduct = this.state.groceryDCproduct;
          var groceryStoreProductList = this.state.groceryStoreProductList;
          var outOfStockProduct = this.state.outOfStockProduct;
          var isMarketPlace;

          if (cartItemLIst[0][1].product) {
            isMarketPlace =
              cartItemLIst[0][1].product.isMarketPlace === undefined
                ? false
                : true;
            // products
            cartItemLIst.map((prd) => {
              console.log("PRD",prd)
              var isArray = Array.isArray(prd[1].product.unitSellQuantity);
              var selectedQty = prd[1].product.selectedQtyIndex || 0;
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
                if (prd[1].product.procurement || prd[1].product.trueProduct) {
                  console.log("TruePRD",prd[1].product.trueProduct)
                  dc_productIds.push(prd[0]);
                } else {
                  productIds.push(prd[0]);
                }
              }
              if (prd[1].product.procurement|| prd[1].product.trueProduct) {
                dc_productIds.push(prd[0]);
                if (index > -1 && this.state.outOfStockProduct.length == 0)
                  groceryDCproduct[index] = prd[1];
                else if (index == -1) groceryDCproduct.push(prd[1]);
              } else {
                productIds.push(prd[0]);
                if (index > -1 && this.state.outOfStock.length == 0) {
                  groceryStoreProductList[index] = prd[1];
                } else if (index == -1 && this.state.outOfStock.length == 0) groceryStoreProductList.push(prd[1]);
              }
              // if(!this.state.outOfStock.includes(prd[0].toString())){
              if (index > -1) grocerList[index] = prd[1];
              else grocerList.push(prd[1]);
        
              // }
            });
            this.setState({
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
            });
            this.checkAvailability(grocerList);
          } else if (cartItemLIst[0][1].service) {
            // services
            cartItemLIst.map((srv) => {
              var priceDetail = this.getCurrrentStorePrice(
                srv[1].service.price,
              );
              var type = Object.keys(priceDetail)[
                srv[1].service.selectedSizeIndex || 0
              ];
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

            this.setState({
              serviceList,
              // discountTotal,
              cartItem,
              countTotal,
              amountTotal,
              grandTotal,
              isService: true,
              isLoading: false,
              isPay: false,
            });
            this.serviceOrdeCalculation();
          }
        }
      } else {
        this.setState({
          serviceList: [],
          cartItem: {},
          grocerList: [],
          groceryDCproduct: [],
          groceryStoreProductList: [],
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
    Service.getCartRecommendedProducts({storeId}).then((response) => {
      if (response.success) {
        var recommandItem = response.data;
        this.setState({recommandItem});
      }
    });
  }

  checkAvailability() {
    var storeId = this.state.user.communityId._id;
    var productIds = this.state.productIds;
    var dc_productIds = this.state.dc_productIds;
    var grocerList = this.state.grocerList;
    var type = this.state.isMarketPlace ? 'marketPlace' : '';
    console.log("Payload",{ storeId,
      productIds,
      dc_productIds,
      type,})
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
            outOfStockProductList[prductId] = this.state.cartItem.items[
              prductId
            ];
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
            } else if (list.product.procurement) {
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
          },()=>this.orderCalculation());
          
      
}

    });
  }

  orderCalculation() {
    // var cartItem = this.state.cartItem;
    var cartItem = this.state.cartItem; // remove item from order calculation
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
    };
   console.log("CARTT",cart)
    if (this.state.isMarketPlace) {
      this.marketPlaceOrderCalculation();
    }



    Service.getOrderCalculation({cart})
      .then((response) => {
        if (response.success) {
          var apiCart = response.data;
       console.log("APICART",apiCart)
          var deliveries = apiCart.deliveryCharges;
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
         let op=Object.keys(this.state.outOfStockProductList)
          grocerList.map((list) => {
            
            var isOutOfStock = op.includes(list.product._id.toString())
          
           
            if (isOutOfStock) {
              outOfStockProduct.push(list);
        
            } else if (list.product.procurement) {
              groceryDCproduct.push(list);
            } else {
              groceryStoreProductList.push(list);
            }
          });
         console.log("OrderCart",apiCart)
          this.setState({
            apiCart,
            grocerList,
            groceryDCproduct,
            groceryStoreProductList,
            outOfStockProduct,
            deliveryCharges : deliveries,
            deliveries,
            discountTotal,
            currentTime,
            today,
            tomorrow,
            dayAfterTomorrow,
            day,
            satDate,
            isLoading: false,
            isPay: false,
          });
          
          if (apiCart.couponName) {
            if (apiCart.couponMessage.success) {
            } else {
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
      console.log(item.count);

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

      console.log('this is final variable', finalVariable);
    });

    console.log('this is pushed cart', finalVariable);

    Service.marketPlaceOrderCalc(finalVariable)
      .then((response) => {
        var a = {
          code: '',
          data: {
            amount: 105,
            amountTotal: 105,
            cart: [[Object]],
            deliveryCharges: 0,
            discount: 0,
            sellerExpectedDelivery: '2021-06-23T12:07:00.080Z',
            striked: false,
          },
          message: 'Delivery Charges Applicable',
          success: 'true',
        };
        console.log('this is success', response);
        //{"code": "", "message": "Shop is closed at this hour", "success": false}
        this.setState({
          amountTotal: response.data.amount,
          discountTotal: response.data.discount,
          deliveries: response.data.deliveryCharges,
          marketAmountTotal: response.data.amountTotal,
          marketExpectedDelivery: response.data.sellerExpectedDelivery,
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
              console.log('this is coupon resp', couponResp);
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
      sellerExpectedDelivery: this.state.marketExpectedDelivery,
      amount: this.state.amountTotal,
      discount: this.state.discountTotal,
      finalAmount: this.state.marketAmountTotal,
      deliveryCharges: this.state.deliveries,
      couponCode: this.state.code,
    };
    Service.marketOrderCheckout(makeOrder)
      .then((response) => {
        console.log('orderCheckout market response', response);
        var orderDetail = response.data;
        console.log('this is orderCheckout', response.data);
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

  async serviceOrdeCalculation(isCheckOut) {
    var cartItem = this.state.cartItem;
    var cart = {
      items: cartItem.items,
      amountTotal: this.state.amountTotal.toString(),
      deliveryCharges: 0,
      couponDiscount: 0,
      couponName: this.state.code || null,
    };
    console.log('Service order Cart', this.state.user);

    var services = [];
    Object.entries(cart.items).map(([key, value], index) => {
      if (
        value.service.type.toLowerCase() === 'bhk' ||
        value.service.type.toLowerCase() === 'exact'
      ) {
        services.push({
          serviceName: `${value.service.serviceName}`,
          serviceId: `${key}`,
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
          serviceId: `${key}`,
          serviceCategoryId: `${value.service.serviceCategoryId}`,
          locationEnum: 1000,
          maxPrice: value.service.price[0].maxPrice,
          discount: value.service.price[0].discount,
          discountedPrice: value.service.price[0].discountedPrice,
          qty: value.count,
       
        });
       
      }
    });

    console.log('this is my service', services);

    Service.getServiceOrderCalculation({services}).then(async (response) => {
      if (response.success) {
        console.log('Calculatesss', response.data);

        if (!isCheckOut) {
          var shipData = response.data.shipmentData.map((v) => ({
            ...v,
            date: '',
            slotTime: '',
            isDatePicker: false,
          }));
          this.setState({shipmentData: shipData});
        }

        this.setState({
          serviceItemTotal: response.data.amount,
          serviceAmountToPay: response.data.amountTotal,
          overAllTotalAmount: response.data.amountTotal,
          discountWithoutCoupon: response.data.discount,
          serviceConvFee : response.data.convFee
        });

         
          var items = {
            amountTotal: response.data.amountTotal,
            serviceCouponName : this.state.code
          };
          await Service.getCouponDiscountOfService(items).then(
            async (resCoupon) => {
              if (resCoupon.success) {
                console.log('Calcultate coupon', resCoupon.data);
                this.setState({
                  serviceTotalDiscount: resCoupon.data.discountAmount+response.data.discount,
                  serviceAmountToPay: resCoupon.data.finalAmount,
                  serviceCouponDiscount: resCoupon.data.discountAmount,
                  overAllTotalAmount: resCoupon.data.amountTotal,
                });
              }
            },
          );
        
      }

      // console.log('yup', {
      //   finalAmount: this.state.serviceAmountToPay,
      //   amountTotal: this.state.overAllTotalAmount,
      //   discountAmount: this.state.serviceCouponDiscount,
      //   amount: this.state.serviceItemTotal,
      //   discount: this.state.discountWithoutCoupon,
      // });

      if (isCheckOut) {
        console.log('XCCJNJ', this.state.shipmentData);

        console.log('ABCHBFHG', {
          services,
          shippingCommunity: this.state.user.communityId._id,
          shippingWing: this.state.user.addressWing,
          shippingFlat: this.state.user.addressFlat,
          comments: '',
          slotTime: '9am - 12pm',
          couponCode: this.state.code || null,
          finalAmount: this.state.serviceAmountToPay,
          amountTotal: this.state.overAllTotalAmount,
          discountAmount: this.state.serviceCouponDiscount,
          amount: this.state.serviceItemTotal,
          discount: this.state.discountWithoutCoupon,
          shipmentData: this.state.shipmentData,
        });
        // var cart = apiCart;
        // services.map((item, index) => {
        //   myArray[index].slotTime = `${cartItem.}`
        //   myArray[index].date = "Laila"
        // });

        await Service.serviceOrderCheckout({
          services,
          shippingCommunity: this.state.user.communityId._id,
          shippingWing: this.state.user.addressWing,
          shippingFlat: this.state.user.addressFlat,
          comments: '',
          slotTime: '9am - 12pm',
          couponCode: this.state.code || null,
          finalAmount: this.state.serviceAmountToPay,
          amountTotal: this.state.overAllTotalAmount,
          discountAmount: this.state.serviceCouponDiscount,
          amount: this.state.serviceItemTotal,
          discount: this.state.discountWithoutCoupon,
          shipmentData: this.state.shipmentData,
        }).then((response) => {
          if (response.success) {
            var orderDetail = response.data.orderData;
            console.log('this is service orderDetail', response.data);
            // this.makePayment(orderDetail._id);
            this.setState({isLoading: false}, () => {
              this.props.navigation.push('Payment', {
                orderDetail: orderDetail,
                user: this.state.user,
                orderSuccess: this.onOrderPlaceSuccess.bind(this),
                amountTotal: orderDetail.amountTotal,
                settingData: this.state.settings,
              });
            });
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

    console.log('apiCart: apiCart', this.state.apiCart);

    if (this.state.apiCart) {
      var cart = this.state.apiCart;
      // service order and product order
      var cartItemList = Object.entries(this.state.cartItem.items);
      if (cartItemList[0][1].product) {
        console.log("CAART 1CAA",cart);
        // count changes
        // if (cart.items) {
        //   let cartItems = {};
        //   cartItemList = Object.entries(cart.items);
        //   cartItemList.map((prd) => {
        //     prd[1].count = 1;
        //     cartItems[prd[0]] = prd[1];
        //   });
        //   cart['items'] = cartItems;
        // }

        delete cart.amountTotal;
console.log("CAART",cart)
        Service.orderCheckout({cart}).then((response) => {
          if (response.success) {
            var orderDetail = response.data;
            console.log('check order details', orderDetail);
            // this.makePayment(orderDetail._id);
            this.setState({isLoading: false}, () => {
              this.props.navigation.push('Payment', {
                orderDetail: orderDetail,
                user: this.state.user,
                amountTotal: orderDetail.amountTotal,
                orderSuccess: this.onOrderPlaceSuccess.bind(this),
                // amountTotal: this.state.amountTotal - this.state.discountTotal,
                settingData: this.state.settings,
              });
            });
          } else {
            this.setState({isLoading: false});
            this.toast.show(response.message, 2000); //
          }
        }).catch(err=>console.log("ERRRR",err));
      } else {
        // service
        var cartItem = this.state.cartItem;
        var cartItemList = Object.entries(cartItem.items);
        var isDateTimeSelected = false;
        //old
        // cartItemList.map((prd) => {
        //   console.log('cart data ', prd);
        //   if (!prd[1].service.date || !prd[1].service.time) {
        //     isDateTimeSelected = true;
        //     return;
        //   }
        // });
        //new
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

        // console.log("isDateTimeSelected isDateTimeSelected==>", isDateTimeSelected)

        // Service.serviceOrderCheckout({cart}).then((response) => {
        //     if(response.success){
        //         var orderDetail = response.data;
        //         // this.makePayment(orderDetail._id);
        //         this.setState({ isLoading: false },()=>{
        //             this.props.navigation.push("Payment", { orderDetail: orderDetail, user: this.state.user, orderSuccess: this.onOrderPlaceSuccess.bind(this), amountTotal: this.state.amountTotal });
        //         });
        //     }else{
        //         this.setState({isLoading: false},()=>{
        //             this.toast.show(response.message, 2000);
        //         });
        //     }
        // });
      }
    }
  }

  makePayment(orderId) {
    var orderId = orderId;
    var paymentType = PaymentType.cod;
    var onlinePaymentId = '';
    Service.makePayment({orderId, paymentType, onlinePaymentId}).then(
      (response) => {
        if (response.success) {
          this.toast.show(response.message, 2000);
          clearCart();
          this.getCartItems();
          this.props.navigation.push('OrderSuccess', {
            orderHistory: this.state.apiCart,
          });
        } else {
          this.toast.show(response.message, 2000);
        }
      },
    );
  }

  onApplyCoupon(couponName, couponItem) {
    console.log('Coupon item', {
      code: couponName,
      couponItem: couponItem.couponNam ? couponItem : {},
      discountOfCoupon: couponItem.discount,
      discountOfCouponType: couponItem.discountType,
    });
    this.setState(
      {
        code: couponName,
        couponItem: couponItem.couponNam ? couponItem : {},
        discountOfCoupon: couponItem.discount,
        discountOfCouponType: couponItem.discountType,
      },
      () => {
        if (this.state.serviceList.length > 0) {
          this.serviceOrdeCalculation();
        } else {
          this.orderCalculation();
        }
      },
    );
  }

  goCouponCode({place = ''}) {
    var cartItem = {};
    if (this.state.serviceList.length > 0) {
      cartItem = {
        items: this.state.cartItem.items,
        amountTotal: this.state.amountTotal.toString(),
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
      cartValue: this.state.amountTotal,
      onApplyCoupon: this.onApplyCoupon,
      cartItem,
      place
    });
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
          // this.state.isMarketPlace
          //   ? this.marketPlaceOrderCalculation(true)
          //   :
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
      },
      () => {
        if (this.state.serviceList.length > 0) {
          this.serviceOrdeCalculation();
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
    // old
    // this.setState({ colapseDatePicker: !this.state.colapseDatePicker });
    // var serviceList = this.state.serviceList;
    // item.isDatePicker = item.isDatePicker ? !item.isDatePicker : true;
    // serviceList[index] = item;
    // this.setState({serviceList});
    // console.log('date time item', item);
    //myArray[objIndex].name = "Laila"

    //new
    var shipmentData = this.state.shipmentData;
    item.isDatePicker = item.isDatePicker ? !item.isDatePicker : true;
    shipmentData[index] = item;
    this.setState({shipmentData});
    // console.log('date time item', item);
  }

  onSelectTime(id) {
    this.setState({activeTime: id});
  }

  openTimePickerSheet(item) {
    //old
    // var index = this.state.TIME.findIndex((x) => x == item.service.time);
    // var activeTime = index > -1 ? index : -1;

    // var TIME = [];
    // var openTimePicker = true;
    // let currentTime = moment().format('HH');
    // var currentDate = moment().format(YYYY_MM_DD);
    // var selectedDate = item.service.date;
    // var dayDiff = moment(selectedDate, YYYY_MM_DD).diff(
    //   moment(currentDate, YYYY_MM_DD),
    //   'days',
    // );
    //new
    var index = this.state.TIME.findIndex((x) => x == item.time);
    var activeTime = index > -1 ? index : -1;

    var TIME = [];
    var openTimePicker = true;
    let currentTime = moment().format('HH');
    var currentDate = moment().format(`YYYY-MM-DD`);
    var selectedDate = item.date;
    var dayDiff = moment(selectedDate, `YYYY-MM-DD`).diff(
      moment(currentDate, `YYYY-MM-DD`),
      'days',
    );
    // console.log('this is time', this.state.TIME);

    if (dayDiff > 0) {
      TIME = [
        '9:00 am - 12:00 pm',
        '12:00 pm - 3:00 pm',
        '3:00 pm - 6:00 pm',
        '6:00 pm - 8:00 pm',
      ];
    } else {
      if (currentTime < 9) {
        TIME = [
          '9:00 am - 12:00 pm',
          '12:00 pm - 3:00 pm',
          '3:00 pm - 6:00 pm',
          '6:00 pm - 8:00 pm',
        ];
      } else if (currentTime >= 9 && currentTime < 12) {
        TIME = ['12:00 pm - 3:00 pm', '3:00 pm - 6:00 pm', '6:00 pm - 8:00 pm'];
      } else if (currentTime >= 12 && currentTime < 15) {
        TIME = ['3:00 pm - 6:00 pm', '6:00 pm - 8:00 pm'];
      } else if (currentTime >= 15 && currentTime < 18) {
        TIME = ['6:00 pm - 8:00 pm'];
      } else if (currentTime >= 18) {
        this.toast.show('Please select next date', 2000);
        openTimePicker = false;
      }
    }
    console.log('this is time', this.state.TIME);

    this.setState({
      TIME,
      openTimePicker,
      //  selectedItem: item,
      activeTime,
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
    this.state.shipmentData[
      this.state.selectedTimeIndex
    ].slotTime = this.state.TIME[this.state.activeTime];
    this.setState({
      openTimePicker: false,
      // serviceList,
      // selectedItem: {},
      // cartItem,
    });
    delete this.state.shipmentData[this.state.selectedTimeIndex].isDatePicker;
    console.log(
      'whyeyeyye',
      this.state.selectedTimeIndex,
      this.state.TIME[this.state.activeTime],
      this.state.shipmentData,
    );
  }

  onDateDone() {
    // old
    // var cartItem = this.state.cartItem;
    // var selectedItem = this.state.selectedItem;
    // var item = cartItem.items[selectedItem.service._id];
    // var serviceList = this.state.serviceList;
    // if (this.state.changeDate != '') {
    //   selectedItem.service.date = this.state.changeDate;
    //   item.service.date = this.state.changeDate;
    // } else {
    //   selectedItem.service.date = moment().format(YYYY_MM_DD);
    //   item.service.date = moment().format(YYYY_MM_DD);
    // }
    // var index = serviceList.map((srv) => srv.service._id == selectedItem._id);
    // serviceList[index] = selectedItem;
    // setCart(cartItem);
    // this.setState(
    //   {serviceList, selectedItem: {}, openDatePicker: false, cartItem},
    //   () => {
    //     this.cartChange();
    //   },
    // );
    // new
    if (this.state.changeDate != '') {
      // selectedItem.service.date = this.state.changeDate;
      // item.service.date = this.state.changeDate;
      this.state.shipmentData[
        this.state.selectedItemTimeDateIndex
      ].date = this.state.changeDate;
    } else {
      this.state.shipmentData[
        this.state.selectedItemTimeDateIndex
      ].date = this.state.changeDate = moment().format(YYYY_MM_DD);
      // item.service.date = moment().format(`YYYY-DD-MMMM`);
    }
    this.setState({openDatePicker: false}, () => {
      // this.cartChange();
    });
  }

  onDateChange(date) {
    // console.log('orignal --> ',new Date(date))
    // console.log(new Date())
    this.setState({
      changeDate: moment(date).format(YYYY_MM_DD),
      orignalDate: moment(date).format(YYYY_MM_DD),
    });
  }

  addSubItem(item, index, isAdd) {
    if (
      item.product &&
      this.state.outOfStock.includes(item.product._id.toString()) &&
      isAdd
    ) {
      this.setState({outOfStockModal: true});
      return;
    }

    var cartItem = this.state.cartItem;
    var grocerList = this.state.grocerList;
    var groceryDCproduct = this.state.groceryDCproduct;
    var groceryStoreProductList = this.state.groceryStoreProductList;
    var outOfStockProduct = this.state.outOfStockProduct;
    var serviceList = this.state.serviceList;
    var countTotal = this.state.countTotal;
    var amountTotal = this.state.amountTotal;
    var discountTotal = this.state.discountTotal;
    var grandTotal = this.state.grandTotal;
    var tempIndex = index;

    console.log('Service List', serviceList);

    if (isAdd) {
      var count = item.count + 1;
      countTotal += 1;
      if (item.product) {
        index = this.state.grocerList.findIndex(
          (x) => x.product._id == item.product._id,
        );
        var isArray = Array.isArray(item.product.unitSellQuantity);
        var selectedQty = item.selectedQtyIndex || 0;
        grocerList[index].count = count;
        grocerList[index].product.totalAmount = !item.product.isFraction
          ? (item.product.priceDiscounted || item.product.price) * count
          : (isArray
              ? priceFormat(
                  item.product.unitSellQuantity[selectedQty] *
                    item.product.priceDiscounted,
                )
              : priceFormat(
                  item.product.unitSellQuantity * item.product.priceDiscounted,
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
        var checkGKG = item.product.unit.replace(/\d+/g, '').trim().toLocaleLowerCase();
        var isGKG = checkGKG == 'g' || checkGKG == 'kg';
        grocerList[index].purchasedQuantity = isGKG
          ? !item.product.isFraction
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
        console.log('item service price', item.service);
        var type = Object.keys(price)[item.service.selectedSizeIndex || 0];
        var isBhkService =
          item.service.type.toLowerCase() == 'bhk' ||
          item.service.type.toLowerCase() == 'exact';
        serviceList[index].count = count;
        amountTotal += price[type].discountedPrice || price[type];
        console.log('amounttotaltltlt', amountTotal);
        serviceList[index].service.totalAmount =
          (isBhkService
            ? price[type].discountedPrice
            : price[0].discountedPrice) * count;
        // discountTotal = price[type].priceDiscount * (count);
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
              item.product.unitSellQuantity[selectedQty] *
                item.product.priceDiscounted,
            )
          : priceFormat(
              item.product.unitSellQuantity * item.product.priceDiscounted,
            );
        grandTotal -= item.product.price;
        var checkGKG = item.product.unit.replace(/\d+/g, '').trim().toLocaleLowerCase();
        var isGKG = checkGKG == 'g' || checkGKG == 'kg';
        grocerList[index].purchasedQuantity = isGKG
          ? !item.product.isFraction
            ? convertKg(item.product.unit) * count
            : (isArray
                ? item.product.unitSellQuantity[item.selectedQtyIndex || 0]
                : item.product.unitSellQuantity) * count
          : count;
        if (count > 0) {
          grocerList[index].count = count;
          grocerList[index].product.totalAmount = !item.product.isFraction
            ? (item.product.priceDiscounted || item.product.priceDiscounted) *
              count
            : (isArray
                ? item.product.unitSellQuantity[item.selectedQtyIndex || 0]
                : item.product.unitSellQuantity) * count;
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

    console.log('Amount total', amountTotal);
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
        // this.checkAvailability(grocerList);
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
    console.log("SelectedItem",this.state.grocerList)
    // console.log("SelectedItem1",index)
  
    if (grocerList.length > 0) {
      var itemIndex = grocerList.findIndex(
        (prd) => prd.product._id == this.state.selectedItem.product._id,
      );
      grocerList[itemIndex].selectedQtyIndex = index;
    
    
      this.setState({grocerList}, () => {
        this.orderCalculation()
     
      });
      let purchasedQty=this.state.options[index].type.split(" ")
      if(purchasedQty[1]==="G")
      {
               purchasedQty[0]=parseFloat(purchasedQty[0])/1000;
      }
      var cartItem = this.state.cartItem;
      cartItem.items[
        this.state.selectedItem.product._id
      ].selectedQtyIndex = index;
      cartItem.items[
        this.state.selectedItem.product._id
      ].product.selectedQtyIndex = index;

      cartItem.items[ this.state.selectedItem.product._id].purchasedQuantity = purchasedQty[0].toString();
     
      setCart(cartItem);
      this.setState({cartItem},()=>{
    this.cartChange()
    this.orderCalculation()
      })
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

  onDropDownPress(item, index) {
    var serviceList = this.state.serviceList;
    item.service.selectedSizeIndex = item.selectSizeType || 0;
    serviceList[index] = item;
    var options = [];
    var type = this.getCurrrentStorePrice(item.service.price);
    type.map((t, index) => {
      console.log('This is type', {
        type: t.variance,
        price: t.maxPrice,
      });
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
        console.log(item, qty);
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
console.log("SELECTED ITEM",item)
    this.setState({options, selectedItem: item}, () => {
      this.actionSheetRef.current.setModalVisible();
   
    });
  }

  changeType(_item, selectedSlotIndex) {
    var cartItem = this.state.cartItem;
    var item = cartItem.items[_item.service._id];
    var priceDetail = this.getCurrrentStorePrice(item.service.price);
    var type = Object.keys(priceDetail)[selectedSlotIndex];
    console.log('ChangeType', _item.service._id);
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
    this.setState({alertVisible: false});
  }

  okButtonClick() {
    clearCart();
    this.setState({alertVisible: false}, () => {
      this.cartChange();
    });
  }

  afterSave() {
    this.getUserData();
  }

  onEditPress() {
    this.props.navigation.push('EditUser', {
      user: this.state.user,
      afterSave: this.afterSave.bind(this),
    });
  }

  renderServiceItem({item, index}) {
    // console.log('check service Item',item)
   
    let indexes=this.state.serviceList.findIndex((i)=>i.service._id===item.serviceId)
   let items =this.state.serviceList.filter(it=>it.service._id===item.serviceId)[0] 
if( items!==undefined)
{
    var price = this.getCurrrentStorePrice(items.service?.price);
    var type = Object.keys(price)[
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
            {marginTop: indexes == 0 ? 0 : 12},
          ]}>
          <View style={[styles.prdContainer]}>
            <View style={styles.imageCard}>
              <Image
                style={styles.prdImage}
                source={{uri: `${items.service?.image}`}}
              />
            </View>
            <View>
              <AppText fontType={SF_PRO_DISPLAY} style={styles.subItem}>
                {items.service?.serviceCategory}
              </AppText>
              <AppText
                fontType={SF_PRO_DISPLAY}
                style={[
                  styles.subItem,
                  {width: items.service?.serviceName >= 30 ? '85%' : undefined},
                ]}>
                {items.service?.serviceName}
              </AppText>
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
            <AppText
              fontType={SF_PRO_DISPLAY_SEMIBOLD}
              style={styles.offerPrice}>
              ₹{' '}
              {isBhkService
                ? price[type].discountedPrice
                : price[0].discountedPrice}
            </AppText>
            {isBhkService? price[type].discountedPrice ? (
              <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.price}>
                ₹ {price[type].maxPrice ? price[type].maxPrice : price[type]}
              </AppText>
            ) : price[0].discountedPrice > 0 ? (
              <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.price}>
                ₹ {price[0].maxPrice}
              </AppText>
            ) : null:null}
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
            {isBhkService ? null : (
              // <AppButton text="Book now" style={styles.bookButton} textStyle={styles.book} onPress={()=> {this.addToCart(item)}}/> :
              <View style={styles.addButtonContainer}>
                <AppButton
                  style={[styles.leftButton]}
                  textStyle={styles.btnAddSub}
                  text="-"
                  onPress={() => this.addSubItem(items,indexes, false)}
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
              <AppText
                style={styles.descriptionHeadingName}
                fontType={SF_PRO_DISPLAY_BOLD}>
                Checkout remarks
              </AppText>
              <AppText fontType={SF_PRO_DISPLAY} style={[styles.detailText]}>
                •{' '}
                {Platform.OS === 'ios'
                  ? items.service.checkoutRemarks.replace(/[\n]/g, `\r\n• `)
                  : items.service.checkoutRemarks.replace(/[\n]/g, `\r\n\n• `)}
              </AppText>
            </>
          ):null}
          {/* <AppText fontType={SF_PRO_DISPLAY} style={ styles.detailText }>• Complete inspection and servicing for all major/minor repairs</AppText>
            <AppText fontType={SF_PRO_DISPLAY} style={styles.detailText}>• Plumber | Electrician | Carpenter</AppText> */}
          <View style={[styles.divider2]} />
        </View>
      </>
    );
  }
  }
  renderServiceSlot({item, index}) {
    console.log('Slotitem', this.state.serviceList);
    console.log('SERVICES',item)
    return (
      <>
        {index === 0 ? <View style={styles.divider} /> : null}
        <View style={styles.shippmentContainer}>
          <AppText fontType={SF_PRO_DISPLAY_BOLD}>
            Shippment {index + 1}
          </AppText>
          <AppText fontType={SF_PRO_DISPLAY} style={[styles.subItem]}>
            Services:
          </AppText>
          {console.log("SERVICES",item.services)}
          {/* {item.services.map((its) => {
            return (
              <AppText
                fontType={SF_PRO_DISPLAY}
                style={[
                  styles.subItem,
                  {width: its.serviceName >= 30 ? '85%' : undefined},
                ]}>
                {its.serviceName}
              </AppText>
            );
          })} */}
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

  groceryItem({item, index}) {
    var isArray = Array.isArray(item.product.unitSellQuantity);
    console.log("ITEMSS",item)
    return (
      <View>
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
            {item.product.isFraction && isArray && item.product.unitSellQuantity.length > 1 ? (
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
              {this.state.outOfStock.includes(item.product._id.toString()) ?
                'Out of Stock':null}
            </AppText>
          </View>
        </View>
        <View style={styles.priceContainer}>
          {item.product.isFraction ? (
            <AppText
              fontType={SF_PRO_DISPLAY_SEMIBOLD}
              style={styles.offerPrice}>
              ₹{' '}
              {isArray
                ? priceFormat(
                    item.product.unitSellQuantity[item.selectedQtyIndex || 0] *
                      item.product.priceDiscounted,
                  )
                : priceFormat(
                    item.product.unitSellQuantity *
                      item.product.priceDiscounted,
                  )}
            </AppText>
          ) : (
            <AppText
              fontType={SF_PRO_DISPLAY_SEMIBOLD}
              style={styles.offerPrice}>
              ₹ {item.product.priceDiscounted}
            </AppText>
          )}
          {item.product.priceDiscount > 0 ? (
            item.product.isFraction ? (
              <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.price}>
                ₹{' '}
                {isArray
                  ? item.product.unitSellQuantity[item.selectedQtyIndex || 0] *
                    item.product.price
                  : item.product.unitSellQuantity * item.product.price}
              </AppText>
            ) : (
              <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.price}>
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
             disable= {this.state.outOfStock.includes(item.product._id.toString())?true:false}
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
              disable= {this.state.outOfStock.includes(item.product._id.toString())?true:false}
              text="+"
              onPress={() => this.addSubItem(item, index, true)}
            />
          </View>
        </View>
      </View>
    );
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
        console.log('expectedResponse from store is', response.data);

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
        console.log('expectedResponse from', response.data);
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

  render() {
    console.log('for filtering cart  Item', this.state.recommandItem);
  let groceryProductList=(this.state.groceryStoreProductList.map((item,index)=>{
    var isArray = Array.isArray(item.product.unitSellQuantity);
    console.log("ITEMSS",item)
    return (
      <View>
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
            {item.product.isFraction && isArray && item.product.unitSellQuantity.length > 1 ? (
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
              {this.state.outOfStock.includes(item.product._id.toString()) ?
                'Out of Stock':null}
            </AppText>
          </View>
        </View>
        <View style={styles.priceContainer}>
          {item.product.isFraction ? (
            <AppText
              fontType={SF_PRO_DISPLAY_SEMIBOLD}
              style={styles.offerPrice}>
              ₹{' '}
              {isArray
                ? priceFormat(
                    item.product.unitSellQuantity[item.selectedQtyIndex || 0] *
                      item.product.priceDiscounted,
                  )
                : priceFormat(
                    item.product.unitSellQuantity *
                      item.product.priceDiscounted,
                  )}
            </AppText>
          ) : (
            <AppText
              fontType={SF_PRO_DISPLAY_SEMIBOLD}
              style={styles.offerPrice}>
              ₹ {item.product.priceDiscounted}
            </AppText>
          )}
          {item.product.priceDiscount > 0 ? (
            item.product.isFraction ? (
              <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.price}>
                ₹{' '}
                {isArray
                  ? item.product.unitSellQuantity[item.selectedQtyIndex || 0] *
                    item.product.price
                  : item.product.unitSellQuantity * item.product.price}
              </AppText>
            ) : (
              <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.price}>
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
             disable= {this.state.outOfStock.includes(item.product._id.toString())?true:false}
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
              disable= {this.state.outOfStock.includes(item.product._id.toString())?true:false}
              text="+"
              onPress={() => this.addSubItem(item, index, true)}
            />
          </View>
        </View>
      </View>
    );
  }))
    let rightActions = [
      {
        type:
          this.state.serviceList &&
          this.state.serviceList.length == 0 &&
          this.state.grocerList.length == 0
            ? RightActionType.none
            : RightActionType.delete,
        onPress: this.clearCartPress.bind(this),
      },
    ];
    return (
      <MasterView>
        {console.log("PRODUCTCAr",this.state.groceryStoreProductList)}
        <Header
          title="Cart"
          headerTitle={styles.headerTitle}
          leftAction={LeftActionType.back}
          rightActions={rightActions}
          navigation={this.props.navigation}
        />
        <ScrollView>
          <View style={styles.mainContainer}>
            {this.state?.serviceList &&
            this.state?.serviceList?.length == 0 &&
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
                ) : (<>
                 
                    {/* <FlatList 
                                    contentContainerStyle={{ paddingBottom: HORIZONTALMARGIN }}
                                    data={ this.state.grocerList }
                                    renderItem={this.groceryItem}
                                    keyExtractor={item => item.product._id.toString()}
                                    ItemSeparatorComponent={() => <View style={styles.dividerGrocery} />}
                                /> */}
                    <View style={[styles.deliveryContainer]}>
                      <AppText
                        style={styles.deliveryDate}
                        fontType={SF_PRO_DISPLAY_BOLD}>
                      Shipment 1 of{' '}
                        {this.state.dc_productIds.length == 0 ? '1' : '2'}
                      </AppText>
                      <AppText style={[styles.deliveryDate, {color: 'green'}]}>
                        {
                         
                          this.state.regularProductsDeliveryTime
                        }
                      </AppText>
                    </View>
                    <View style={styles.subItemContainer}>
                    <FlatList
                      contentContainerStyle={{paddingBottom: HORIZONTALMARGIN}}
                      data={this.state.groceryStoreProductList}
                      extraData={this.state.reRender}
                      renderItem={this.groceryItem}
                      keyExtractor={(item) => item.product._id.toString()}
                      ItemSeparatorComponent={() => (
                        <View style={styles.dividerGrocery} />
                      )}
                    />
                   </View>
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
                          <AppText
                            style={[styles.deliveryDate, {color: 'green'}]}>
                            {
                              
                              this.state.dcProductDeliveryTime
                            }
                          </AppText>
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
                    ):null}
                 
                  
                    {this.state.outOfStockProduct?.length > 0 ? (
                     
                     <>
                        <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.dcProductText}>Out of Stock</AppText>
                        <View  style={styles.subItemContainer}>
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
                     
                    ):null}
                    
                 </>
                )}

                <>
                  {this.state.code == '' ? (
                    <TouchableOpacity
                      style={[styles.dateContainer, styles.couponContainer]}
                      onPress={() => this.state.isService? this.goCouponCode({place : 'services'}):this.goCouponCode()}>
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
                        Item total
                      </AppText>
                      {console.log(this.state.isService)}
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.prdText}>
                        ₹{' '}
                        {this.state.isService
                          ? Math.round(this.state.serviceItemTotal)
                          : Math.round(this.state.amountTotal)}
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
                    {!this.state.isService || this.state.serviceConvFee === 0 ? null : <View style={[styles.items, styles.marginTop8]}>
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
                      </View>}
                    {this.state.isService && this.state.serviceCouponDiscount > 0 ? (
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
                    {this.state.isService ? null : (
                      <View style={[styles.items, styles.marginTop8]}>
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={styles.prdText}>
                          Delivery Fee
                        </AppText>
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={[styles.prdText]}>
                          ₹ {this.state.deliveries}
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
                                this.state.deliveries -
                                this.state.discountTotal,
                            )}
                        {/*  {this.state.amountTotal}
                        {this.state.deliveries}
                        {this.state.discountTotal} */}
                      </AppText>
                    </View>
                  </View>
                </>
              </>
            )}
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
                {console.log("RERENDER",this.state.reRender)}
                {this.state.isMarketPlace ? (
                  <></>
                ) : (
                
                  <GroceryRecommended
                    data={this.state.recommandItem}
                    cartItem={this.state.cartItem}
                    handleReRender={this.handleReRender}
                  />
                )}
              </>
            )}
          </View>
        </ScrollView>
        {/* <View style={styles.snakbarContainer}>
                    <TouchableOpacity activeOpacity={TOUCHABLE_ACTIVE_OPACITY} style={styles.snakbarView} onPress={()=> this.goPayment()}>
                        <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.scankText}>2 items | ₹ 200</AppText>
                        <AppText fontType={SF_PRO_DISPLAY} style={styles.payText}>Select payment</AppText>
                        <AppIcon iconType={IconType.materialIcons} name="credit-card" size={24} color="white" />
                    </TouchableOpacity>
                </View> */}
                {console.log("OUTOFSTOCK#",this.state.outOfStockProduct)}
        {this.state.outOfDeliverableMsg ? (
          <PaymentSnakbar
            navigation={this.props.navigation}
            message="Select payment"
            icon="credit-card"
            onPress={() => {}}
            isPayment={true}
            outNo={this.state.outOfStockProduct|| []}
            deliveryCharges={this.state.deliveries}
            discountTotal={this.state.discountTotal}
            amountTotal ={this.state.isService ? this.state.serviceAmountToPay : this.state.amountTotal}
            outOfStockProductTotal={this.state.outOfStockProductTotal}
            isDisable={true}
            settingData={this.state.settings}
          />
        ) : (
          <PaymentSnakbar
            navigation={this.props.navigation}
            message="Select payment"
            icon="credit-card"
            outNo={this.state.outOfStockProduct || []}
            onPress={() => {
              // this.state.isMarketPlace
              //   ? this.marketPlaceOrderCalculation()
              //   :
              this.goPayment();
            }}
            isPayment={true}
            deliveryCharges={this.state.deliveries}
             amountTotal ={this.state.isService ? this.state.serviceAmountToPay : this.state.amountTotal}
            discountTotal={
              this.state.isService
                ? this.state.discountTotal + this.state.serviceCouponDiscount - this.state.serviceConvFee
                : this.state.isMarketPlace
                ? this.state.discountTotal + this.state.marketCouponDiscountAmt
                : this.state.discountTotal
            }
            outOfStockProductTotal={this.state.outOfStockProductTotal}
            isDisable={this.state.isPay}
            settingData={this.state.settings}
          />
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
          onRequestClose={() => {
            console.log('Modal has been closed.');
          }}>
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
              {/* ))} */}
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
          onRequestClose={() => {
            console.log('Modal has been closed.');
          }}>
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
          visible={this.state.outOfStockModal}
          onRequestClose={() => {
            console.log('Modal has been closed.');
          }}>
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
          onRequestClose={() => {
            console.log('Modal has been closed.');
          }}>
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
              <AppText
                fontType={SF_PRO_DISPLAY_SEMIBOLD}
                style={styles.outStockTitlt}>
                Not Deliverable
              </AppText>
              <AppText fontType={SF_PRO_DISPLAY} style={styles.outStockMsg}>
                {this.state.outOfDeliverableMsg}
              </AppText>
            </View>
          </View>
        </Modal>
        <CustomAlert
          isShow={this.state.alertVisible}
          title="Clear cart items?"
          description={`Do you want to clear cart?`}
          cancelButton="No"
          okButton="Yes"
          okButtonClick={this.okButtonClick.bind(this)}
          cancelButtonClick={this.cancelButtonClick.bind(this)}
        />
      </MasterView>
    );
  }
}
