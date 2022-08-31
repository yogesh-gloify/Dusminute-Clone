import { StyleSheet } from 'react-native';
import { PRODUC_COLOR, SF_PRO_DISPLAY_MEDIUM } from '../shared/AppTheme';

export default StyleSheet.create({
    container:{
        backgroundColor: PRODUC_COLOR,
        flex: 1,
        alignItems: 'center',
    },
    failImag:{
        marginTop: 90,
        // width: 116,
        height: 112,
        backgroundColor: 'red'
    },
    paymentError:{
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 26,
    },
    paymentErrotxt:{
        marginLeft: 4,
        fontSize: 20,
        color: '#DB332E',
    },
    msg:{
        marginTop: 20,
        textAlign: 'center',
        lineHeight: 22,
        letterSpacing: 0.33,
        color: '#808180',
        fontSize: 17,
    },
    msgSecond:{
        color: '#9D9D9B',
        marginTop: 20,
        fontSize: 16,
        textAlign: 'center',
    },
    days:{
        fontSize: 16,
    },
    btnTryAgain:{
        padding: 14,
        width: 164,
        marginTop: 34,
        borderRadius: 8,
    },
    trainAgainText:{
        fontSize: 18,
        fontFamily: SF_PRO_DISPLAY_MEDIUM
    }
});