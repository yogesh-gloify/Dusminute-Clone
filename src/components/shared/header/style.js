import {StyleSheet, Platform} from 'react-native';
import {NEGATIVE_COLOR, PRIMARY_COLOR, SECONDRY_COLOR} from '../AppTheme';

export default StyleSheet.create({
  header: {
    height: Platform.select({ios: 84, android: 84}),
  },
  headerSection: {
    marginTop: Platform.select({ios: 25, android: 24}),
    paddingLeft: 6,
    paddingRight: 6,
    flexDirection: 'row',
    height: Platform.select({ios: 64, android: 70}),
    borderColor: 'white',
    // borderBottomWidth: 1,
    // shadowOpacity: 0.3,
    // shadowRadius: 2,
    // shadowColor: '#909090',
    // shadowOffset: { height: 0, width: 0 },
    // elevation: 3,
  },
  leftPanel: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  rightPanel: {
    flexDirection: 'row',
    alignItems: 'stretch',
    justifyContent: 'flex-end',
    flex: 0.4,
    position: 'relative',
  },
  title: {
    // justifyContent: 'flex-end',
    alignItems: 'center',
    marginBottom: 4,
    flexDirection: 'row',
    flex: 1,
  },
  titleText: {
    fontSize: 17,
    textAlign: 'center',
    color: PRIMARY_COLOR,
    textTransform: 'capitalize',
    lineHeight: 24,
    letterSpacing: 0.38,
  },
  drowdowArrow: {
    marginTop: Platform.select({ios: 8, android: 2}),
    marginLeft: 4,
    marginRight: 20,
  },
  actionButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 10,
    paddingRight: 10,
  },
  disabled: {
    opacity: Platform.select({ios: 0.75, android: 0.65}),
  },
  dottedBorderGreen: {
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: SECONDRY_COLOR,
    margin: -2,
    marginBottom: 0,
  },
  dottedBorderRed: {
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: NEGATIVE_COLOR,
    margin: -2,
    marginBottom: 0,
  },
  dottedBorderColor: (color) => ({
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: color,
    margin: -2,
    marginBottom: 0,
    paddingLeft: 2,
  }),
});
