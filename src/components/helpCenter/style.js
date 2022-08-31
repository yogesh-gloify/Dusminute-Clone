import { StyleSheet } from 'react-native';
import { SF_PRO_DISPLAY_MEDIUM, PRODUC_COLOR, HORIZONTALMARGIN, PRIMARY_COLOR, SF_PRO_DISPLAY_BOLD } from '../shared/AppTheme';

export default StyleSheet.create({
    headerTitle:{
        fontFamily: SF_PRO_DISPLAY_BOLD,
        lineHeight: 24,
        letterSpacing: 0.3
    },
    container:{
        flex: 1,
        backgroundColor: PRODUC_COLOR,
    },
    actionButton:{
        flexDirection: 'row',
        backgroundColor: 'white',
        alignItems: "center",
        justifyContent: 'space-between',
        paddingHorizontal: HORIZONTALMARGIN,
        paddingVertical: 12,
    },
    btnText:{
        fontSize: 15,
        color: PRIMARY_COLOR,
        letterSpacing: 0.3,
    },
    btnPreviousOrder:{
        marginTop: 20,
    },
    otherHelp:{
        marginTop: 24,
        color: '#7b7b7b',
        fontSize: 16,
        letterSpacing: 0.4,
        marginHorizontal: HORIZONTALMARGIN
    },
    btnOtherHelp:{
        marginTop: 8,
    },
    btnfaq:{
        borderTopColor: '#ececec',
        borderTopWidth: 1,
    }
});