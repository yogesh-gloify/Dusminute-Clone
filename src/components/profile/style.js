import {StyleSheet} from 'react-native';
import {
  HORIZONTALMARGIN,
  PRIMARY_COLOR,
  SECONDRY_COLOR,
  PRODUC_COLOR,
  DIVIDER_COLOR,
  SF_PRO_DISPLAY_BOLD,
} from '../shared/AppTheme';

export default StyleSheet.create({
  container: {
    backgroundColor: PRODUC_COLOR,
  },
  headerTitle: {
    fontFamily: SF_PRO_DISPLAY_BOLD,
    backgroundColor: 'white',
  },
  centerBadge: {
    position: 'absolute',
    left: '42%',
  },
  userContainer: {
    backgroundColor: PRODUC_COLOR,
    paddingTop: 10,
    paddingHorizontal: HORIZONTALMARGIN,
    paddingBottom: HORIZONTALMARGIN,
  },
  username: {
    letterSpacing: 0.7,
    lineHeight: 30,
  },
  text: {
    fontSize: 14,
    color: PRIMARY_COLOR,
  },
  btnEdit: {
    position: 'absolute',
    right: 8,
    top: 50,
    backgroundColor: 'transparent',
  },
  editText: {
    fontSize: 16,
    color: SECONDRY_COLOR,
  },
  address: {
    color: PRIMARY_COLOR,
    fontSize: 14,
    marginTop: 20,
  },
  addressLine1: {
    marginTop: 6,
    lineHeight: 20,
  },
  addressLine2: {
    marginTop: 0,
  },
  refereContainer: {
    marginTop: HORIZONTALMARGIN,
    paddingHorizontal: HORIZONTALMARGIN,
    paddingVertical: HORIZONTALMARGIN,
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F1F1',
  },
  referContainer: {
    justifyContent: 'center',
    marginLeft: HORIZONTALMARGIN,
    flex: 1,
  },
  refer: {
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: 0.6,
  },
  walletred: {
    fontSize: 12,

    letterSpacing: 0.6,
    color: 'red',
  },
  walletgreen: {
    fontSize: 12,

    letterSpacing: 0.6,
    color: 'green',
  },
  invite: {
    fontSize: 12,
    lineHeight: 20,
    marginTop: 2,
    letterSpacing: 0.8,
  },
  helpContainer: {
    marginTop: 0,
  },
  order: {
    marginHorizontal: HORIZONTALMARGIN,
    marginTop: 24,
    color: '#010101',
  },

  viewOrders: {
    marginHorizontal: HORIZONTALMARGIN,
    marginTop: 18,
    color: '#010101',
    justifyContent: 'center',
    alignItems: 'center',
    color: '#5F5F5F',
  },
  loadingOrders: {
    marginHorizontal: HORIZONTALMARGIN,
    marginTop: 2,
    color: '#010101',
    justifyContent: 'center',
    alignItems: 'center',
    color: '#5F5F5F',
  },
  separator: {
    backgroundColor: PRODUC_COLOR,
    height: 9,
  },
  orderContainer: {
    marginTop: 5,
    paddingVertical: HORIZONTALMARGIN,
    backgroundColor: 'white',
  },
  orderFotterView: {
    marginTop: HORIZONTALMARGIN,
  },
  ordertDetailTile: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: HORIZONTALMARGIN, //16
  },
  progrssBar: {
    flex: 1,
    backgroundColor: 'white',
  },
  // orderId text
  orderId: {
    marginLeft: 8,
    flex: 1,
    color: '#323B4C',
    fontSize: 15,
    // fontWeight:'bold'
  },
  //orderStatus text
  orderStatus: {
    color: '#323B4C',
    fontSize: 17,
  },
  orderStatusContainer: {
    flexDirection: 'row',
    marginTop: HORIZONTALMARGIN,
    paddingHorizontal: HORIZONTALMARGIN,
  },
  priceStatusContainer: {
    flexDirection: 'row',
    marginTop: 5,
    paddingHorizontal: HORIZONTALMARGIN,
  },
  ordered: {
    color: '#868686',
    fontSize: 16,
    letterSpacing: 0.3,
  },
  serviceOrder: {
    color: '#323B4C',
    fontSize: 16,
    letterSpacing: 0.3,
  },
  serviceViewDetails: {
    color: '#323B4C',
    fontSize: 18,
    letterSpacing: 0.3,
    fontStyle: 'italic',
  },
  return: {
    fontSize: 14,
    color: '#5F5F5F',
    lineHeight: 20,
    letterSpacing: -0.34,
    paddingHorizontal: 11,
  },
  date: {
    color: PRIMARY_COLOR,
    fontSize: 14,
    marginTop: 6,
    letterSpacing: 0.3,
  },
  statusCenterContainer: {
    flex: 1,
    marginTop: 6,
    marginHorizontal: HORIZONTALMARGIN,
  },
  statusOrderSlideCenterContainer: {
    flex: 1,
    marginTop: 6,
    // marginHorizontal: HORIZONTALMARGIN,
  },
  rightContainer: {
    alignItems: 'flex-end',
  },
  rightContainer2: {
    alignItems: 'flex-end',
    paddingHorizontal: HORIZONTALMARGIN,
  },
  refundStyle: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  divider: {
    borderBottomWidth: 2,
    borderColor: '#ECECEC',
    width: '90%',
    alignSelf: 'center',
    marginTop: HORIZONTALMARGIN,
  },

  serviceDivider: {
    borderBottomWidth: 1,
    borderColor: '#9AA9B8',
    marginTop: HORIZONTALMARGIN,
    width: '90%',
    alignSelf: 'center',
  },
  orderDivider: {
    borderBottomWidth: 2,
    borderColor: '#9AA9B8',
    marginTop: HORIZONTALMARGIN,
    width: '100%',
    alignSelf: 'center',
  },
  refundDivider: {
    borderBottomWidth: 3,
    borderColor: '#9AA9B8',
    // marginTop: HORIZONTALMARGIN,
    width: '80%',
    alignSelf: 'center',
  },
  orderDetaile: {
    // marginTop:10,
    // marginBottom:10,
    paddingHorizontal: HORIZONTALMARGIN,
    flex: 1,
    flexDirection: 'row',
  },
  viewDetails: {
    marginTop: 5,
    paddingHorizontal: HORIZONTALMARGIN,
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  ItemList: {
    flex: 1.7,
  },
  prdName: {
    fontSize: 15,
    marginBottom: 8,
    color: '#616161',
    textTransform: 'capitalize',
  },
  otherContainer: {
    alignItems: 'center',
  },
  others: {
    color: '#4fae92',
    fontSize: 16,
    lineHeight: 24,
    textDecorationLine: 'underline',
    marginLeft: 10,
  },
  paymentStatus: {
    flex: 1.3,
    alignItems: 'flex-end',
    // justifyContent: 'flex-end',
  },
  itemName: {
    color: '#5F5F5F',
    fontSize: 16,
    lineHeight: 22,
    textTransform: 'capitalize',
  },
  paumentStatusTxt: {
    color: '#333c4c',
    fontSize: 14,
  },
  orderItemList: {
    paddingHorizontal: HORIZONTALMARGIN,
    marginTop: HORIZONTALMARGIN,
  },
  shipmentContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  shipmentText: {
    fontSize: 14,
    color: PRIMARY_COLOR,
  },
  orderItemInnerList: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sunTotal: {
    color: '#5f5f5f',
  },
  discount: {
    color: '#818181',
  },
  total: {
    color: '#323b4c',
    fontSize: 16,
  },
  rightPriceContainer: {
    alignItems: 'flex-end',
  },
  reverdPointContainer: {
    backgroundColor: PRODUC_COLOR,
    paddingHorizontal: HORIZONTALMARGIN,
    paddingVertical: 10,
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  rewardPointTxt: {
    fontSize: 16,
    color: '#5f5f5f',
  },
  viewLess: {
    fontSize: 14,
    color: '#959595',
    textDecorationLine: 'underline',
    paddingHorizontal: HORIZONTALMARGIN,
    paddingVertical: HORIZONTALMARGIN,
  },

  helpCancelContainer: {
    flexDirection: 'row',
    marginTop: 24,
    paddingHorizontal: HORIZONTALMARGIN,
    justifyContent: 'space-between',
  },

  centerBadge: {
    position: 'absolute',
    left: '42%',
  },
  help: {
    color: '#52b094',
    fontSize: 16,
  },
  cancel: {
    color: '#d93737',
    fontSize: 16,
  },
  reOrder: {
    color: '#FFD16B',
    fontSize: 16,
  },

  viewMore: {
    alignSelf: 'center',
    fontSize: 14,
    color: '#6b6b6b',
    textDecorationLine: 'underline',
    letterSpacing: 0.3,
    paddingBottom: 24,
  },
  actionButtonContainer: {
    backgroundColor: 'white',
    flexDirection: 'row',
    paddingHorizontal: HORIZONTALMARGIN,
    paddingVertical: HORIZONTALMARGIN,
    alignItems: 'center',
  },
  aboutUsContainer: {
    marginLeft: HORIZONTALMARGIN,
    flex: 1,
  },
  actionText: {
    color: '#323b4c',
    fontSize: 16,
  },
  lastButton: {
    marginBottom: 20,
  },
  logout: {
    color: '#d93737',
    marginLeft: HORIZONTALMARGIN,
  },
  outerContainer: {
    backgroundColor: '#00000099',
    justifyContent: 'center',
    padding: 10,
    flex: 1,
  },
  progressContainer: {
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderRadius: 2,
    // backgroundColor: 'white',
    width: '100%',
  },
  rotateImage: {
    height: 25,
    width: 25,
    tintColor: '#323B4C',
    marginRight: '3%',
  },
  refundContainer: {
    alignSelf: 'center',
    justifyContent: 'center',
    height: '4%',
  },
  rateOrderText: {
    color: '#565656',
    fontSize: 14,
    marginTop: 3,
  },
});
