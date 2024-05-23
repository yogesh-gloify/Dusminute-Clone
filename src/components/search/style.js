import {Platform, StyleSheet} from 'react-native';
import {
  HORIZONTALMARGIN,
  NUNITO_SANS,
  NUNITO_SANS_BOLD,
  PRIMARY_COLOR,
  SF_PRO_DISPLAY_SEMIBOLD,
} from '../shared/AppTheme';

export default StyleSheet.create({
  container: {
    flex: 1,
    // marginTop: Platform.select({ ios: 36, android: 46 }),
    paddingBottom: 40,
  },
  searchContainer: {
    height: Platform.OS == 'ios' ? 100 : 84,
    paddingTop: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  searchInput: {
    flex: 1,
    borderRadius: 6,
    borderColor: '#E0E0E0',
    marginHorizontal: HORIZONTALMARGIN,
    height: 45,
    borderRadius: 9,
    borderColor: '#989898',
  },
  recentSearchContainer: {
    // marginTop: 16,
    // maxHeight: 200,
    overflow: 'hidden',
  },
  recentTitle: {
    marginTop: 16,
  },
  title: {
    marginTop: 16,
    fontSize: 19,
    marginHorizontal: HORIZONTALMARGIN,
  },
  rcsText: {
    fontSize: 15,
    color: '#8B8B8B',
    fontFamily: SF_PRO_DISPLAY_SEMIBOLD,
    textTransform: 'capitalize',
    marginLeft: 10,
    marginTop: 5,
  },
  recentList: {
    borderWidth: 1,
    borderRadius: 10,
    height: 28,
    paddingTop: 6,
    paddingBottom: 6,
    flexDirection: 'row',
    padding: 10,
    borderColor: '#D2D2D2',
  },
  popularSection: {
    marginTop: 18,
  },
  fltListPopular: {
    marginTop: 6,
  },
  progrssBar: {
    flex: 1,
  },
  listContainer: {
    //    flex: 1,
    width: 65,
    marginLeft: HORIZONTALMARGIN,
  },
  productImg: {
    height: 65,
    width: 65,
    borderRadius: 8,
    overflow: 'hidden',
  },

  productImgPop: {
    height: 70,
    width: 85,
  },

  productNamePop: {
    marginTop: HORIZONTALMARGIN,
    fontSize: 13,
    color: '#868686',
    marginTop: Platform.OS == 'ios' ? 1 : 0,
    lineHeight: 20,
    letterSpacing: 0.34,
    marginBottom: 0,
  },

  priceContainerPop: {
    flexDirection: 'row',
    marginTop: 5,
    alignItems: 'center',
    marginBottom: 1,
  },
  pricePop: {
    color: '#fa9940',
    fontSize: 15,
    lineHeight: 20,
  },

  productDecPop: {
    fontSize: 14,
    color: PRIMARY_COLOR,
    marginTop: Platform.OS == 'ios' ? 1 : 0,
    letterSpacing: 0.34,
    marginBottom: 0,
  },
  itemName: {
    fontSize: 12,
    textAlign: 'center',
    marginTop: 4,
    color: PRIMARY_COLOR,
    textTransform: 'capitalize',
  },
  popularSrvSection: {
    marginTop: 0,
  },
  popServiceListCon: {
    width: 65,
    marginLeft: HORIZONTALMARGIN,
  },

  price: {
    color: '#DB6027',
    fontSize: 15,
    // lineHeight: 14,
    letterSpacing: 0.07,
  },
  popServiceListConWrap: {
    width: 130,
    height: 220,
    maxHeight: 350,
    marginTop: 18,
    borderTopRightRadius: 0,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.12,
    shadowRadius: 4.65,

    elevation: 6,
    marginBottom: 10,

    // paddingBottom: 46
  },

  priceContainer: {
    flexDirection: 'row',
    marginTop: 5,
    alignItems: 'center',
    marginBottom: 1,
  },
  addBorder: {
    marginTop: 20,
    borderWidth: 1,
    borderRadius: 10,
    borderColor: '#D2D2D2',
    padding: 10,
    marginHorizontal: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  popServiceImage: {
    width: 65,
    height: 65,
    borderColor: '#E0E0E0',
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
  },
  fltSearch: {
    marginTop: 12,
  },
  searchItem: {
    // width: 100,
    marginLeft: 10,
    marginTop: 10,
  },
  searchtitle: {
    marginHorizontal: HORIZONTALMARGIN,
    paddingVertical: 6,
    fontFamily: NUNITO_SANS,
    fontSize: 14,
    color: PRIMARY_COLOR,
  },
  searchCategory: {
    flexDirection: 'row',
    marginHorizontal: HORIZONTALMARGIN,
    paddingVertical: 6,
  },
  serchValue: {
    fontFamily: NUNITO_SANS,
    fontSize: 14,
    color: PRIMARY_COLOR,
  },
  serchCategory: {
    fontFamily: NUNITO_SANS_BOLD,
    fontSize: 14,
    color: PRIMARY_COLOR,
  },
  noProducContainer: {
    marginHorizontal: HORIZONTALMARGIN,
    marginVertical: HORIZONTALMARGIN,
  },
  internetContainer: {
    flex: 1,
    alignItems: 'center',
    marginTop: 60,
  },
  internetImg: {
    height: 110,
    width: 110,
  },
  internetTitle: {
    fontSize: 16,
    lineHeight: 24,
    color: '#5f5f5f',
    marginTop: 24,
  },
  internetMsg: {
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.34,
    color: '#666666',
    marginTop: 8,
    paddingRight: 12,
    textAlign: 'center',
  },
  relatedProduct: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
