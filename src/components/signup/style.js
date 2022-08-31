import { StyleSheet } from 'react-native';
import { HORIZONTALMARGIN, PRODUC_COLOR, SF_PRO_DISPLAY_MEDIUM } from '../shared/AppTheme';

export default StyleSheet.create({
    mainContainer:{
        backgroundColor: 'white',
    },
    container: {
        paddingTop: '20%',
        paddingBottom: 20,
        alignItems: 'center',
        marginHorizontal: HORIZONTALMARGIN,
    },
    logo:{
        height: 60,
        width: 60,
    },
    tabContainer:{
        flexDirection: 'row',
        marginHorizontal: 30,
        marginTop: 10,
    },
    tabView:{
        flex:1, 
        justifyContent: 'center',
        alignItems: "center",
        borderColor: '#00D0C0', 
        borderWidth: 1,
        borderTopLeftRadius: 20, 
        borderBottomLeftRadius: 20
    },
    tabViewRight:{
        borderTopLeftRadius: 0, 
        borderBottomLeftRadius: 0,
        borderTopRightRadius:20,
         borderBottomRightRadius:20
    },
    tabLabel:{
        paddingVertical: 10,
        fontSize: 16,
    },
    viewContainer:{
        // flex: 1,
    },
    viewInnerContainer:{
        flex: 1,
        marginTop: 20,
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
    forgotPass:{
        fontSize: 16,
        textDecorationLine: 'underline',
        textAlign: 'center',
        paddingVertical: 10,
        color: 'black',
    }
});