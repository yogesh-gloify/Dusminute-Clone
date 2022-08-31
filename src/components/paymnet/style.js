import {StyleSheet} from 'react-native';
import {
  PRODUC_COLOR,
  SF_PRO_DISPLAY_BOLD,
  HORIZONTALMARGIN,
  PRIMARY_COLOR,
  DIVIDER_COLOR,
  SECONDRY_COLOR,
  SF_PRO_DISPLAY,
  SF_PRO_DISPLAY_SEMIBOLD,
} from '../shared/AppTheme';

export default StyleSheet.create({
  headerTitle: {
    fontFamily: SF_PRO_DISPLAY_BOLD,
    lineHeight: 24,
    letterSpacing: -0.38,
  },
  header: {
    fontSize: 19,
    color: 'white',
  },
  container: {
    flex: 1,
    backgroundColor: PRODUC_COLOR,
  },
  paymentContainer: {
    marginHorizontal: HORIZONTALMARGIN,
    paddingHorizontal: HORIZONTALMARGIN,
    paddingVertical: HORIZONTALMARGIN,
    marginRight: 12,
    borderRadius: 8,
    backgroundColor: '#4CAD90',
    marginTop: 20,
    shadowColor: '#000000',
    shadowOpacity: 0.1,
    shadowRadius: 2,
    shadowOffset: {
      height: 1,
      width: 0,
    },
  },
  paymentInfo: {
    flexDirection: 'row',
    marginTop: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    fontSize: 16,
    color: 'white',
    flex: 1,
  },
  text: {
    fontSize: 16,
    marginLeft: 8,
    color: 'white',
    flex: 1,
  },
  divider: {
    borderBottomColor: DIVIDER_COLOR,
    borderBottomWidth: 1,
    marginVertical: HORIZONTALMARGIN,
  },
  secureText: {
    fontSize: 16,
    marginLeft: 10,
    marginVertical: 15,
    fontWeight: '700',
    textAlign: 'left',
    color: 'black',
  },
  btnOnlinePay: {
    marginHorizontal: HORIZONTALMARGIN,
    borderRadius: 18,
    marginTop: HORIZONTALMARGIN,
    padding: 8,
  },
  payOnline: {
    fontSize: 16,
    fontFamily: SF_PRO_DISPLAY_SEMIBOLD,
  },
  paymentBtn: {
    flexDirection: 'row',
    borderRightWidth: 1.5,
    borderLeftWidth: 1.5,
    borderBottomWidth: 1.5,
    borderColor: '#E0E0E0',
  },
  paymentBtnText: {
    flex: 4,
    marginVertical: 8,
    marginLeft: 5,
  },
  paymentText1: {
    fontWeight: 'bold',
    color: 'black',
    fontSize: 18,
  },
  paymentText2: {
    fontSize: 14,
    color: 'gray',
  },
  paymentText2: {
    fontSize: 14,
    color: 'gray',
  },
  dmWalletGreen: {
    fontSize: 14,
    color: SECONDRY_COLOR,
    top: 20,
    right: 10,
    fontWeight: 'bold',
  },

  dmWalletGreen: {
    fontSize: 14,
    color: SECONDRY_COLOR,
    top: 20,
    right: 10,
    fontWeight: 'bold',
  },
  dmWalletRed: {
    fontSize: 14,
    color: 'red',
    top: 20,
    right: 10,
    fontWeight: 'bold',
  },
  imageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
