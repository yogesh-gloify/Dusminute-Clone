import {StyleSheet} from 'react-native';
import {
  SF_PRO_DISPLAY_BOLD,
  HORIZONTALMARGIN,
  PRIMARY_COLOR,
  SECONDRY_COLOR,
  PRODUC_COLOR,
  SF_PRO_DISPLAY_MEDIUM,
} from '../../AppTheme';

export default StyleSheet.create({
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
    fontSize: 16,

    letterSpacing: -0.34,
    color: 'white',
    marginBottom: 2,
  },
  scankText1: {
    fontSize: 17,
    letterSpacing: -0.34,
    marginBottom: 2,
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

  btn: {
    // height:40,
    marginHorizontal: 10,
    padding: 5,
    borderRadius: 6,
    marginTop: 20,
    bottom: 8,
    left: 8,
    right: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: -5,
  },
  btnAdd: {
    fontSize: 18,
    lineHeight: 24,
    color: 'white',
    fontFamily: SF_PRO_DISPLAY_MEDIUM,
    // borderWidth:1
  },
  btnSubscribe: {
    height: 40,
    marginHorizontal: HORIZONTALMARGIN,
    padding: 5,
    borderRadius: 6,
    marginTop: 20,
    bottom: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
