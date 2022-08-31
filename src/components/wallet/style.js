import {StyleSheet} from 'react-native';
import {
  HORIZONTALMARGIN,
  PRIMARY_COLOR,
  SECONDRY_COLOR,
  PRODUC_COLOR,
  DIVIDER_COLOR,
  YELLOW_COLOR,
  SF_PRO_DISPLAY_BOLD,
} from '../shared/AppTheme';

export default StyleSheet.create({
  container: {
    backgroundColor: PRODUC_COLOR,
    paddingTop: 10,
    paddingHorizontal: HORIZONTALMARGIN,
    paddingBottom: 10,
  },
  headerTitle: {
    fontFamily: SF_PRO_DISPLAY_BOLD,
    backgroundColor: 'white',
  },
  fontMain: {
    fontSize: 24,
  },

  fontTitle: {
    fontWeight: 'bold',
    color: '#374755',
    fontSize: 18,
    marginBottom: 10,
  },

  message: {
    marginTop: 5,
    color: YELLOW_COLOR,
    fontSize: 15,
  },

  addAmountTitle: {
    color: '#374755',
    fontSize: 18,
    marginBottom: -10,
    fontWeight: 'bold',
  },

  amountTag: {
    color: 'black',
    fontSize: 15,
  },
  fontSub: {
    fontSize: 16,
  },

  amountTagContainer: {
    height: 35,
    width: 70,
    borderColor: '#D3D3D3',
    borderWidth: 1,
    borderRadius: 3,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  container2: {
    backgroundColor: 'white',
    paddingTop: 10,
    paddingHorizontal: HORIZONTALMARGIN,
    paddingBottom: 20,
  },
  firstInput: {
    marginTop: 25,
  },
  input: {
    height: 50,
  },
  createAccount: {
    flex: 1,
  },
  button: {
    marginTop: 15,
  },
  headSub: {
    marginTop: 5,
    textAlign: 'center',
  },
  orderFotterView: {
    padding: 20,
  },
  viewMore: {
    alignSelf: 'center',
    fontSize: 14,
    color: '#6b6b6b',
    textDecorationLine: 'underline',
    letterSpacing: 0.3,
    paddingBottom: 24,
  },
});
