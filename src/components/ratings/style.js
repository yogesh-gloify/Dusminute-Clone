import {StyleSheet} from 'react-native';
import {
  SF_PRO_DISPLAY_BOLD,
  PRODUC_COLOR,
  HORIZONTALMARGIN,
  SF_PRO_DISPLAY,
  SF_PRO_DISPLAY_MEDIUM,
  SECONDRY_COLOR,
} from '../shared/AppTheme';

export default StyleSheet.create({
  headerTitle: {
    fontFamily: SF_PRO_DISPLAY_BOLD,
  },
  container: {
    backgroundColor: PRODUC_COLOR,
    height: '100%',
    width: '100%',
  },
  imgContainer: {
    width: '95%',
    marginHorizontal: '2.5%',
    height: 235,
    marginTop: 10,
  },
  aboutDesc: {
    marginTop: 10,
    marginHorizontal: 10,
    fontSize: 15,
    color: 'gray',
  },
  linkContainer: {
    marginTop: 10,
    marginLeft: 10,
    // flex: 1,
  },
  linkText: {
    fontSize: 24,
    marginBottom: 30,
    marginTop: 20,
    textAlign: 'center',
  },
  input: {
    height: 130,
    borderColor: '#adb0b8',
    borderWidth: 1,
    marginTop: HORIZONTALMARGIN,
    borderRadius: 4,
    paddingHorizontal: HORIZONTALMARGIN,
    width: '80%',
    backgroundColor: 'white',
    fontSize: 16,
    fontFamily: SF_PRO_DISPLAY_MEDIUM,
    borderRadius: 10,
  },
  btnSubmit: {
    width: 110,
    borderRadius: 6,
    paddingVertical: 6,
    alignSelf: 'center',
    marginTop: 20,
    backgroundColor: SECONDRY_COLOR,
    height: 40,
  },
  submit: {
    fontFamily: SF_PRO_DISPLAY,
    letterSpacing: 0.3,
  },
});
