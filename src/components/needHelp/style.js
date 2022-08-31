import {StyleSheet} from 'react-native';
import {
  SF_PRO_DISPLAY_MEDIUM,
  PRODUC_COLOR,
  HORIZONTALMARGIN,
  SF_PRO_DISPLAY_SEMIBOLD,
  SF_PRO_DISPLAY,
  SF_PRO_DISPLAY_BOLD,
} from '../shared/AppTheme';

export default StyleSheet.create({
  headerTitle: {
    fontFamily: SF_PRO_DISPLAY_BOLD,
    lineHeight: 24,
    letterSpacing: 0.3,
    color: 'black',
  },
  container: {
    backgroundColor: PRODUC_COLOR,
    flex: 1,
    paddingHorizontal: 8,
  },
  cardView: {
    backgroundColor: 'white',
    alignItems: 'center',
    borderRadius: 6,
    paddingBottom: 40,
  },
  logo: {
    height: 60,
    width: 60,
    marginTop: HORIZONTALMARGIN,
  },
  helpText: {
    marginTop: 10,
    letterSpacing: 0.3,
  },
  callContainer: {
    marginTop: HORIZONTALMARGIN,
    marginHorizontal: HORIZONTALMARGIN,
    paddingVertical: 12,
    flex: 1,
    alignSelf: 'stretch',
    justifyContent: 'center',
    flexDirection: 'row',
    backgroundColor: '#4cad91',
    borderRadius: 6,
  },
  clickToCall: {
    color: 'white',
    marginLeft: 10,
  },
  availableTime: {
    fontSize: 14,
    color: '#636363',
    marginTop: 12,
  },
  dayTime: {
    color: '#5f5f5f',
  },
  emailContainer: {
    marginTop: 24,
    alignSelf: 'stretch',
    marginHorizontal: 8,
  },
  emailHeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderColor: '#d1eae2',
    borderWidth: 1,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },
  title: {
    color: '#357e64',
    marginLeft: HORIZONTALMARGIN,
  },
  catmsgContainer: {
    borderColor: '#d1eae2',
    borderWidth: 1,
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  category: {
    fontSize: 16,
    marginTop: 12,
    color: '#5f5f5f',
  },
  chckMain: {
    flexDirection: 'row',
    // flex: 1,
    // justifyContent: 'space-between',
  },
  chckContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    flex: 1,
  },
  chckContainer2: {
    marginLeft: 10,
  },
  checkbox: {
    height: 20,
    width: 20,
    borderRadius: 3,
    borderColor: '#5f5f5f',
  },
  chcklbl: {
    color: '#343434',
    fontSize: 15,
    marginLeft: 8,
    letterSpacing: 0.5,
    // flex: 1,
  },
  msgContainer: {
    marginTop: HORIZONTALMARGIN,
  },
  input: {
    height: 100,
    borderColor: '#adb0b8',
    borderWidth: 1,
    marginTop: HORIZONTALMARGIN,
    borderRadius: 4,
    paddingHorizontal: HORIZONTALMARGIN,
  },
  btnSubmit: {
    width: 90,
    borderRadius: 6,
    paddingVertical: 6,
    alignSelf: 'center',
    marginTop: 10,
    backgroundColor: '#f2933d',
  },
  submit: {
    fontFamily: SF_PRO_DISPLAY,
    letterSpacing: 0.3,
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
});
