import { StyleSheet } from 'react-native';
import { SF_PRO_DISPLAY_BOLD, HORIZONTALMARGIN, PRIMARY_COLOR, SECONDRY_COLOR, PRODUC_COLOR } from '../../AppTheme';

export default StyleSheet.create({
    headerTitle:{
        fontFamily: SF_PRO_DISPLAY_BOLD,
        lineHeight: 24,
        letterSpacing: -0.38,
    },
    mainContainer:{
        backgroundColor: PRODUC_COLOR,
        flex: 1,
    },
    optionContainer:{
        paddingHorizontal: HORIZONTALMARGIN,
        paddingVertical: HORIZONTALMARGIN,
    },
    option:{
        color: PRIMARY_COLOR,
        fontSize: 14,
    },
    divider:{
        borderBottomColor: '#ebebeb', //'#f4f4f4',
        borderBottomWidth: 2,
    },
    progrssBar:{
        flex: 1
    }
});