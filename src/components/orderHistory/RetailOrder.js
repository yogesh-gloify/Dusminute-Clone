import React, {Component} from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Modal,
  DeviceEventEmitter,
  AppState,
  Image,
  Text,
  Platform,
  RefreshControl,
} from 'react-native';
import {
  MasterView,
  Header,
  AppText,
  AppButton,
  AppIcon,
  IconType,
  Progressbar,
  logEvent,
  ANALYTICS,
  COMMUNITY_CHANGE,
  CustomAlert,
  CART_CHANGE,
  LeftActionType,
  RightActionType,
} from '../shared';
import styles from './style';
import {
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY,
  SF_PRO_DISPLAY_SEMIBOLD,
  HORIZONTALMARGIN,
  SF_PRO_DISPLAY_MEDIUM,
  SECONDRY_COLOR,
  PRODUC_COLOR,
  PRIMARY_COLOR,
  TOUCHABLE_ACTIVE_OPACITY,
  YELLOW_COLOR,
} from '../shared/AppTheme';
import {
  getUser,
  setUser,
  clearAsync,
  setCart,
} from '../../utilities/AppStorage';
import Service, {enums} from '../../utilities/Service';
import Slider from 'react-native-slider';
import moment from 'moment';
import HelpCenter from '../../images/helpcenter.svg';
import SubIcon from '../../images/icons/sub.svg';
import WalletIcon from '../../images/icons/wallet.svg';
import Refer from '../../images/refer.svg';
import Collapsible from 'react-native-collapsible';
import style from '../shared/header/style';
import normalize from '../shared/Normalize';
import withContext from '../hocs/withContext';

var displayProduct = 2;
var pageProps = {};

const getKeyByStatus = (status) => {
  if (status === 'under process') return 1;
  else if (status === 'out for delivery') return 2;
  else if (status === 'pending') return 3;
  else if (status === 'completed') return 4;
  else if (status === 'cancelled') return 5;
};

const getValueByKeyOrder = (status) => {
  if (status === 1) return 'Under Process';
  else if (status === 2) return 'Out for delivery';
  else if (status === 3) return 'Pending';
  else if (status === 4) return 'Completed';
  else if (status === 5) return 'Cancelled';
};
const getCancelColorByStatus = (status) => {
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
};

const retailPayload = {
  orderType: 'retail',
  isDelivered: false,
  isCancelled: false,
  isPublished: true,
  isDeleted: false,
  refundValue: 0,
  refundStatus: 0,
  _id: '62795ad487c0b76895dc0b73',
  id: '3IG5IMF3',
  userId: '627284944938181584c843a8',
  communityId: 37,
  type: 'oneTime',
  amount: 61,
  discount: 6,
  amountTotal: 55,
  itemsCount: 3,
  cartrequest: {
    orderType: 'oneTime',
    items: {
      702298: {
        product: {
          _id: 702298,
          image:
            'https://dusminutefilestore.s3.ap-south-1.amazonaws.com/FinalImages/702298.jpg',
          gallery: [],
          canSubscribe: false,
          isFeatured: false,
          isPublished: true,
          isDeleted: false,
          isFraction: true,
          parentCategory: 'FRUITS & VEGETABLES',
          category: 'FRESH VEGETABLES',
          name: 'ONION',
          slug: 'onion',
          brand: 'DM',
          description: 'ONION',
          unit: '500 G',
          vendorId: '5c3f9a7bd22061002f0d31f4',
          sortEquation: 0.994623656,
          unitSellQuantity: 0.5,
          buyCount: 597,
          trueProduct: false,
          procurement: false,
          price: 28,
          priceDiscount: 0,
          priceDiscounted: 28,
          quantity: 62.998000000000005,
          productDetail: [
            {
              storeId: 37,
              price: 28,
              discountPrice: 0,
              sellingPrice: 28,
            },
            {
              storeId: 1099,
              price: 28,
              discountPrice: 0,
              sellingPrice: 28,
            },
          ],
          totalAmount: 14,
          quantityCount: 0.5,
        },
        selectedQtyIndex: 0,
        purchasedQuantity: 1,
        count: 1,
        frequency: 'daily',
        frequencyDays: ['monday'],
        out_of_stock: false,
      },
      702303: {
        product: {
          _id: 702303,
          image:
            'https://dusminutefilestore.s3.ap-south-1.amazonaws.com/FinalImages/702303.jpg',
          gallery: [],
          canSubscribe: false,
          isFeatured: false,
          isPublished: true,
          isDeleted: false,
          isFraction: true,
          parentCategory: 'FRUITS & VEGETABLES',
          category: 'FRESH VEGETABLES',
          name: 'POTATO',
          slug: 'potato',
          brand: 'DM',
          description: 'POTATO',
          unit: '500 G',
          vendorId: '5c3f9a7bd22061002f0d31f4',
          sortEquation: 0.983870968,
          unitSellQuantity: 0.5,
          buyCount: 377,
          trueProduct: false,
          procurement: false,
          price: 40,
          priceDiscount: 5,
          priceDiscounted: 35,
          quantity: 40.878,
          productDetail: [
            {
              storeId: 37,
              price: 40,
              discountPrice: 5,
              sellingPrice: 35,
            },
            {
              storeId: 1099,
              price: 40,
              discountPrice: 5,
              sellingPrice: 35,
            },
          ],
          totalAmount: 17.5,
          quantityCount: 0.5,
        },
        selectedQtyIndex: 0,
        purchasedQuantity: 1,
        count: 1,
        frequency: 'daily',
        frequencyDays: ['monday'],
        out_of_stock: false,
      },
      702886: {
        product: {
          _id: 702886,
          image:
            'https://dusminutefilestore.s3.ap-south-1.amazonaws.com/83a76923e2826c255cd81ea89543029f.jpg',
          gallery: [],
          canSubscribe: false,
          isFeatured: false,
          isPublished: true,
          isDeleted: false,
          isFraction: true,
          parentCategory: 'FRUITS & VEGETABLES',
          category: 'FRESH VEGETABLES',
          name: 'TOMATO LOCAL',
          slug: 'tomato-local',
          brand: 'DM',
          description: 'TOMATO LOCAL',
          unit: '500 G',
          vendorId: '5c3f9a7bd22061002f0d31f4',
          sortEquation: 0.962365591,
          unitSellQuantity: 0.5,
          buyCount: 272,
          trueProduct: false,
          procurement: false,
          price: 65,
          priceDiscount: 6,
          priceDiscounted: 59,
          quantity: 10.158,
          productDetail: [
            {
              storeId: 37,
              price: 65,
              discountPrice: 6,
              sellingPrice: 59,
            },
            {
              storeId: 1099,
              price: 65,
              discountPrice: 6,
              sellingPrice: 59,
            },
          ],
          totalAmount: 29.5,
          quantityCount: 0.5,
        },
        selectedQtyIndex: 0,
        purchasedQuantity: 1,
        count: 1,
        frequency: 'daily',
        frequencyDays: ['monday'],
        out_of_stock: false,
      },
    },
    countTotal: 3,
    amountTotalWeekly: 0,
    deliveries: 0,
    deliveryDates: [],
    deliveryCharges: 0,
    couponDiscount: 6,
    couponName: 'DIWALI',
    total: 61,
    couponMessage: {
      success: true,
      message: 'Coupon Applied',
      data: [
        {
          personalishedList: [],
          tags: [],
          _id: '5fadd38b69daae8b82d2b79b',
          couponName: 'DIWALI',
          description:
            'Get FLAT 10% off (Up to Rs. 75) on your order with Dusminute. Applicable for all users on the minimum purchase value of Rs.750. Applicable once per User.',
          discount: '10',
          discountType: 'percentage',
          isActive: true,
          minimumValue: 10,
          usedLimit: 1,
          userType: 'allUser',
          totalUsage: 5,
          createdAt: '2020-06-16T07:27:38.167Z',
          updatedAt: '2022-04-26T13:42:59.873Z',
          uptoLimit: 75,
          expireDate: '2022-11-15T18:30:00.000Z',
          __v: 0,
          notes: 'This coupon expires on 15th Nov',
        },
      ],
    },
    amountTotal: 55,
    nonPerishable: {
      isCancelled: false,
      isDelivered: false,
      cartItem: [
        {
          _id: 702298,
          image:
            'https://dusminutefilestore.s3.ap-south-1.amazonaws.com/FinalImages/702298.jpg',
          gallery: [],
          canSubscribe: false,
          isFeatured: false,
          isPublished: true,
          isDeleted: false,
          isFraction: true,
          parentCategory: 'FRUITS & VEGETABLES',
          category: 'FRESH VEGETABLES',
          name: 'ONION',
          slug: 'onion',
          brand: 'DM',
          description: 'ONION',
          unit: '500 G',
          vendorId: '5c3f9a7bd22061002f0d31f4',
          sortEquation: 0.994623656,
          unitSellQuantity: 0.5,
          buyCount: 597,
          trueProduct: false,
          procurement: false,
          price: 28,
          priceDiscount: 0,
          priceDiscounted: 28,
          quantity: 62.998000000000005,
          productDetail: [
            {
              storeId: 37,
              price: 28,
              discountPrice: 0,
              sellingPrice: 28,
            },
            {
              storeId: 1099,
              price: 28,
              discountPrice: 0,
              sellingPrice: 28,
            },
          ],
          totalAmount: 14,
          quantityCount: 0.5,
          count: 1,
          status: 'Under Process',
        },
        {
          _id: 702303,
          image:
            'https://dusminutefilestore.s3.ap-south-1.amazonaws.com/FinalImages/702303.jpg',
          gallery: [],
          canSubscribe: false,
          isFeatured: false,
          isPublished: true,
          isDeleted: false,
          isFraction: true,
          parentCategory: 'FRUITS & VEGETABLES',
          category: 'FRESH VEGETABLES',
          name: 'POTATO',
          slug: 'potato',
          brand: 'DM',
          description: 'POTATO',
          unit: '500 G',
          vendorId: '5c3f9a7bd22061002f0d31f4',
          sortEquation: 0.983870968,
          unitSellQuantity: 0.5,
          buyCount: 377,
          trueProduct: false,
          procurement: false,
          price: 40,
          priceDiscount: 5,
          priceDiscounted: 35,
          quantity: 40.878,
          productDetail: [
            {
              storeId: 37,
              price: 40,
              discountPrice: 5,
              sellingPrice: 35,
            },
            {
              storeId: 1099,
              price: 40,
              discountPrice: 5,
              sellingPrice: 35,
            },
          ],
          totalAmount: 17.5,
          quantityCount: 0.5,
          count: 1,
          status: 'Under Process',
        },
        {
          _id: 702886,
          image:
            'https://dusminutefilestore.s3.ap-south-1.amazonaws.com/83a76923e2826c255cd81ea89543029f.jpg',
          gallery: [],
          canSubscribe: false,
          isFeatured: false,
          isPublished: true,
          isDeleted: false,
          isFraction: true,
          parentCategory: 'FRUITS & VEGETABLES',
          category: 'FRESH VEGETABLES',
          name: 'TOMATO LOCAL',
          slug: 'tomato-local',
          brand: 'DM',
          description: 'TOMATO LOCAL',
          unit: '500 G',
          vendorId: '5c3f9a7bd22061002f0d31f4',
          sortEquation: 0.962365591,
          unitSellQuantity: 0.5,
          buyCount: 272,
          trueProduct: false,
          procurement: false,
          price: 65,
          priceDiscount: 6,
          priceDiscounted: 59,
          quantity: 10.158,
          productDetail: [
            {
              storeId: 37,
              price: 65,
              discountPrice: 6,
              sellingPrice: 59,
            },
            {
              storeId: 1099,
              price: 65,
              discountPrice: 6,
              sellingPrice: 59,
            },
          ],
          totalAmount: 29.5,
          quantityCount: 0.5,
          count: 1,
          status: 'Under Process',
        },
      ],
      invoiceAmount: '0',
      isPaid: false,
      _id: '62795ad487c0b7e478dc0b78',
      perishable: false,
      nonPerishable: true,
      orderId: '62795ad487c0b76895dc0b73',
      id: '3IG5IMF3',
      orderStatus: 'Under Process',
      isPublished: true,
      userId: '627284944938181584c843a8',
      communityId: 37,
      totalShipmentAmount: 61,
      wondersoftStatus: [],
      createdAt: '2022-05-09T18:17:56.472Z',
      updatedAt: '2022-05-09T18:17:58.814Z',
      __v: 0,
      shipmentDeliveryDate: '2022-05-10T04:30:00.000+00:00',
    },
  },
  shippingCommunity: 'Adarsh Palm Retreat Villas',
  shippingWing: '249',
  shippingFlat: 'PHASE 2',
  shippingAddress: 'Adarsh Palm Retreat Villas, PHASE 2 249',
  createdAt: '2022-05-09T18:17:56.413Z',
  updatedAt: '2022-05-09T18:17:58.816Z',
  __v: 0,
  nonPerishableId: {
    isCancelled: false,
    isDelivered: false,
    cartItem: [
      {
        _id: 702298,
        image:
          'https://dusminutefilestore.s3.ap-south-1.amazonaws.com/FinalImages/702298.jpg',
        gallery: [],
        canSubscribe: false,
        isFeatured: false,
        isPublished: true,
        isDeleted: false,
        isFraction: true,
        parentCategory: 'FRUITS & VEGETABLES',
        category: 'FRESH VEGETABLES',
        name: 'ONION',
        slug: 'onion',
        brand: 'DM',
        description: 'ONION',
        unit: '500 G',
        vendorId: '5c3f9a7bd22061002f0d31f4',
        sortEquation: 0.994623656,
        unitSellQuantity: 0.5,
        buyCount: 597,
        trueProduct: false,
        procurement: false,
        price: 28,
        priceDiscount: 0,
        priceDiscounted: 28,
        quantity: 62.998000000000005,
        productDetail: [
          {
            storeId: 37,
            price: 28,
            discountPrice: 0,
            sellingPrice: 28,
          },
          {
            storeId: 1099,
            price: 28,
            discountPrice: 0,
            sellingPrice: 28,
          },
        ],
        totalAmount: 14,
        quantityCount: 0.5,
        count: 1,
      },
      {
        _id: 702303,
        image:
          'https://dusminutefilestore.s3.ap-south-1.amazonaws.com/FinalImages/702303.jpg',
        gallery: [],
        canSubscribe: false,
        isFeatured: false,
        isPublished: true,
        isDeleted: false,
        isFraction: true,
        parentCategory: 'FRUITS & VEGETABLES',
        category: 'FRESH VEGETABLES',
        name: 'POTATO',
        slug: 'potato',
        brand: 'DM',
        description: 'POTATO',
        unit: '500 G',
        vendorId: '5c3f9a7bd22061002f0d31f4',
        sortEquation: 0.983870968,
        unitSellQuantity: 0.5,
        buyCount: 377,
        trueProduct: false,
        procurement: false,
        price: 40,
        priceDiscount: 5,
        priceDiscounted: 35,
        quantity: 40.878,
        productDetail: [
          {
            storeId: 37,
            price: 40,
            discountPrice: 5,
            sellingPrice: 35,
          },
          {
            storeId: 1099,
            price: 40,
            discountPrice: 5,
            sellingPrice: 35,
          },
        ],
        totalAmount: 17.5,
        quantityCount: 0.5,
        count: 1,
      },
      {
        _id: 702886,
        image:
          'https://dusminutefilestore.s3.ap-south-1.amazonaws.com/83a76923e2826c255cd81ea89543029f.jpg',
        gallery: [],
        canSubscribe: false,
        isFeatured: false,
        isPublished: true,
        isDeleted: false,
        isFraction: true,
        parentCategory: 'FRUITS & VEGETABLES',
        category: 'FRESH VEGETABLES',
        name: 'TOMATO LOCAL',
        slug: 'tomato-local',
        brand: 'DM',
        description: 'TOMATO LOCAL',
        unit: '500 G',
        vendorId: '5c3f9a7bd22061002f0d31f4',
        sortEquation: 0.962365591,
        unitSellQuantity: 0.5,
        buyCount: 272,
        trueProduct: false,
        procurement: false,
        price: 65,
        priceDiscount: 6,
        priceDiscounted: 59,
        quantity: 10.158,
        productDetail: [
          {
            storeId: 37,
            price: 65,
            discountPrice: 6,
            sellingPrice: 59,
          },
          {
            storeId: 1099,
            price: 65,
            discountPrice: 6,
            sellingPrice: 59,
          },
        ],
        totalAmount: 29.5,
        quantityCount: 0.5,
        count: 1,
      },
    ],
    invoiceAmount: '0',
    isPaid: false,
    _id: '62795ad487c0b7e478dc0b78',
    perishable: false,
    nonPerishable: true,
    orderId: '62795ad487c0b76895dc0b73',
    id: '3IG5IMF3',
    orderStatus: 'Under Process',
    isPublished: true,
    userId: '627284944938181584c843a8',
    communityId: 37,
    totalShipmentAmount: 61,
    wondersoftStatus: [],
    createdAt: '2022-05-09T18:17:56.472Z',
    updatedAt: '2022-05-09T18:17:58.814Z',
    __v: 0,
    shipmentDeliveryDate: '2022-05-10T04:30:00.000+00:00',
  },
  paymentId: {
    _id: '62795ad687c0b71435dc0b7c',
    userId: '627284944938181584c843a8',
    amount: 55,
    type: 'wallet',
    status: 'pending',
    note: 'Make payment for order #3IG5IMF3',
    createdAt: '2022-05-09T18:17:58.803Z',
    updatedAt: '2022-05-09T18:17:58.803Z',
    __v: 0,
  },
  isOpen: false,
};

const RetailOrder = () => {
  if (retailPayload.orderType === 'retail') {
    var perishability =
      retailPayload.nonPerishableId && retailPayload.perishableId
        ? 'Both'
        : retailPayload.nonPerishableId
        ? 'nonPerishableId'
        : 'perishableId';
    var cartPerishability =
      retailPayload.nonPerishableId && retailPayload.perishableId
        ? 'Both'
        : retailPayload.nonPerishableId
        ? 'nonPerishable'
        : 'perishable';

    if (perishability === 'Both') {
      let statusArr = [];

      statusArr.push(
        getKeyByStatus(
          retailPayload['nonPerishableId'].orderStatus.toLowerCase(),
        ),
      );
      statusArr.push(
        getKeyByStatus(retailPayload['perishableId'].orderStatus.toLowerCase()),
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
                #{retailPayload.id}
              </AppText>
            </AppText>

            <AppText
              fontType={SF_PRO_DISPLAY_MEDIUM}
              style={styles.orderStatus}>
              {getValueByKeyOrder(finalStatus).toLowerCase() === 'cancelled' ? (
                <AppText
                  style={{...styles.orderStatus, color: '#D3455B'}}
                  fontType={SF_PRO_DISPLAY_MEDIUM}>
                  {getValueByKeyOrder(finalStatus)}
                </AppText>
              ) : (
                <AppText
                  style={styles.orderStatus}
                  fontType={SF_PRO_DISPLAY_MEDIUM}>
                  {getValueByKeyOrder(finalStatus)}
                </AppText>
              )}
            </AppText>
          </View>
          <View style={[styles.orderStatusContainer]}>
            <View>
              {getValueByKeyOrder(finalStatus).toLowerCase() !== 'cancelled' ? (
                <AppText fontType={SF_PRO_DISPLAY} style={styles.ordered}>
                  Ordered
                </AppText>
              ) : null}
            </View>
            <View style={[styles.statusOrderSlideCenterContainer]}>
              {getValueByKeyOrder(finalStatus).toLowerCase() === 'cancelled' ? (
                <></>
              ) : (
                <Slider
                  style={{width: '90%', height: 10, marginHorizontal: '5%'}}
                  minimumValue={0}
                  // {"1": "Under Process", "2": "Partner Assigned", "3": "Completed", "4": "Canceled"}
                  value={
                    // retailPayload['nonPerishableId'].orderStatus.toLowerCase() ===
                    // 'under process'
                    //   ? 1
                    //   : retailPayload[
                    //       'nonPerishableId'
                    //     ].orderStatus.toLowerCase() === 'completed'
                    //   ? 2
                    //   : 1
                    getValueByKeyOrder(finalStatus).toLowerCase() ===
                    'under process'
                      ? 1
                      : getValueByKeyOrder(finalStatus).toLowerCase() ===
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
              {getValueByKeyOrder(finalStatus).toLowerCase() !== 'cancelled' ? (
                <AppText fontType={SF_PRO_DISPLAY} style={styles.ordered}>
                  Expected
                </AppText>
              ) : null}
            </View>
          </View>

          {retailPayload.isDelivered || retailPayload.isCancelled ? (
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
                  {moment(retailPayload.createdAt).format('DD MMM, hh:mm a')}
                </AppText>
              </View>

              <View style={styles.rightContainer}>
                <AppText fontType={SF_PRO_DISPLAY} style={{fontSize: 13.5}}>
                  on{' '}
                  <AppText style={{fontSize: 14}}>
                    {moment(
                      retailPayload['nonPerishableId'].shipmentDeliveryDate,
                    ).format('DD MMM, hh:mm a') === 'Invalid date'
                      ? retailPayload['nonPerishableId'].shipmentDeliveryDate
                      : moment(
                          retailPayload['nonPerishableId'].shipmentDeliveryDate,
                        )
                          .format('DD MMM, hh:mm a')
                          .substr(0, 6)}
                  </AppText>
                </AppText>
                <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                  {moment(
                    retailPayload['nonPerishableId'].shipmentDeliveryDate,
                  ).format('DD MMM, hh:mm a') === 'Invalid date'
                    ? retailPayload['nonPerishableId'].shipmentDeliveryDate
                    : moment(
                        retailPayload['nonPerishableId'].shipmentDeliveryDate,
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
                  {moment(retailPayload.createdAt).format('DD MMM, hh:mm a')}
                </AppText>
              </View>

              <View style={styles.rightContainer}>
                <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                  {moment(
                    retailPayload['perishableId'].shipmentDeliveryDate,
                  ).format('DD MMM, hh:mm a') === 'Invalid date'
                    ? retailPayload['perishableId'].shipmentDeliveryDate
                    : moment(
                        retailPayload['perishableId'].shipmentDeliveryDate,
                      ).format('DD MMM, hh:mm a')}
                </AppText>
              </View>
            </View>
          )}
          <View style={styles.divider} />
          {!retailPayload.isOpen ? (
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
                      {retailPayload['nonPerishableId'].cartretailPayload
                        .length +
                        retailPayload['perishableId'].cartretailPayload.length}
                    </AppText>
                  </View>
                </View>
                <View style={styles.rightContainer2}>
                  <AppText fontType={SF_PRO_DISPLAY} style={{fontSize: 16}}>
                    Rs. {retailPayload.amountTotal}
                  </AppText>
                  {retailPayload.isCancelled ? (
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
                // onPress={() => {
                //   onOtherPress(item, index);
                // }}
                >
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
              </View>
            </View>
          ) : null}
          {true ? (
            <View style={{...styles.progrssBar, backgroundColor: 'tranparent'}}>
              <Progressbar color={PRIMARY_COLOR} size="small" />
            </View>
          ) : (
            <Collapsible collapsed={!retailPayload.isOpen}>
              <View style={styles.orderItemList}>
                {retailPayload.cartrequest &&
                  retailPayload.cartrequest['nonPerishable'] && (
                    <View style={styles.shipmentContainer}>
                      <AppText
                        style={[
                          styles.orderStatusContainer,
                          {marginTop: 0, paddingHorizontal: 0},
                        ]}
                        fontType={SF_PRO_DISPLAY}>
                        {/* Shipment 1 of {retailPayload.nonPerishableId && !retailPayload.perishableId ? '1' : '2'} */}
                        Shipment 1 of 2
                      </AppText>

                      {retailPayload.isCancelled ? (
                        <AppText
                          style={[
                            styles.orderStatusContainer,
                            {marginTop: 0, paddingHorizontal: 0},
                          ]}
                          // style={{...styles.orderStatus, color: '#D3455B'}}
                          fontType={SF_PRO_DISPLAY_MEDIUM}>
                          {retailPayload['nonPerishableId'].orderStatus}
                        </AppText>
                      ) : retailPayload.isDelivered ? (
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
                          {retailPayload['nonPerishableId'].orderStatus}
                          {'\n'}
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={styles.date}>
                            {moment(
                              retailPayload[perishability]
                                ?.shipmentDeliveryDate,
                            ).format('DD MMM, hh:mm a') === 'Invalid date'
                              ? retailPayload[perishability]
                                  ?.shipmentDeliveryDate
                              : moment(
                                  retailPayload[perishability]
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
                          {retailPayload['nonPerishableId'].orderStatus}
                          {'\n'}
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={styles.date}>
                            {moment(
                              retailPayload['nonPerishableId']
                                .shipmentDeliveryDate,
                            ).format('DD MMM, hh:mm a') === 'Invalid date'
                              ? retailPayload['nonPerishableId']
                                  .shipmentDeliveryDate
                              : moment(
                                  retailPayload['nonPerishableId']
                                    .shipmentDeliveryDate,
                                ).format('DD MMM, hh:mm a')}
                          </AppText>
                        </AppText>
                      )}
                    </View>
                  )}

                <View>
                  {retailPayload.cartrequest[
                    'nonPerishable'
                  ].cartretailPayload.map((prd, index) => {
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
                        {retailPayload.isCancelled ? (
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
                        ) : prd.status.toLowerCase() === 'out for delivery' ||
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
                  })}
                  <View style={styles.divider} />
                  {/* Perishable items */}
                  {retailPayload.cartrequest &&
                    retailPayload.cartrequest['perishable'] && (
                      <View style={{...styles.shipmentContainer, marginTop: 8}}>
                        <AppText
                          style={[
                            styles.orderStatusContainer,
                            {marginTop: 0, paddingHorizontal: 0},
                          ]}
                          fontType={SF_PRO_DISPLAY}>
                          {/* Shipment 1 of {retailPayload.nonPerishableId && !retailPayload.perishableId ? '1' : '2'} */}
                          Shipment 2 of 2
                        </AppText>

                        {retailPayload.isCancelled ? (
                          <AppText
                            style={[
                              styles.orderStatusContainer,
                              {marginTop: 0, paddingHorizontal: 0},
                            ]}
                            // style={{...styles.orderStatus, color: '#D3455B'}}
                            fontType={SF_PRO_DISPLAY_MEDIUM}>
                            {retailPayload['perishableId'].orderStatus}
                          </AppText>
                        ) : retailPayload.isDelivered ? (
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
                            {retailPayload['perishableId'].orderStatus}
                            {'\n'}
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={styles.date}>
                              {moment(
                                retailPayload['perishableId']
                                  .shipmentDeliveryDate,
                              ).format('DD MMM, hh:mm a') === 'Invalid date'
                                ? retailPayload['perishableId']
                                    .shipmentDeliveryDate
                                : moment(
                                    retailPayload['perishableId']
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
                            {retailPayload['perishableId'].orderStatus}
                            {'\n'}
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={styles.date}>
                              {moment(
                                retailPayload['perishableId']
                                  .shipmentDeliveryDate,
                              ).format('DD MMM, hh:mm a') === 'Invalid date'
                                ? retailPayload['perishableId']
                                    .shipmentDeliveryDate
                                : moment(
                                    retailPayload['perishableId']
                                      .shipmentDeliveryDate,
                                  ).format('DD MMM, hh:mm a')}
                            </AppText>
                          </AppText>
                        )}
                      </View>
                    )}
                  {retailPayload.cartrequest[
                    'perishable'
                  ].cartretailPayload.map((prd, index) => {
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
                        {retailPayload.isCancelled ? (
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
                        ) : prd.status.toLowerCase() === 'out for delivery' ||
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
                  })}

                  <View style={styles.divider} />

                  <View style={[styles.orderItemInnerList, {marginTop: '5%'}]}>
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
                      {Math.round(order.cartrequest.deliveryCharges).toFixed()}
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
                {retailPayload.isOpen &&
                (retailPayload.isCancelled ||
                  (retailPayload.isDelivered && item?.refundValue > 0)) ? (
                  <View>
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
                        Refund of ₹{' '}
                        {retailPayload.isCancelled
                          ? retailPayload.amountTotal
                          : retailPayload.refundValue}{' '}
                        processed
                        {/* need to change to refundValue ,once refundValue gets captured */}
                      </AppText>
                    </View>
                    <View style={styles.divider} />
                  </View>
                ) : null}
              </View>
              <View style={styles.viewDetails}>
                <TouchableOpacity
                // onPress={() => {
                //  onViewLessPress(item, index);
                // }}
                >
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
            <TouchableOpacity>
              <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.help}>
                Need help?
              </AppText>
            </TouchableOpacity>
            {order.isCancelled ? (
              <TouchableOpacity>
                <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.reOrder}>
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
                  <TouchableOpacity>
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
                #{retailPayload.id}
              </AppText>
            </AppText>
            <AppText
              fontType={SF_PRO_DISPLAY_MEDIUM}
              style={styles.orderStatus}>
              {retailPayload[perishability]?.orderStatus.toLowerCase() ===
              'cancelled' ? (
                <AppText
                  style={{...styles.orderStatus, color: '#D3455B'}}
                  fontType={SF_PRO_DISPLAY_MEDIUM}>
                  {retailPayload[perishability]?.orderStatus}
                </AppText>
              ) : (
                <AppText
                  style={styles.orderStatus}
                  fontType={SF_PRO_DISPLAY_MEDIUM}>
                  {retailPayload[perishability]?.orderStatus}
                </AppText>
              )}
            </AppText>
          </View>
          <View style={[styles.orderStatusContainer]}>
            <View>
              {retailPayload[perishability]?.orderStatus.toLowerCase() !==
              'cancelled' ? (
                <AppText fontType={SF_PRO_DISPLAY} style={styles.ordered}>
                  Ordered
                </AppText>
              ) : null}
            </View>
            <View style={[styles.statusOrderSlideCenterContainer]}>
              {retailPayload[perishability]?.orderStatus.toLowerCase() ===
              'cancelled' ? (
                <></>
              ) : (
                <Slider
                  style={{width: '90%', height: 10, marginHorizontal: '5%'}}
                  minimumValue={0}
                  // {"1": "Under Process", "2": "Partner Assigned", "3": "Completed", "4": "Canceled"}
                  value={
                    retailPayload[perishability]?.orderStatus.toLowerCase() ===
                    'under process'
                      ? 1
                      : retailPayload[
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
              {retailPayload[perishability]?.orderStatus.toLowerCase() !==
              'cancelled' ? (
                <AppText fontType={SF_PRO_DISPLAY} style={styles.ordered}>
                  Expected
                </AppText>
              ) : null}
            </View>
          </View>

          {retailPayload.isDelivered || retailPayload.isCancelled ? (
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
                  {moment(retailPayload.createdAt).format('DD MMM, hh:mm a')}
                </AppText>
              </View>

              <View style={styles.rightContainer}>
                <AppText fontType={SF_PRO_DISPLAY} style={{fontSize: 13.5}}>
                  on{' '}
                  <AppText style={{fontSize: 14}}>
                    {moment(
                      retailPayload[perishability]?.shipmentDeliveryDate,
                    ).format('DD MMM, hh:mm a') === 'Invalid date'
                      ? retailPayload[perishability]?.shipmentDeliveryDate
                      : moment(
                          retailPayload[perishability]?.shipmentDeliveryDate,
                        )
                          .format('DD MMM, hh:mm a')
                          .substr(0, 6)}
                  </AppText>
                </AppText>
                <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                  {moment(
                    retailPayload[perishability]?.shipmentDeliveryDate,
                  ).format('DD MMM, hh:mm a') === 'Invalid date'
                    ? retailPayload[perishability]?.shipmentDeliveryDate
                    : moment(retailPayload[perishability]?.shipmentDeliveryDate)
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
                  {moment(retailPayload.createdAt).format('DD MMM, hh:mm a')}
                </AppText>
              </View>

              <View style={styles.rightContainer}>
                <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                  {moment(
                    retailPayload[perishability]?.shipmentDeliveryDate,
                  ).format('DD MMM, hh:mm a') === 'Invalid date'
                    ? retailPayload[perishability]?.shipmentDeliveryDate
                    : moment(
                        retailPayload[perishability]?.shipmentDeliveryDate,
                      ).format('DD MMM, hh:mm a')}
                </AppText>
              </View>
            </View>
          )}
          <View style={styles.divider} />
          {!retailPayload.isOpen ? (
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
                    </AppText>
                  </View>
                </View>
                <View style={styles.rightContainer2}>
                  <AppText fontType={SF_PRO_DISPLAY} style={{fontSize: 16}}>
                    Rs. {retailPayload.amountTotal}
                  </AppText>
                  {retailPayload.isCancelled ? (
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
                    onOtherPress(item, index);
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
              </View>
            </View>
          ) : null}
          {false ? (
            <View style={{...styles.progrssBar, backgroundColor: 'tranparent'}}>
              <Progressbar color={PRIMARY_COLOR} size="small" />
            </View>
          ) : (
            <Collapsible collapsed={true}>
              <View style={styles.orderItemList}>
                {retailPayload.cartrequest &&
                  !retailPayload[cartPerishability] && (
                    <View style={styles.shipmentContainer}>
                      <AppText
                        style={[
                          styles.orderStatusContainer,
                          {marginTop: 0, paddingHorizontal: 0},
                        ]}
                        fontType={SF_PRO_DISPLAY}>
                        Shipment 1 of{' '}
                        {!retailPayload.nonPerishableId &&
                        retailPayload.perishableId
                          ? '1'
                          : '1'}
                      </AppText>

                      {retailPayload.isCancelled ? (
                        <AppText
                          style={[
                            styles.orderStatusContainer,
                            {marginTop: 0, paddingHorizontal: 0},
                          ]}
                          // style={{...styles.orderStatus, color: '#D3455B'}}
                          fontType={SF_PRO_DISPLAY_MEDIUM}>
                          {retailPayload[perishability]?.orderStatus}
                        </AppText>
                      ) : retailPayload.isDelivered ? (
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
                          {retailPayload[perishability]?.orderStatus}
                        </AppText>
                      ) : (
                        <AppText
                          style={[
                            styles.orderStatus,
                            {marginTop: 0, paddingHorizontal: 0},
                          ]}
                          fontType={SF_PRO_DISPLAY_MEDIUM}>
                          {retailPayload[perishability]?.orderStatus}
                          {'\n'}
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={styles.date}>
                            {moment(
                              retailPayload[perishability]
                                ?.shipmentDeliveryDate,
                            ).format('DD MMM, hh:mm a') === 'Invalid date'
                              ? retailPayload[perishability]
                                  ?.shipmentDeliveryDate
                              : moment(
                                  retailPayload[perishability]
                                    ?.shipmentDeliveryDate,
                                ).format('DD MMM, hh:mm a')}
                          </AppText>
                        </AppText>
                      )}
                    </View>
                  )}

                <View>
                  {retailPayload.cartrequest[
                    cartPerishability
                  ].cartretailPayload.map((prd, index) => {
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
                        {retailPayload.isCancelled ? (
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
                        ) : prd.status.toLowerCase() === 'out for delivery' ||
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
                  })}
                  <View style={[styles.orderDivider]} />

                  <View style={[styles.orderItemInnerList, {marginTop: '5%'}]}>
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
                      {Math.round(order.cartrequest.deliveryCharges).toFixed()}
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
                {retailPayload.isOpen &&
                (retailPayload.isCancelled ||
                  (retailPayload.isDelivered && item?.refundValue > 0)) ? (
                  <View>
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
                        Refund of ₹{' '}
                        {retailPayload.isCancelled
                          ? retailPayload.amountTotal
                          : retailPayload.refundValue}{' '}
                        processed
                        {/* need to change to refundValue ,once refundValue gets captured */}
                      </AppText>
                    </View>
                    <View style={styles.divider} />
                  </View>
                ) : null}
              </View>
              <View style={styles.viewDetails}>
                <TouchableOpacity
                // onPress={() => {
                //   onViewLessPress(item, index);
                // }}
                >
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
          {/* {retailPayload.isOpen && retailPayload.isCancelled||(retailPayload.isDelivered && item?.refundValue>0) ? (
                <View>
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
                      Refund of ₹ {retailPayload.isCancelled?retailPayload.amountTotal:retailPayload.refundValue} processed
                    </AppText>
                  </View>
                  <View style={styles.divider} />
                </View>
              ) : null} */}

          <View style={styles.helpCancelContainer}>
            <TouchableOpacity>
              <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.help}>
                Need help?
              </AppText>
            </TouchableOpacity>
            {order.isCancelled ? (
              <TouchableOpacity>
                <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.reOrder}>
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
                  <TouchableOpacity>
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
    }
  }
};

export default RetailOrder;
