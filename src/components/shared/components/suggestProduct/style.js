import {StyleSheet} from 'react-native';
import {
  SF_PRO_DISPLAY_BOLD,
  PRODUC_COLOR,
  HORIZONTALMARGIN,
  SF_PRO_DISPLAY_MEDIUM,
  PRIMARY_COLOR,
  SF_PRO_DISPLAY,
} from '../../AppTheme';

export default StyleSheet.create({
  title: {
    fontSize: 25,
    fontFamily: SF_PRO_DISPLAY_BOLD,
    color: '#8E8E8E',
    width: '70%',
    marginTop: 20,
    marginHorizontal: HORIZONTALMARGIN,
    lineHeight: 30,
  },
  subTitle: {
    fontSize: 17,
    fontFamily: SF_PRO_DISPLAY,
    color: '#8E8E8E',
    width: '70%',
    marginTop: 15,
    marginHorizontal: HORIZONTALMARGIN,
  },
  btn: {
    width: '50%',
    borderRadius: 10,
    height: 45,
    marginTop: 30,
    marginHorizontal: HORIZONTALMARGIN,
  },
  image: {
    width: 200,
    height: 200,
    position: 'absolute',
    bottom: -50,
    right: -10,
  },
});
