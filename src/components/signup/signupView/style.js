import { StyleSheet } from 'react-native';
import { SECONDRY_COLOR, HORIZONTALMARGIN, PRIMARY_COLOR } from '../../shared/AppTheme';

export default StyleSheet.create({
    scrollContainer:{
        flex: 1
    },
    container: {
        paddingTop: 30,
        paddingBottom: 20,
        alignItems: 'center',
        marginHorizontal: HORIZONTALMARGIN,
    },
    logo:{
        height: 60,
        width: 60,
    },
    signInText:{
        fontSize: 22,
        marginTop: 18,
    },
    registerText:{
        fontSize: 12,
        marginTop: 10,
        color: '#3e3e3e',
    },
    helpText:{
        fontSize: 14,
        textAlign: 'center',
        width: '70%',
        marginTop: 22,
    },
    firstInput:{
        marginTop: 20,
    },
    input:{
        marginTop: 14,
        // paddingVertical: 7,
    },
    dropDown:{
        flex: 1,
    },
    button:{
        marginTop: 30,
    },
    LoginText:{
        fontSize: 12,
        color: SECONDRY_COLOR,
        marginTop: 2,
    },
    createAccount:{
        flex: 1,
    },
    outerContainer: {
        backgroundColor: '#00000099',
        justifyContent: 'center',
        padding: 10,
        flex: 1,
    },
    progressContainer: {
        alignSelf: 'center',
        paddingHorizontal: 20,
        paddingVertical: 20,
        borderRadius: 2,
        // backgroundColor: 'white',
        width: '100%'
    },
});