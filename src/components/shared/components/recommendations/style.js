import { StyleSheet, Platform } from 'react-native';
import { PRIMARY_COLOR, SF_PRO_DISPLAY_BOLD, SF_PRO_DISPLAY_MEDIUM, HORIZONTALMARGIN } from '../../AppTheme';

export default StyleSheet.create({
    titleContainer:{
        flexDirection: 'row',
        marginTop: 18,
        // alignContent: 'center',
        justifyContent: 'space-between',
    },
    popContainer:{
        marginLeft: HORIZONTALMARGIN,
    },
    close: {
        position: 'absolute',
        right: 8,
        top: 4,
        padding: 4,
      },
      outStockTitlt: {
        color: '#DB6032',
        textAlign: 'center',
        marginTop: 10,
        paddingHorizontal: 17,
      },
      outStockMsg: {
        color: PRIMARY_COLOR,
        marginTop: 12,
        lineHeight: 24,
        fontSize: 14,
        textAlign: 'center',
        letterSpacing: 0.07,
      },
      outStockOuterContainer: {
        backgroundColor: '#00000099',
        alignItems: 'center',
        // justifyContent: 'center',
        padding: 10,
        flex: 1,
      },
      outStockModalInContainer: {
        backgroundColor: 'white',
        marginTop: '40%',
        paddingHorizontal: 17,
        paddingVertical: 20,
        width: 240,
        alignContent: 'center',
        borderRadius: 4,
      },
    recommandTitle:{  
        fontSize:19,
        letterSpacing:0.456,
        lineHeight:24,
        color: '#5F5F5F',
        marginLeft: HORIZONTALMARGIN,
        fontWeight:'bold'
    },
    viewAllContainer:{
        flexDirection: 'row',
        marginRight: HORIZONTALMARGIN,
        alignItems: 'center',
    },
    viewAll:{
        color: '#61B9A1',
        fontSize: 16,
    },
    drowdowArrow:{
        marginLeft: 4,
    },
    recomandList:{
        flex: 1,
        paddingBottom: 8,
    },
    recItemCon:{
        width: 145,
        height: 280,
        flex: 1,   
        paddingHorizontal: 8, 
        paddingTop: 10,
        marginTop: 18,
        marginRight: 14,
        // paddingBottom: 46
    },
    prdImgContainer:{
        justifyContent: 'center',
        alignItems: 'center',
    },
    productImg:{
        height: 92,
        width: 92,
    },
    productName:{
        marginTop: HORIZONTALMARGIN,
        fontSize: 15,
        color: '#868686',
        marginTop: Platform.OS == "ios" ? 6 : 0,
        lineHeight: 20,
        letterSpacing:0.34
    },
    offerTextContainer:{
        borderRadius: 4,
        overflow: 'hidden',
        position: 'absolute',
        top: -4,
        left: 0,
    },
    offertext:{
        fontSize: 12,
        color: 'white',
        paddingHorizontal: 4,
        paddingVertical: 2,
        backgroundColor: '#F2933D',
    },
    productDec:{
        fontSize: 15,
        color: PRIMARY_COLOR,
        marginTop: Platform.OS == "ios" ? 6 : 0,
        lineHeight: 20,
        letterSpacing:0.34
    },
    qnty:{
        fontSize: 14, 
        color: '#868686',
        marginTop: Platform.OS == "ios" ? 6 : 0,
        lineHeight: 20,
        letterSpacing:0.34
    },
    dropdownContainer:{
        backgroundColor: '#F4F4F4',
        flexDirection: 'row',
        paddingVertical: 4,
        paddingHorizontal: 8,
        alignSelf:'baseline',
        borderRadius: 6,
        marginTop: 8,
        alignItems: 'center'
    },
    drdText:{
        fontSize: 17,
        lineHeight: 24,
        letterSpacing: -0.41,
        paddingRight: 6,
    },
    priceContainer:{
        flexDirection: 'row',
        marginTop: 8,
        alignItems: 'center',
    },
    price:{
        color: '#DB6027',
        fontSize: 15,
        lineHeight: 20,
    },
    offerPrice:{
        fontSize: 12,
        lineHeight: 16,
        color: '#5F5F5F',
        textDecorationLine: 'line-through',
        marginLeft: 4,
    },
    btn:{
        // height:40,
        padding: 5,
        borderRadius: 6,
        position: 'absolute',
        bottom: 8,
        left: 8,
        right: 8,
        justifyContent: 'center',
        alignItems:'center'
    },
    btnDisable:{
        padding: 5,
        borderRadius: 6,
        position: 'absolute',
        bottom: 8,
        left: 8,
        right: 8,
        justifyContent: 'center',
        backgroundColor:'#D3d3d3',
        alignItems:'center'
    },
    btnAddDisable:{
        fontSize: 18,
        lineHeight: 24,
        color: '#5F5F5F',
        fontFamily: SF_PRO_DISPLAY_MEDIUM,
        // borderWidth:1
    },
    btnAdd:{
        fontSize: 18,
        lineHeight: 24,
        color: 'white',
        fontFamily: SF_PRO_DISPLAY_MEDIUM,
        // borderWidth:1
    },
  
    // added cart button
    addButtonContainer:{
        borderRadius: 6,
        overflow: 'hidden',
        position: 'absolute',
        flexDirection: 'row',
        bottom: 8,
        left: 8,
        right: 8,
        justifyContent: 'center',
    },
    btnText:{
    },
    btnAddSub:{
        fontSize: 17,
        color: 'white',
        fontFamily: SF_PRO_DISPLAY_MEDIUM,
        paddingBottom: 8,
        paddingTop: 6,
        paddingHorizontal: 10,
        textAlign: 'center',
    },
    qty:{
        lineHeight: 24,
        letterSpacing: -0.41,
        color: '#4CAD91',
        backgroundColor: '#E6F9F3',
        borderRadius: 0,
        fontSize: 17,
        paddingHorizontal: 0,
        minWidth: 30,
        textAlign: 'center',
        paddingTop: 4,
    },
    leftButton:{
        borderRadius: 8,
        padding: 0,
        overflow: 'hidden',
        borderBottomRightRadius: 0,
        borderTopRightRadius: 0,
    },
    rightButton:{
        padding: 0,
        borderBottomLeftRadius: 0,
        borderTopLeftRadius: 0,
        borderRadius: 8,
    },
    overlay: {
        position: "absolute",
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "gray",
        opacity: 0.9,
      },
});