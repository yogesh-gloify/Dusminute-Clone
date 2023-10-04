import {StyleSheet, Platform} from 'react-native';
import {
  HORIZONTALMARGIN,
  BORDER_COLOR,
  PRIMARY_COLOR,
  NUNITO_SANS,
  NUNITO_SANS_BOLD,
  SF_PRO_DISPLAY_SEMIBOLD,
  SF_PRO_DISPLAY_BOLD,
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
    fontSize: 13,
    color: '#8B8B8B',
    fontFamily: SF_PRO_DISPLAY_SEMIBOLD,
    marginRight: 10,
    textTransform: 'capitalize',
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
  itemName: {
    fontSize: 12,
    textAlign: 'center',
    marginTop: 4,
    color: PRIMARY_COLOR,
    textTransform: 'capitalize',
  },
  popularSrvSection: {
    marginTop: 38,
  },
  popServiceListCon: {
    width: 65,
    marginLeft: HORIZONTALMARGIN,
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
