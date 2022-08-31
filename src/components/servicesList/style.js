import {Platform, StyleSheet} from 'react-native';
import {
  SF_PRO_DISPLAY_BOLD,
  PRODUC_COLOR,
  HORIZONTALMARGIN,
  PRIMARY_COLOR,
  SF_PRO_DISPLAY_MEDIUM,
  SECONDRY_COLOR,
} from '../shared/AppTheme';
import normalize from '../shared/Normalize';

export default StyleSheet.create({
  headerTitle: {
    fontFamily: SF_PRO_DISPLAY_BOLD,
    lineHeight: 24,
    letterSpacing: -0.38,
  },
  progrssBar: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: PRODUC_COLOR,
  },
  serviceListContainer: {
    marginTop: 3,
  },
  noItemContainer: {
    marginTop: 12,
    marginHorizontal: HORIZONTALMARGIN,
  },
  serviceCollapseTitle: {
    marginBottom: 12,
  },
  serviceItem: {
    backgroundColor: 'white',
    paddingHorizontal: HORIZONTALMARGIN,
    paddingVertical: HORIZONTALMARGIN,
    flexDirection: 'row',
  },
  serviceName: {
    color: PRIMARY_COLOR,
    flex: 1,
    fontSize: 17,
  },
  descriptionHeadingName: {
    color: PRIMARY_COLOR,
    flex: 1,
    fontSize: 15,
  },
  drowdowArrow: {
    padding: 2,
  },
  subItemContainer: {
    paddingHorizontal: HORIZONTALMARGIN,
    paddingTop: HORIZONTALMARGIN,
    // paddingBottom: HORIZONTALMARGIN,
    backgroundColor: 'white',
    // flex: 1,
  },
  divider: {
    borderBottomWidth: 1,
    borderColor: '#ECECEC',
    // marginTop: HORIZONTALMARGIN,
  },
  prdContainer: {
    // flex: 1,
    flexDirection: 'row',
  },
  prdImage: {
    height: 85,
    width: 85,
    borderRadius: 5,

    // marginRight: 19,
  },
  imageCard: {
    marginRight: 19,
    borderWidth: 1,
    borderColor: 'rgba(250,147,52,0.4)',
    borderRadius: 5,
    height: 88,
    width: 88,
    justifyContent: 'center',
    alignItems: 'center',
  },
  prdNameContainer: {
    flexDirection: 'row',
    marginTop: 8,
    alignItems: 'center',
    // alignContent: "center",
  },
  subItem: {
    fontSize: 18,
    letterSpacing: 0.38,
    lineHeight: 24,
    color: PRIMARY_COLOR,
    bottom: Platform.OS === 'android' ? '1.2%' : undefined,

  },
  subItem2: {
    flexDirection: 'row',
    width: '70%',
    justifyContent: 'flex-start',
    alignItems: 'center',
    //   borderWidth:1
  },
  sizelbl: {
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: -0.34,
    color: '#5F5F5F',
    marginRight: HORIZONTALMARGIN,
  },
  subItemBottomContainer: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  dropdowContainer: {
    backgroundColor: '#DEDEDE',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    // width: '50%',
  },
  drdTitle: {
    fontSize: 17,
    lineHeight: 24,
    letterSpacing: -0.41,
    color: PRIMARY_COLOR,
  },
  prdDetail: {
    marginTop: 20,
    paddingBottom: 6,
  },
  provider: {
    fontSize: 15,
    lineHeight: 20,
    letterSpacing: 0.38,
    color: '#5F5F5F',
  },
  des2: {
    marginTop: 12,
  },
  bookContainer: {
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'center',
  
    // backgroundColor: 'red',
    // justifyContent:'center'
  },
  //description
  desc: {
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: -0.34,
    color: '#5F5F5F',
    marginTop: 8,
    textAlign: 'left',
  },
  //price
  offerPrice: {
    color: '#DB6027',
    fontSize: 17,
    lineHeight: 24,
    letterSpacing: -0.38,
  },
  //orignal price
  price: {
    fontSize: 13,
    lineHeight: 16,
    letterSpacing: 0.06,
    color: '#5F5F5F',
    textDecorationLine: 'line-through',
    marginLeft: 4,
  },
  // discount
  offerText: {
    paddingHorizontal: 4,
    paddingVertical: 2,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.06,
    color: 'white',
    backgroundColor: '#FA9334',
    borderRadius: 3,
    overflow: 'hidden',
    marginLeft: 8,
    alignSelf: 'center',
  },
  //book button text
  btnBook: {
    color: '#FFFFFF',
    fontSize: 16,
    letterSpacing: -0.41,
    lineHeight: Platform.OS === 'android' ? 18 : 18,
    fontFamily: SF_PRO_DISPLAY_MEDIUM,
  },
  bookNowButtonDisable: {
    borderRadius: 6,
    overflow: 'hidden',
    width: normalize(90, 'width'),
    position: 'absolute',
    right: 10,
    backgroundColor: '#d3d3d3',
    bottom: 5,
    // left: '45%',
  },
  bookNowButton: {
    borderRadius: 6,
    overflow: 'hidden',
    width: normalize(90, 'width'),
    height: 33,
    position: 'absolute',
    right: 10,
    bottom: 5,
    alignItems: 'center',
    // left: '45%',
  },

  addNowButtonDisable: {
    borderRadius: 6,
    overflow: 'hidden',
    width: 70,
    position: 'absolute',
    right: HORIZONTALMARGIN,
    backgroundColor: '#d3d3d3',
    // bottom: 5,
  },
  addNowButton: {
    borderRadius: 6,
    overflow: 'hidden',
    width: 80,
    height: 33,
    position: 'absolute',
    right: 10,
    // bottom: 5,
    alignItems: 'center',
  },

  btnBookDisable: {
    color: 'white',
    fontSize: 17,
    letterSpacing: -0.41,
    lineHeight: 24,
    fontFamily: SF_PRO_DISPLAY_MEDIUM,
    color: '#5F5F5F',
  },
  cardView: {
    marginHorizontal: HORIZONTALMARGIN,
    padding: HORIZONTALMARGIN,
  },
  addButtonContainer: {
    borderRadius: 6,
    overflow: 'hidden',
    right: 10,
    position: 'absolute',
    flexDirection: 'row',
  },
  btnAdd: {
    // padding: 0,
    paddingHorizontal: HORIZONTALMARGIN,
    // paddingVertical: 6,
  },
  btnText: {
    fontSize: 17,
    color: 'white',
    padding: 0,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  qty: {
    lineHeight: 24,
    letterSpacing: -0.41,
    color: '#4CAD91',
    backgroundColor: '#E6F9F3',
    borderRadius: 0,
    minWidth: 25,
  },
  leftButton: {
    borderRadius: 0,
  },
  rightButton: {
    borderRadius: 0,
  },
  whyusTitle: {
    fontSize: 19,
    lineHeight: 24,
    letterSpacing: 0.35,
  },
  whyItem: {
    marginTop: 24,
    flexDirection: 'row',
    alignItems: 'center',
  },
  whyusText: {
    marginLeft: 30,
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: -0.38,
    color: PRIMARY_COLOR,
    flex: 1,
    paddingRight: 12,
  },
  whyBottomItem: {
    paddingBottom: 24,
  },
  snakbarContainer: {
    backgroundColor: 'white',
    shadowOpacity: 0.3,
    borderTopWidth: 1,
    borderTopColor: 'rgba(31,31,31,0.08)',
    shadowRadius: 16,
    shadowColor: 'rgba(31,31,31,0.08)',
    shadowOffset: {height: 0, width: 0},
    elevation: 3,
  },
  snakbarView: {
    marginHorizontal: HORIZONTALMARGIN,
    marginVertical: 12,
    paddingHorizontal: HORIZONTALMARGIN,
    paddingVertical: 12,
    flexDirection: 'row',
    backgroundColor: SECONDRY_COLOR,
    borderRadius: 6,
  },
  scankText: {
    fontSize: 14,
    lineHeight: 24,
    letterSpacing: -0.34,
    color: 'white',
    flex: 1,
  },
  processContainer: {
    flexDirection: 'row',
  },
  processPayText: {
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: -0.38,
    color: 'white',
    marginRight: 8,
  },
});
