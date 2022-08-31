import { StyleSheet } from 'react-native';
import { HORIZONTALMARGIN } from '../AppTheme';
var dotHeight = 6;

export default StyleSheet.create({
    sliderContainer:{
        paddingBottom: 0,
        paddingHorizontal: HORIZONTALMARGIN,
    },
    dotstyle:{
        height: dotHeight,
        width: dotHeight,
        borderRadius: dotHeight,
        backgroundColor: '#C5C4C0',
        top: 28,
        marginHorizontal:-20,
        padding: 0,
    },
});