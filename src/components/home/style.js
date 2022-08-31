import {StyleSheet, Dimensions} from 'react-native';
import {
  SECONDRY_COLOR,
  NUNITO_SANS_BOLD,
  PRODUC_COLOR,
  HORIZONTALMARGIN,
  DIVIDER_COLOR,
  PRIMARY_COLOR,
  SF_PRO_DISPLAY_BOLD,
} from '../shared/AppTheme';
var {width} = Dimensions.get('window');

var dotHeight = 6;

export default StyleSheet.create({
  headerTitle: {
    fontFamily: SF_PRO_DISPLAY_BOLD,
  },
  progrssBar: {
    flex: 1,
    backgroundColor: 'white',
  },
  container: {
    backgroundColor: PRODUC_COLOR,
    flex: 1,
    // paddingHorizontal: HORIZONTALMARGIN,
    // paddingLeft: HORIZONTALMARGIN,
    paddingBottom: 40,
  },
  innerContainer: {
    // paddingRight: HORIZONTALMARGIN,
  },
  topContainer: {
    marginLeft: HORIZONTALMARGIN,
    marginRight: HORIZONTALMARGIN,
  },
  alert: {
    marginTop: 8,
  },
  wlcText: {
    fontSize: 28,
    marginTop: 14,
    lineHeight: 36,
    letterSpacing: 0.87,
    color: '#323B4C',
  },
  helpText: {
    fontSize: 13,
    marginTop: 2,
    lineHeight: 16,
    letterSpacing: -0.2,
  },
  styleSlider: {
    // height: 136,
    marginTop: 22,
    // paddingHorizontal: HORIZONTALMARGIN
  },
  slide: {
    // flex: 1,
  },
  sliderImage: {
    height: 135,
    width: '100%',
    borderRadius: 6,
    flex: 1,
  },
  dotstyle: {
    height: dotHeight,
    width: dotHeight,
    backgroundColor: '#C5C4C0',
    top: 28,
  },
  activeDotStyle: {
    backgroundColor: SECONDRY_COLOR,
    height: dotHeight,
    width: dotHeight,
    top: 28,
  },
  offerContainer: {
    marginTop: 6,
    marginLeft: HORIZONTALMARGIN,
    marginRight: HORIZONTALMARGIN,
    flex: 1,
  },
  offerImage: {
    height: 112,
    width: '100%',
    borderRadius: 6,
    flex: 1,
  },
  offerTitle: {
    fontSize: 19,
    left: HORIZONTALMARGIN,
    top: HORIZONTALMARGIN,
    position: 'absolute',
    color: PRIMARY_COLOR,
    lineHeight: 24,
    width: '55%',
  },
  offerDec: {
    fontSize: 14,
    position: 'absolute',
    bottom: 20,
    left: HORIZONTALMARGIN,
    color: 'black',
  },
  essentialContainer: {
    flex: 1,
    marginLeft: HORIZONTALMARGIN,
    marginRight: HORIZONTALMARGIN,
    marginTop: 30,
  },
  essentialsText: {
    textAlign: 'center',
    paddingVertical: 16,
    color: '#357e63',
  },
  gridMainContainer: {
    borderTopColor: DIVIDER_COLOR,
    borderTopWidth: 1,
    paddingHorizontal: 4,
  },
  GridViewBlockStyle: {
    flex: 1,
    marginHorizontal: 5,
    marginVertical: 1,
    height: 140,
    // alignItems: 'center',
    // borderWidth:1
  },
  gridImage: {
    height: 180, //120
    width: '100%', //100%
    flex: 1,
    borderRadius: 6,
    // marginLeft: 12,
    marginTop: 10,
    // backgroundColor: DIVIDER_COLOR,
  },
  gridName: {
    fontSize: 16,
    color: PRIMARY_COLOR,
    position: 'absolute',
    left: 12,
    top: 16,
    flex: 1,
    // paddingRight: 26,
    fontWeight: 'bold',
    width: '70%',
    lineHeight: 22,
    letterSpacing: 0.29,
  },
  bookServiceContainer: {
    marginLeft: HORIZONTALMARGIN,
    marginRight: HORIZONTALMARGIN,
    marginBottom: 10,
  },
  bookServiceText: {
    marginTop: 16,
    fontSize: 19,
    paddingHorizontal: 10,

    //    marginLeft: HORIZONTALMARGIN,
  },
  bookServiceContainerMsg: {
    marginTop: 10,
    fontSize: 16,
    color: '#6A6A6A',
    paddingHorizontal: 10,
    lineHeight: 24,
    letterSpacing: -0.38,
  },
  divider: {
    borderBottomColor: DIVIDER_COLOR,
    borderBottomWidth: 1,
    marginTop: 10,
  },
  srvImageContainer: {
    flexDirection: 'row',
    marginTop: 16,
    // flex: 1,
    marginLeft: 12,
  },
  serviceContainer: {
    flex: 1,
    width: '100%',
    marginRight: 12,
  },
  serviceImage: {
    height: 216,
    width: '100%',
    flex: 1,
    borderRadius: 6,
    // marginRight: 10
  },
  tileTextContainer: {
    position: 'absolute',
    top: 12,
    left: 10,
    // width: '70%',
    flex: 1,
    paddingRight: HORIZONTALMARGIN,
  },
  titleTile: {
    fontSize: 20,
    color: '#323B4C',
    lineHeight: 24,
    letterSpacing: -0.46,
  },
  descTile: {
    fontSize: 14,
    color: PRIMARY_COLOR,
    marginTop: 8,
    lineHeight: 20,
    letterSpacing: 0.4,
  },
  recommandContainer: {
    // marginLeft: HORIZONTALMARGIN,
  },
  titleContainer: {
    flexDirection: 'row',
    marginTop: 18,
    // alignContent: 'center',
    justifyContent: 'space-between',
  },
  popContainer: {
    // marginLeft: HORIZONTALMARGIN,
    marginTop: 10,
  },
  recommandTitle: {
    color: '#5F5F5F',
  },
  viewAll: {
    color: '#61B9A1',
    fontSize: 14,
    marginRight: 22,
  },
  recomandList: {
    flex: 1,
    paddingBottom: 8,
  },
  recItemCon: {
    width: 145,
    height: 235,
    flex: 1,
    paddingHorizontal: 8,
    paddingTop: 12,
    marginTop: 18,
    marginRight: 14,
  },
  prdImgContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  productImg: {
    height: 70,
    width: 70,
  },
  productName: {
    fontSize: 14,
    color: '#868686',
    marginTop: 2,
    lineHeight: 20,
  },
  offerTextContainer: {
    borderRadius: 4,
    overflow: 'hidden',
    position: 'absolute',
    top: -4,
    left: 0,
  },
  offertext: {
    fontSize: 19,
    color: 'white',
    paddingHorizontal: 4,
    paddingVertical: 2,
    backgroundColor: '#F2933D',
  },
  productDec: {
    fontSize: 14,
    color: '#323B4C',
    lineHeight: 18,
    marginTop: 6,
  },
  qnty: {
    fontSize: 14,
    color: '#868686',
    marginTop: 6,
    lineHeight: 20,
  },
  btn: {
    padding: 5,
    borderRadius: 6,
    justifyContent: 'space-between',
    position: 'absolute',
    bottom: 8,
    left: 8,
    right: 8,
    justifyContent: 'center',
  },
  btnAdd: {
    fontSize: 16,
    color: PRIMARY_COLOR,
  },

  orderSnackContainer: {
    backgroundColor: '#E2F7F2',
  },
  snackItemContainer: {
    flex: 1,
    width: width,
    paddingLeft: 25,
    paddingRight: 13,
    paddingVertical: 10,
  },
  snackHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 42,
  },
  orderId: {
    color: '#323B4C',
    fontSize: 12,
    marginLeft: 8,
    flex: 1,
  },
  orderStatus: {
    color: '#DB6027',
    fontSize: 14,
  },
  orderStatusContainer: {
    flexDirection: 'row',
    marginTop: 4,
  },
  orderStatusLbl: {
    fontSize: 12,
    color: '#868686',
  },
  orderStatusDate: {
    fontSize: 12,
    color: '#323B4C',
    lineHeight: 20,
  },
  sliderContainer: {
    flex: 1,
    marginHorizontal: 10,
    marginTop: 4,
  },
  closeContainer: {
    marginLeft: 12,
    justifyContent: 'center',
    alignItems: 'center',
    height: 27,
    width: 27,
    borderRadius: 27 / 2,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  outStockOuterContainer: {
    backgroundColor: '#00000099',
    alignItems: 'center',
    // justifyContent: 'center',
    padding: 10,
    flex: 1,
  },
  outStockModalInContainer: {
    backgroundColor: 'white',
    marginTop: '40%',
    paddingHorizontal: HORIZONTALMARGIN,
    paddingVertical: 20,
    width: 240,
    alignContent: 'center',
    borderRadius: 4,
  },
  close: {
    position: 'absolute',
    right: 8,
    top: 4,
    padding: 4,
  },
  outStockTitlt: {
    color: '#DB6032',
    textAlign: 'center',
    marginTop: 10,
    paddingHorizontal: HORIZONTALMARGIN,
  },
  outStockMsg: {
    color: PRIMARY_COLOR,
    marginTop: 12,
    lineHeight: 24,
    fontSize: 14,
    textAlign: 'center',
    letterSpacing: 0.07,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'gray',
    opacity: 0.9,
  },
});
