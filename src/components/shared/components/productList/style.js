import { StyleSheet } from 'react-native';
import { PRIMARY_COLOR, SF_PRO_DISPLAY_BOLD, HORIZONTALMARGIN, PRODUC_COLOR, SF_PRO_DISPLAY_MEDIUM } from '../../AppTheme';

export default StyleSheet.create({
    popSocItemView:{
        flexDirection: 'row',
        marginVertical: 8,
    },
    leftpanel:{
        height: 128,
        width: 128,
        borderRadius: 8,
        borderColor: 'rgba(76,173,144,0.2)',
        borderWidth: 1,
        marginLeft: HORIZONTALMARGIN,
        justifyContent: 'center',
        alignItems: 'center',
    },
    rightPanel:{
        marginHorizontal: HORIZONTALMARGIN,
        flex: 1,
    },
    popPImage:{
        height: 111,
        width: 111,
    },
    trueDC : {
        
        flex : 0.3,
        flexDirection : 'row',
        alignItems:'center',
        padding:3,
        justifyContent : 'space-between',
        backgroundColor : '#F0F0F0',
        borderRadius : 5
        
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
    truckImage : {
        height : 23,
        width : 23
    },
    offerText:{
        fontSize: 12,
        paddingHorizontal: 4,
        paddingVertical: 2,
        backgroundColor: '#FA9334',
        color: 'white',
        borderRadius: 3,
        overflow: 'hidden',
        position: 'absolute',
        top: 4,
        left: 4,
        letterSpacing: 0.06,
        lineHeight: 16,
    },
    headName : {
        flex : 0,
        flexDirection : "row",
        justifyContent : 'space-between',
        margin : 0,
        padding : 0
    },
    PopPName:{
        fontSize: 15,
        color: '#868686',
        lineHeight: 20,
        letterSpacing: -0.34,
        flex : 0.7
    },
    Eta : {
        fontSize: 10,
        fontWeight : "bold",
        color: '#868686',
        lineHeight: 20,
        letterSpacing: -0.34,
        
        
    },
    PopPDec:{
        fontSize: 17,
        lineHeight: 24,
        // letterSpacing: -0.38,
        color: PRIMARY_COLOR,
        textTransform: 'capitalize'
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
    unit:{
        marginTop: 2,
        fontSize: 14,
        lineHeight: 20,
        letterSpacing: -0.34,
    },
    rightFotter:{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    rightFotterText:{
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 6,
    },
    offerPrice:{
        fontSize: 16,
        color: '#DB6027',
        lineHeight: 24,
        letterSpacing: -0.38,
    },
    price:{
        marginLeft: 4,
        fontSize: 12,
        color: '#5F5F5F',
        letterSpacing: 0.06,
        lineHeight: 16,
        textDecorationLine: 'line-through',
    },
    btnAdd:{
        width: 80,
        height: 32,
        borderRadius: 6,
        color: 'white',
        padding: 0,
        alignItems: 'center',
    },
    addText:{
        fontSize: 17,
        fontFamily: SF_PRO_DISPLAY_MEDIUM,
        lineHeight: 24,
        letterSpacing: -0.41,
    },
    btnAddDisable:{
        width: 80,
        height: 32,
        borderRadius: 6,
        color: 'white',
        padding: 0,
        alignItems: 'center',
        backgroundColor:'#d3d3d3'
    },
    addTextDisable:{
        fontSize: 17,
        fontFamily: SF_PRO_DISPLAY_MEDIUM,
        lineHeight: 24,
        letterSpacing: -0.41,
        color:'#5F5F5F'
    },
    separator:{
        borderBottomColor: '#F4F4F4',
        borderBottomWidth: 1,
    },
    saleImage:{
        width: 45,
        height: 45,
        alignSelf:"flex-end",
        marginTop:'-4%'
    },

    // added cart button
    addButtonContainer:{
        borderRadius: 6,
        // overflow: 'hidden',
        // position: 'absolute',
        flexDirection: 'row',
        // right: 0,
        // justifyContent: 'center',
        height:32,
    },
    btnText:{},
    btnAddSub:{
        fontSize: 17,
        color: 'white',
        fontFamily: SF_PRO_DISPLAY_MEDIUM,
        paddingBottom: 8,
        paddingTop: 6,
        paddingHorizontal: 9,
        height:32,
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
        minWidth: 25,
        textAlign: 'center',
        paddingTop: 4,
    },
    leftButton:{
        borderRadius: 5,
        padding: 0,
        overflow: 'hidden',
        borderBottomRightRadius: 0,
        borderTopRightRadius: 0,
    },
    rightButton:{
        padding: 0,
        borderBottomLeftRadius: 0,
        borderTopLeftRadius: 0,
        borderRadius: 5,
    },
    // addd cart button eds
});