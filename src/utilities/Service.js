import {Platform} from 'react-native';
import DeviceInfo from 'react-native-device-info';
import HttpUtility, {apiBaseUri} from './HttpUtility';

export default class Service {
  static postData = async (param, isCookie = false) => {
    let response = {};
    let url = `${apiBaseUri}`;
    await HttpUtility.postRequest(url, param, isCookie).then((responseData) => {
      response = responseData;
    });
    return response;
  };

  static mobileExist = async ({mobile}) => {
    let response = {};
    let param = {
      operation: 'isMobileExist',
      params: {mobile},
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static userLogin = async ({mobile, password, deviceToken}) => {
    let response = {};
    let param = {
      operation: 'loginUser',
      params: {
        mobile,
        password,
        deviceToken,
      },
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static userForgotEmail = async ({emailOrMobile}) => {
    let response = {};
    let param = {
      operation: 'userForgotPasswordEmail',
      params: {
        emailOrMobile,
      },
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        console.log('Email', responseData);
        response = responseData;
      },
    );
    return response;
  };

  static userResetPassword = async ({emailOrMobile, otp, password}) => {
    let response = {};
    let param = {
      operation: 'userForgotPasswordReset',
      params: {
        emailOrMobile,
        otp,
        password,
      },
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static updateUser = async ({
    name,
    email,
    mobile,
    communityId,
    addressFlat,
    addressWing,
  }) => {
    let response = {};
    let param = {
      operation: 'userProfileUpdate',
      params: {
        name,
        email,
        mobile,
        communityId,
        addressFlat,
        addressWing,
      },
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static loyaltyRequestMail = async ({
    name,
    emailId,
    mobile,
    community,
    tower,
    flat,
  }) => {
    let response = {};
    let param = {
      operation: 'loyaltyRequestMail',
      params: {
        name,
        emailId,
        mobile,
        community,
        tower,
        flat,
      },
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getUserDetail = async ({userId}) => {
    let response = {};
    let param = {
      operation: 'userDetail',
      params: {userId, isMobile: true},
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getUserOrders = async () => {
    let response = {};
    let param = {
      operation: 'orderListByUserOptimise',
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static publishBannerList = async (params) => {
    let response = {};
    let param = {
      operation: 'bannerListPublished',
      params,
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  //GET REWARDS

  static getRewards = async () => {
    let response = {};
    let param = {
      operation: 'getRewards',
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getServiceCart = async (params) => {
    let response = {};
    let param = {
      operation: 'getServiceCart',
      params,
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static homeDetail = async (communityId) => {
    let response = {};
    let param = {
      operation: 'homeSectionByCommunityCityId', //homepageSectionTile //homeSectionByCommunityCityId  //"homepageDetail" // homepageSectionTile //eventServiceList
      params: {
        isSubscribe: true,
        showRewardTile: true,
        communityId: communityId,
      },
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static popularProdcutList = async (item) => {
    let response = {};
    let param = {
      operation: 'listProductByTags',
      params: item,
    };
    await HttpUtility.postRequest(apiBaseUri, param, true)
      .then((responseData) => {
        response = responseData;
      })
      .catch((err) => {
        console.log('erroris', err);
      });
    return response;
  };

  static listAllProductByBrand = async (brand, storeId, search = '') => {
    let response = {};
    let param = {
      operation: 'listAllProductByBrand',
      params: {brand, storeId, search},
    };
    await HttpUtility.postRequest(apiBaseUri, param, true)
      .then((responseData) => {
        response = responseData;
      })
      .catch((err) => {
        console.log('listAllProductByBrandErrr', err);
      });
    return response;
  };

  static recommendProdcutList = async (item) => {
    let response = {};
    let param = {
      operation: 'listAllProductByTags',
      params: item,
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static recommendProdcutListLimited = async (item) => {
    let response = {};
    let param = {
      operation: 'listProductByTags',
      params: item,
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static subscribeProducts = async (item) => {
    let response = {};
    let param = {
      operation: 'getSubscribeProductByStoreId',
      params: item,
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static frequentProduct = async () => {
    let response = {};
    let param = {
      operation: 'frequentProduct',
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getSubscribeProductById = async (item) => {
    let response = {};
    let param = {
      operation: 'getSubscribeProductById',
      params: item,
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static setVacationBySubID = async (item) => {
    let response = {};
    let param = {
      operation: 'setVacationSubscribeProduct',
      params: item,
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static setVacationGlobal = async (item) => {
    let response = {};
    let param = {
      operation: 'setVacationSubscribeProductAll',
      params: item,
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static mySubscribedProducts = async (item) => {
    let response = {};
    let param = {
      operation: 'getSubscribeProductUser',
      params: item,
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getCartRecommendedProducts = async ({storeId}) => {
    let response = {};
    let param = {
      operation: 'cartRecommendedProducts',
      params: {storeId},
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getCatgories = async (filter) => {
    let response = {};
    let param = {
      operation: 'categoryList',
      params: {filter},
    };

    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getProdcuctByCategory = async (category, storeId, search) => {
    let response = {};
    let param = {
      operation: 'productListByCategory',
      params: {category, storeId, filter: {search}},
      // categorySearch : true
    };

    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getProdcuctByMasterCategory = async (category, storeId) => {
    let response = {};
    let param = {
      operation: 'getPopularProductsByCategory',
      params: {category, storeId},
      // categorySearch : true
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getProductListFeatured = async () => {
    let response = {};
    let param = {
      operation: 'productListFeatured',
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static fetchSearchNew = async (search, storeId) => {
    let response = {};
    let param = {
      operation: 'fetchSearchNew',
      params: {filter: {search}, storeId},
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getproductListPublished = async (search, storeId) => {
    let response = {};
    let param = {
      operation: 'productListPublished',
      params: {filter: {search}, storeId},
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  // events
  static getEventList = async () => {
    let response = {};
    let param = {
      operation: 'eventServiceList',
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  // event detail
  static getEventDetail = async ({eventId}) => {
    let response = {};
    let param = {
      operation: 'eventServiceDetail',
      params: {eventId},
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static registerEvent = async ({eventServiceId, amount, communityId}) => {
    let response = {};
    let param = {
      operation: 'createSingleEventOrders',
      params: {eventServiceId, amount, communityId},
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static eventAOrder = async ({eventServiceId, amount, communityId}) => {
    let response = {};
    let param = {
      operation: 'createSingleEventOrders',
      params: {eventServiceId, amount, communityId},
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static eventBOrder = async ({
    eventServiceId,
    amount,
    communityId,
    eventCategory,
    time_slot,
  }) => {
    let response = {};
    let param = {
      operation: 'createDriveEventOrders',
      params: {eventServiceId, amount, communityId, eventCategory, time_slot},
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );

    return response;
  };

  static eventPayment = async ({orderId, paymentType, onlinePaymentId}) => {
    let response = {};
    let param = {
      operation: 'eventOrderPayment',
      params: {orderId, paymentType, onlinePaymentId},
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );

    return response;
  };

  static orderList = async ({limit, upCommingDate, pastStartDate}) => {
    let response = {};
    let param = {
      operation: 'listByUserOptimise',
      params: {limit, upCommingDate, pastStartDate},
      // operation : "orderListByUser",
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static orderListV2 = async ({upCommingDate, pastStartDate}) => {
    let response = {};
    let param = {
      operation: 'listByUserOptimiseV2',
      params: {upCommingDate, pastStartDate},
      // operation : "orderListByUser",
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static orderListV3 = async ({upCommingDate, pastStartDate, type, limit}) => {
    let response = {};
    let param = {
      operation: 'listByUserOptimiseV3',
      params: {upCommingDate, pastStartDate, type, limit},
      // operation : "orderListByUser",
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  //service
  static getServicesListByCategory = async (id) => {
    let response = {};
    let param = {
      operation: 'serviceOrderFetch',
      params: {
        // categoryId: id,
      },
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  // get service detail
  static getSeviceDetail = async ({serviceId}) => {
    let response = {};
    let param = {
      operation: 'servicesDetail',
      params: {serviceId},
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getServiceSearch = async ({searchString}) => {
    let response = {};
    let param = {
      operation: 'searchServices',
      params: {
        searchString: searchString,
      },
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getPopularService = async () => {
    let response = {};
    let param = {
      operation: 'serviceListFeaturedNew',
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  // cart
  static getProductAvailability = async ({
    storeId,
    productIds,
    dc_productIds,
    type,
  }) => {
    let response = {};
    let param = {
      operation: 'productOutOfStock',
      params: {storeId, productIds, dc_productIds, type},
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );

    return response;
  };

  static getCouponList = async ({cartValue, marketPlace}) => {
    let response = {};
    let param = {
      operation: 'couponList',
      params: {cartValue, marketPlace},
    };
    console.log('APIIICOUPPP', param);
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getSubscriptionCouponList = async ({cartValue, cart}) => {
    let response = {};
    let param = {
      operation: 'subscriptionCouponList',
      params: {cartValue, cart},
    };
    console.log('APIIICOUPPP', param);
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getServiceCouponList = async ({cart, cartValue}) => {
    let response = {};
    let param = {
      operation: 'serviceCouponList',
      params: {cart, cartValue},
    };
    console.log('CPPPARAMS', param);
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static validationCoupon = async ({couponApply, cartValue}) => {
    let response = {};
    let param = {
      operation: 'applyCoupons',
      params: {
        couponApply,
        cartValue,
      },
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static createRelexOrderNew = async () => {
    let response = {};
    let param = {
      operation: 'createRelexOrderNew',
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getAllowedInfo = async () => {
    let param = {
      operation: 'fetchNiflrProfileCompletion',
    };

    return HttpUtility.postRequest(apiBaseUri, param, true).then(
      (response) => response,
    );
  };

  static getUserWallet = async () => {
    let response = {};
    let param = {
      operation: 'fetchWalletBalance',
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getordersCount = async () => {
    let response = {};
    let param = {
      operation: 'getordersCount',
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getUserLoyalityCash = async () => {
    let response = {};
    let param = {
      operation: 'fetchLoyalityCash',
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static listLoyaltyPoints = async ({page}) => {
    let response = {};
    let param = {
      operation: 'listLoyaltyPoints',
      params: {
        page,
      },
    };
    console.log('transssloyyyparam', param);
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getCountMySubscribe = async () => {
    let response = {};
    let param = {
      operation: 'getCountMySubscribe',
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getTransactionDetails = async (items) => {
    let response = {};
    let param = {
      operation: 'fetchWalletTransactions',
      params: items,
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static niflrUnlockMachine = async ({qrCode}) => {
    console.log('qrcodeis', qrCode);
    let response = {};
    let param = {
      operation: 'niflrUnlockMachine',
      params: {
        qrcode: qrCode,
      },
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static fetchNiflrLiveCart = async () => {
    let response = {};
    let param = {
      operation: 'niflrLiveCart',
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getSubOrderCalculation = async ({cart}) => {
    let response = {};
    let param = {
      operation: 'orderCalculationSubscribe',
      params: {cart},
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static subscriptionCouponValidate = async ({params}) => {
    let response = {};
    let param = {
      operation: 'subscriptionCouponValidate',
      params: params,
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getOrderCalculation = async ({cart}) => {
    let response = {};
    let param = {
      operation: 'orderCalculation',
      params: {cart},
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getVendorList = async () => {
    let response = {};
    let param = {
      operation: 'sellerListOnly',
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getServiceOrderCalculation = async ({
    services,
    loyaltyRedeem = false,
    couponCode,
  }) => {
    let response = {};
    let param = {
      operation: 'serviceOrderCalc',
      params: {services, loyaltyRedeem, couponCode},
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };
  static serviceOrderCancel = async ({orderId, cancelReason}) => {
    let response = {};
    let param = {
      operation: 'serviceOrderCancel',
      params: {
        refServiceOrderId: orderId,
        cancelNotes: cancelReason,
      },
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };
  static getCouponDiscountOfService = async (item) => {
    console.log('getCouponDiscountOfService', item);
    let response = {};
    let param = {
      operation: 'serviceOrderCoupon',
      params: item,
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getStatus = async () => {
    let response = {};
    let param = {
      operation: 'getStatus',
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static serviceById = async (serviceId) => {
    let response = {};
    let param = {
      operation: 'serviceById',
      params: {
        serviceId,
      },
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData.data;
      },
    );
    return response;
  };

  static orderCheckout = async ({cart}) => {
    // get order id
    let response = {};
    let param = {
      operation: 'orderCheckout',
      params: {cart},
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static subProductCheckout = async ({cart}) => {
    // get order id
    let response = {};
    let param = {
      operation: 'listSubscribeProductV2',
      params: {cart},
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static serviceOrderCheckout = async (services) => {
    // get order id
    let response = {};
    let param = {
      operation: 'serviceOrderCreate',
      params: services,
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static makePayment = async ({orderId, paymentType, onlinePaymentId}) => {
    let response = {};
    let param = {
      operation: 'orderMakePayment',
      params: {orderId, paymentType, onlinePaymentId},
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static marketPlaceWalletPayment = async ({
    orderId,
    paymentType,
    onlinePaymentId,
  }) => {
    let response = {};
    let param = {
      operation: 'marketPlaceWalletPayment',
      params: {orderId, paymentType, onlinePaymentId},
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static makePaymentWallet = async ({
    orderId,
    paymentType,
    onlinePaymentId,
  }) => {
    let response = {};
    let param = {
      operation: 'makePaymentWallet',
      params: {orderId, paymentType, onlinePaymentId},
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static createNiflrFund = async ({amount, method, paymentId}) => {
    let response = {};
    let param = {
      operation: 'createWalletFund',
      params: {amount, method, onlinePaymentId: paymentId},
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getTimeSlots = async (selectedDate) => {
    let response = {};
    let param = {
      operation: 'serviceSlots',
      params: {
        selectedDate: selectedDate,
      },
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static serviceMakePayment = async ({
    refServiceOrderId,
    paymentType,
    onlinePaymentId,
  }) => {
    let response = {};
    let param = {
      operation: 'serviceOrderPayment',
      params: {refServiceOrderId, paymentType, onlinePaymentId},
    };
    console.log('serviceMakePaymentSERRRR', param);
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static serviceOtherAction = async (data) => {
    let response = {};
    let param = {
      operation: 'serviceOtherActions',
      params: data,
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static simplPayment = async ({orderId, fingerprint}) => {
    let response = {};
    let param = {
      operation: 'orderSimplPay',
      params: {orderId, fingerprint},
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getCancelNotes = async ({type}) => {
    let response = {};
    let param = {
      operation: 'getCancelNotes',
      params: {type},
    };

    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static cancelOrder = async ({orderId, cancelReason}) => {
    let response = {};
    let param = {
      operation: 'orderCancel',
      params: {orderId, cancelNotes: cancelReason},
    };

    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static marketCancel = async ({orderId}) => {
    let response = {};
    let param = {
      operation: 'marketPlaceSellerOrderCancel',
      params: {orderId},
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };
  static emailSupport = async ({title, comment}) => {
    let response = {};
    let param = {
      operation: 'emailSupport',
      params: {comment, title},
    };
    console.log('emaillssuus', param);
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        console.log('Email Response', responseData);
        response = responseData;
      },
    );
    return response;
  };

  static productSuggestion = async ({comments}) => {
    let response = {};
    let param = {
      operation: 'productSuggestion',
      params: {comments},
    };
    console.log('productSuggestion', param);
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        console.log('productSuggestion Response', responseData);
        response = responseData;
      },
    );
    return response;
  };

  static faqList = async () => {
    let response = {};
    let param = {
      operation: 'faqList',
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static createTicket = async ({title, comments, orderId}) => {
    let response = {};
    let param = {
      operation: 'createTicket',
      params: {comments, title, orderId},
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        console.log('response', responseData);
        response = responseData;
      },
    );
    return response;
  };

  static getSettings = async () => {
    let response = {};
    let param = {
      operation: 'settingDetail',
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getRefferal = async () => {
    let response = {};
    let param = {
      operation: 'refferal',
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  // set simpl token
  static sendSimpleToken = async ({token}) => {
    let response = {};
    let param = {
      operation: 'userSimplSetToken',
      params: {token},
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static checkAppUpdate = async ({userData}) => {
    let response = {};
    var sdkVersion = 0;
    await DeviceInfo.getPreviewSdkInt().then((previewSdkInt) => {
      sdkVersion = previewSdkInt;
    });
    let param = {
      operation: 'appUpdate',
      params: {
        androidOs: Platform.OS == 'android' ? true : false,
        iosOs: Platform.OS == 'ios' ? true : false,
        version: parseInt(DeviceInfo.getVersion()),
        deviceDetails: {
          SDK: sdkVersion,
          model: DeviceInfo.getDeviceId(), //DeviceInfo.getModel(),//  DeviceInfo.getDeviceId()
          brand: DeviceInfo.getBrand(),
          appBuildNo: DeviceInfo.getBuildNumber(),
          appVersionName: DeviceInfo.getVersion(), //DeviceInfo.getReadableVersion(),
        },
        userData,
      },
    };
    console.log('APPVERSIONS', param);
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getMasterCategory = async ({masterCategoryId}) => {
    let response = {};
    let param = {
      operation: 'listByMasterCategory',
      params: {masterCategoryId},
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getAllMasterCategory = async () => {
    let response = {};
    let param = {
      operation: 'masterCategoryListAll',
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static refreshDeviceToken = async (params) => {
    let response = {};
    let param = {
      operation: 'refreshDeviceToken',
      params,
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getOrderStatusTopBar = async () => {
    let response = {};
    let param = {
      operation: 'headerStatus',
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getRewardsStatusTopBar = async () => {
    let response = {};
    let param = {
      operation: 'couponHeaderNotification',
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getProductDetail = async ({productId}) => {
    let response = {};
    let param = {
      operation: 'productDetail',
      params: {productId},
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getCommunityDeliverable = async ({communityId}) => {
    let response = {};
    let param = {
      operation: 'isCommunityDeliverable',
      params: {communityId},
    };

    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static serviceCategoryListParent = async () => {
    let response = {};
    let param = {
      operation: 'serviceMasterFetch',
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getServiceCategoryListByParent = async (parentId) => {
    let response = {};
    let param = {
      operation: 'serviceCategoryFetch',
      params: {parentId},
    };

    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getServicesListPublishedByCategory = async (serviceCategoryId) => {
    let response = {};
    let param = {
      operation: 'serviceListFetch',
      params: {serviceCategoryId},
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static serviceCategoryListParent = async () => {
    let response = {};
    let param = {
      operation: 'serviceMasterFetch',
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getVendorAndSuggestion = async () => {
    let response = {};
    let param = {
      operation: 'sellerListAll',
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static allProductsOfVendor = async (id) => {
    let response = {};
    let param = {
      operation: 'marketplaceSellerListProduct',
      params: {
        vendorId: `${id}`,
      },
    };

    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static marketPlaceOrderCalc = async (item) => {
    let response = {};
    let param = {
      operation: 'marketplaceSellerOrderCalculation',
      params: item,
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static marketCouponApi = async (item) => {
    let response = {};
    let param = {
      operation: 'marketplaceSellerOrderCoupon',
      params: item,
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getExpectedDelivery = async (item) => {
    let response = {};
    let param = {
      operation: 'getOrderExpectedDelivery',
      params: item,
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static marketOrderCheckout = async (cart) => {
    // get order id
    let response = {};
    let param = {
      operation: 'marketplaceSellerOrderCheckout',
      params: cart,
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };
  static reOrderProduct = async (cart) => {
    // get order id
    let response = {};
    let param = {
      operation: 'listProductAllTypes',
      params: cart,
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        console.log('reOrder##', responseData);
        response = responseData;
      },
    );
    return response;
  };

  static marketOrderMakePayment = async ({
    orderId,
    paymentType,
    onlinePaymentId,
  }) => {
    let response = {};
    let param = {
      operation: 'marketPlaceSellerPayment',
      params: {orderId, paymentType, onlinePaymentId},
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getSalesByTags = async (item) => {
    let response = {};
    let param = {
      operation: 'listProductByTags',
      params: item,
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getAllSalesByTags = async (item) => {
    let response = {};
    let param = {
      operation: 'listAllProductByTags',
      params: item,
    };
    console.log('param is:', param);
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        console.log('response:', responseData);
        response = responseData;
      },
    );
    return response;
  };

  static editMainSubscription = async (item) => {
    let response = {};
    let param = {
      operation: 'editSubscribeProduct',
      params: item,
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static cancelMainSub = async (item) => {
    let response = {};
    let param = {
      operation: 'cancelSubscription',
      params: item,
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  //SUBMITING FEEDBACK
  static submitFeedback = async (params) => {
    let response = {};
    let param = {
      operation: 'customerFeedback',
      params,
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static isProductSubscribeable = async (productId) => {
    let response = {};
    let param = {
      operation: 'isProductSubscribeable',
      params: {productId},
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static cancelSheduledOrder = async (item) => {
    let response = {};
    let param = {
      operation: 'cancelSubscribeOrder',
      params: item,
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static editSheduledOrder = async (item) => {
    let response = {};
    let param = {
      operation: 'editScheduledOrderV2',
      params: item,
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getTimeSlotsForSubProducts = async (item) => {
    let response = {};
    let param = {
      operation: 'getTimeSelect',
      params: item,
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getDeliveriesForSubProducts = async (item) => {
    let response = {};
    let param = {
      operation: 'getListofDaysAv',
      params: item,
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getPopularListServices = async (item) => {
    let response = {};
    let param = {
      operation: 'popularServices',
      params: item,
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static getAllNiflrOrders = async (items) => {
    let response = {};
    let param = {
      operation: 'fetchAllNiflrOrders',
      params: items,
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };

  static oldServiceOrders = async () => {
    let response = {};
    let param = {
      operation: 'homeServiceAppList',
    };
    await HttpUtility.postRequest(apiBaseUri, param, true).then(
      (responseData) => {
        response = responseData;
      },
    );
    return response;
  };
}

export const enums = {
  statusEnum: Object.freeze({
    1: 'Under Process',
    2: 'Partner Assigned',
    3: 'Completed',
    4: 'Cancelled',
  }),
  slotEnum: Object.freeze({
    1: '9am - 12pm',
    2: '12pm - 3pm',
    3: '3pm - 6pm',
    4: '6pm - 8pm',
  }),
  servicesEnum: Object.freeze({Pending: 1, Completed: 2, Canceled: 3}),
};
