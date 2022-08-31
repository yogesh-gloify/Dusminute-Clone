import { StyleSheet, Dimensions } from 'react-native';
import { SF_PRO_DISPLAY_BOLD } from '../shared/AppTheme';
var { height, width } = Dimensions.get("screen");

export default StyleSheet.create({
    headerTitle:{
        fontFamily: SF_PRO_DISPLAY_BOLD,
    },
    webPage: {
        width: width// * 1.9,
    }
});