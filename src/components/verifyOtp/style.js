import { StyleSheet } from 'react-native';
import { SECONDRY_COLOR, PRIMARY_COLOR } from '../shared/AppTheme';

export default StyleSheet.create({
    container: {
        paddingLeft: 15,
        paddingRight: 15,
        paddingTop: 10,
        flex: 1,
    },
    accountText:{
        fontSize: 28,
        letterSpacing: 0.87,
        lineHeight: 36,
        textAlign: 'center',
    },
    msgText:{
        fontSize: 16,
        marginTop: 22,
        lineHeight: 22,
        textAlign: 'center',
    },
    otpContaiiner:{
        flexDirection: 'row',
        marginTop: 32,
    },
    otpInput:{
        borderColor: '#D7D7D7',
        fontSize: 16,
        // paddingTop: 12,
        // paddingBottom: 12,
        flex: 1,
        marginLeft: 8,
        lineHeight: 22,
    },
    underlineStyleBase: {
        width: 50,
        height: 38,
        borderWidth: 1,
        borderRadius: 3,
        borderBottomWidth: 1,
        color: PRIMARY_COLOR,
        borderColor: '#D7D7D7',
    },
    validText:{
        marginTop: 32,
        textAlign: 'center',
        lineHeight: 22,
        color: '#5F5F5F',
        fontSize: 16,
    },
    btnNewCode:{
        marginTop: 22,
        color: SECONDRY_COLOR,
        fontSize: 14,
        letterSpacing: -0.33,
        lineHeight: 20,
        textAlign: "center",
        padding: 10,
    },
    btnVerify:{
        padding: 12,
        borderRadius: 6,
    },
    bottom:{
        justifyContent: 'flex-end',
        marginBottom: 40,
        flex: 1,
        fontSize: 17,
    }
});