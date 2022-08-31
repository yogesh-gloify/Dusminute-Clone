import { StyleSheet } from 'react-native';
import { SF_PRO_DISPLAY_BOLD, HORIZONTALMARGIN, SF_PRO_DISPLAY_MEDIUM } from '../shared/AppTheme';

export default StyleSheet.create({
    headerTitle:{
        fontFamily: SF_PRO_DISPLAY_BOLD,
    },
    container:{
        marginTop: 80,
        marginHorizontal: HORIZONTALMARGIN,
    },
    forgotPass:{
        fontSize: 20,
        textAlign: 'center',
        marginBottom: 20,
        color: 'black',
    },
    input:{
        paddingVertical: Platform.OS == "ios" ? 6 : 0, 
        borderColor: '#9b9b9b',
        marginTop: HORIZONTALMARGIN,
    },
    btn:{
        padding: 0,
        paddingVertical: 8,
        marginTop: HORIZONTALMARGIN,
    },
    btnText:{
        fontFamily: SF_PRO_DISPLAY_MEDIUM,
        letterSpacing: 0.6,
    },
    otpViewContainer:{
        marginTop: 20,
    },
});