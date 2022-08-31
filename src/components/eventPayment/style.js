import { StyleSheet } from 'react-native';
import { SF_PRO_DISPLAY_BOLD, PRODUC_COLOR, HORIZONTALMARGIN, PRIMARY_COLOR, SF_PRO_DISPLAY_MEDIUM, SF_PRO_DISPLAY_SEMIBOLD, DIVIDER_COLOR } from '../shared/AppTheme';

export default StyleSheet.create({
    headerTitle:{
        fontFamily: SF_PRO_DISPLAY_BOLD,
        lineHeight: 24,
        letterSpacing: 0.3,
        // color: 'black',
    },
    container:{
        flex: 1,
        backgroundColor: PRODUC_COLOR,
        // paddingHorizontal: HORIZONTALMARGIN,
    },
    
    cardView:{
        marginHorizontal: HORIZONTALMARGIN,
        paddingHorizontal: HORIZONTALMARGIN,
        paddingVertical: HORIZONTALMARGIN,
        marginRight: 12,
        borderRadius: 8,
        backgroundColor: '#4CAD90',
        marginTop: 20,
        shadowColor: "#000000",
        shadowOpacity: 0.1,
        shadowRadius: 2,
        shadowOffset: {
          height: 1,
          width: 0
        }
    },
    paymentInfo:{
        flexDirection: 'row',
        marginTop: 10,
        justifyContent:'center',
        alignItems:'center'
    },
    title:{
        fontSize: 16,
        color: 'white',
        flex:1
    },
    text:{
        fontSize: 16,
        color: 'white',
        marginLeft: 8,
        flex: 1,
        // lineHeight: 24,
    },
    secureContainer:{
        paddingVertical: HORIZONTALMARGIN,
        paddingHorizontal:20
    },
    divider:{
        borderBottomColor: DIVIDER_COLOR,
        borderBottomWidth: 1,
        marginVertical: HORIZONTALMARGIN,
    },
    fotterText:{
        fontSize: 13,
        lineHeight: 20,
        color: PRIMARY_COLOR,
    },
    header: {
        fontSize: 19,
        color: 'white',
    },
    
    shippingAddressContainer:{
        flexDirection: 'row',
        alignItems: 'center',
    },
    shippingAddress:{
        marginLeft: 6,
    },
    btnPayNow:{
        marginTop: HORIZONTALMARGIN,
        borderRadius: 18,
    },
    payNow:{
        fontFamily: SF_PRO_DISPLAY_MEDIUM,
        fontSize: 16,
    },
  
    btnOnlinePay:{
        marginHorizontal: HORIZONTALMARGIN,
        borderRadius: 18,
        marginTop: HORIZONTALMARGIN,
        padding: 8,
    },
    payOnline:{
        fontSize: 16,
        fontFamily: SF_PRO_DISPLAY_SEMIBOLD
    },
    // paymentBtn:{
    //     flexDirection:'row',
    //     borderRightWidth:1.5, 
    //     borderLeftWidth:1.5, 
    //     borderBottomWidth:1.5,
    //     borderColor:'#E0E0E0'
    // },
    secureText:{
        fontSize: 16,
        marginLeft:10,
        marginVertical:15,
        fontWeight:'700',
        textAlign: 'left',
        color: 'black',
    },
  
    paymentBtn:{
        flexDirection:'row',
        borderRightWidth:1.5, 
        borderLeftWidth:1.5, 
        borderBottomWidth:1.5,
        borderColor:'#E0E0E0'
    },
    paymentBtnText : {
        flex:4, 
        marginVertical:8, 
        marginLeft:5
    },
    paymentText1: {
        fontWeight:'bold', color:'black', fontSize:18
    },
    paymentText2: {
        fontSize:14, 
        color:'gray'
    },
    imageContainer: {
        flex:1,justifyContent:'center', alignItems:'center'
    }
});