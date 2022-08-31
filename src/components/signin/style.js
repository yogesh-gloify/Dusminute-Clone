import { StyleSheet, Platform } from 'react-native';
import { SECONDRY_COLOR } from '../shared/AppTheme';

export default StyleSheet.create({
    container: {
        paddingTop: '25%',
        alignItems: 'center',
        padding: 20,
    },
    logo:{
        height: 60,
        width: 60,
    },
    signInText:{
        fontSize: 22,
        marginTop: 18,
    },
    helpText:{
        fontSize: 14,
        textAlign: 'center',
        width: '70%',
        marginTop: 22,
        lineHeight: 18,
    },
    mobileInput:{
        marginTop: 26,
        paddingVertical: Platform.OS == "ios" ? 6 : 0, 
        borderColor: '#9b9b9b',
    },
    button:{
        marginTop: 26,
    },
    btnGetStarted:{
        flex: 1,
    },
    troubleText:{
        fontSize: 12,
        marginTop: 26,
    },
    clickText:{
        fontSize: 12,
        color: SECONDRY_COLOR,
        marginTop: 2,
    }
});