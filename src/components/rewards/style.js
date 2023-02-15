import {StyleSheet} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import {
  SF_PRO_DISPLAY_BOLD,
  PRODUC_COLOR,
  HORIZONTALMARGIN,
  SF_PRO_DISPLAY_MEDIUM,
  PRIMARY_COLOR,
  SF_PRO_DISPLAY_SEMIBOLD,
  SECONDRY_COLOR,
  SF_PRO_DISPLAY,
  BORDER_COLOR,
  ICON_COLOR,
} from '../shared/AppTheme';

export default StyleSheet.create({
  headerTitle: {
    fontFamily: SF_PRO_DISPLAY_BOLD,
  },
  styleSlider: {
    marginTop: 22,
    marginBottom: 10,
  },
  cardWrapper: {
    marginVertical: 10,
    marginHorizontal: 15,
    elevation: 3,
    shadowOpacity: 0.3,
    shadowRadius: 16,
    shadowColor: 'rgba(31,31,31,0.08)',
    shadowOffset: {height: 0, width: 0},
  },
  imageWrapper: {
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
    backgroundColor: '#D3D3D3',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  textWrapper: {
    backgroundColor: 'white',
    height: 70,
    width: '100%',
    borderBottomEndRadius: 10,
    borderBottomStartRadius: 10,
    justifyContent: 'center',
  },
  timerWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  rewardImage: {
    width: '100%',
    height: 150,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    resizeMode: 'stretch',
  },
  rewardDetailsImage: {
    width: '100%',
    height: 180,
    resizeMode: 'stretch',
  },
  progrssBar: {
    flex: 1,
    backgroundColor: 'white',
  },
});
