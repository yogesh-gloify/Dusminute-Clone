import { StyleSheet } from 'react-native';
import { SF_PRO_DISPLAY_MEDIUM, PRODUC_COLOR, HORIZONTALMARGIN, PRIMARY_COLOR, SF_PRO_DISPLAY_BOLD } from '../shared/AppTheme';

export default StyleSheet.create({
    headerTitle:{
        fontFamily: SF_PRO_DISPLAY_BOLD,
        lineHeight: 24,
        letterSpacing: -0.38,
    },
    progrssBar:{
        flex: 1,
    },
    container:{
        backgroundColor: PRODUC_COLOR,
        flex: 1,
    },
    cardView:{
        marginTop: HORIZONTALMARGIN,
        marginHorizontal: 10,
        borderRadius: 4,
        alignItems: 'center',
        paddingHorizontal: HORIZONTALMARGIN,
    },
    referImage:{
        height: 120,
        width: 120,
    },
    title:{
        textAlign: 'center',
        lineHeight: 28,
        letterSpacing: 0.7,
        color: PRIMARY_COLOR,
        marginTop: 12,
    },
    msg:{
        marginTop: HORIZONTALMARGIN,
        fontSize: 16,
        textAlign: 'center',
        lineHeight: 26,
        color: '#696969'
    },
    applicable:{
        fontSize: 14,
        marginTop: HORIZONTALMARGIN,
        color: '#696969'
    },
    yourCode:{
        color: '#db6032',
        marginTop: 24,
    },
    input:{
        borderColor: '#db6032',
        backgroundColor: 'white',
        borderRadius: 8,
        marginTop: 12,
        // paddingVertical: 10,
        // paddingTop: 2,
        letterSpacing: 0.6,
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        width: '80%',
        height: 46
    },
    codeMsg:{
        fontSize: 14,
        textAlign: 'center',
        marginTop: HORIZONTALMARGIN,
        letterSpacing: 0.2,
        lineHeight: 22,
    },
    btnShare:{
        width: '55%',
        paddingVertical: 14,
        borderRadius: 6,
        marginTop: HORIZONTALMARGIN,
    },
    share:{
        fontFamily: SF_PRO_DISPLAY_MEDIUM,
    },
    tc:{
       color: '#d0d0d0',
       textDecorationLine: 'underline', 
       fontSize: 16,
       marginTop: 12,
       paddingBottom: 30
    }
});