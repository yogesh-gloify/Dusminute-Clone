import { StyleSheet } from 'react-native';
import { SF_PRO_DISPLAY_BOLD, PRODUC_COLOR, HORIZONTALMARGIN, PRIMARY_COLOR, SF_PRO_DISPLAY_MEDIUM, DIVIDER_COLOR } from '../shared/AppTheme';

export default StyleSheet.create({
    headerTitle: {
        fontFamily: SF_PRO_DISPLAY_BOLD,
    },
    progrssBar: {
        flex: 1,
        backgroundColor: 'white',
    },
    container: {
        backgroundColor: PRODUC_COLOR,
        flex: 1,
        paddingBottom: 40,
        paddingTop: 12,
    },
    event:{  
        height:'100%',
        width:'100%',
        // justifyContent:'center',
        // alignItems:'center'
      },
    fruitsVegCont: {
        backgroundColor: 'white',
        marginTop: 6,
        paddingVertical: 12,
    },
    essentialContainer: {
        flex: 1,
        marginLeft: HORIZONTALMARGIN,
        marginRight: HORIZONTALMARGIN,
        marginTop: 10,
    },
    gridMainContainer: {
        borderTopColor: DIVIDER_COLOR,
        borderTopWidth: 1,
        paddingHorizontal: 4,
    },
    gridImage: {
        height: 180, //120
        width: '100%', //100%
        flex: 1,
        borderRadius: 6,
        // marginLeft: 12,
        marginTop: 10,
        // backgroundColor: DIVIDER_COLOR,
    },
    gridName: {
        fontSize: 16,
        color: PRIMARY_COLOR,
        position: 'absolute',
        left: 12,
        top: 16,
        flex: 1,
        // paddingRight: 26,
        fontWeight: 'bold',
        width: "70%",
        lineHeight: 22,
        letterSpacing: 0.29
    },
    GridViewBlockStyle: {
        flex: 1,
        marginHorizontal: 5,
        marginVertical: 1,
        height: 140,
        // alignItems: 'center',
        // borderWidth:1
    },
    essentialsText: {
        textAlign: 'center',
        paddingVertical: 16,
        color: '#357e63',
    },
    cardView: {
        alignItems: 'center',
        marginTop: 0,
        paddingBottom: 8,
        paddingTop: 4,
        minWidth: 107,
        width: '100%',
        minHeight: 135,
        flex: 1,
        // marginRight: 12,
        borderColor: 'rgba(76,173,144,0.2)',
        borderWidth: 2,
        borderRadius: 10,
    },
    prdImage: {
        height: 80,
        width: 70,
    },
    prdName: {
        fontSize: 15,
        textAlign: 'center',
        marginTop: 4,
        color: PRIMARY_COLOR,
        paddingHorizontal: 8,
        textTransform: 'capitalize',
        lineHeight: 18,
        letterSpacing: 0.34
    },
    popularSociContainer: {
        marginTop: HORIZONTALMARGIN,
        // backgroundColor: 'white',
        // flex: 1,
    },
    title: {
        paddingHorizontal: HORIZONTALMARGIN,
        paddingVertical: HORIZONTALMARGIN,
        fontSize: 18,
        lineHeight: 24,
        letterSpacing: 0.38
    },
    popSocItemView: {
        flexDirection: 'row',
        marginVertical: 8,
    },
    separator: {
        borderBottomColor: '#F4F4F4',
        borderBottomWidth: 1,
    },
    leftpanel: {
        height: 128,
        width: 128,
        borderRadius: 8,
        borderColor: 'rgba(76,173,144,0.2)',
        borderWidth: 1,
        marginLeft: HORIZONTALMARGIN,
        justifyContent: 'center',
        alignItems: 'center',
    },
    rightPanel: {
        marginHorizontal: HORIZONTALMARGIN,
        flex: 1,
    },
    popPImage: {
        height: 111,
        width: 111,
    },
    offerText: {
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
    PopPName: {
        fontSize: 14,
        color: '#868686',
        lineHeight: 20,
        letterSpacing: 0.34
    },
    PopPDec: {
        fontSize: 17,
        lineHeight: 24,
        letterSpacing: 0.38,
        color: PRIMARY_COLOR,
        marginRight: 12,
        textTransform: 'capitalize',
    },
    dropdownContainer: {
        backgroundColor: '#F4F4F4',
        flexDirection: 'row',
        paddingVertical: 4,
        paddingHorizontal: 8,
        alignSelf: 'baseline',
        borderRadius: 6,
        marginTop: 8,
        alignItems: 'center'
    },
    drdText: {
        fontSize: 17,
        lineHeight: 24,
        letterSpacing: -0.41,
        paddingRight: 6,
    },
    unit: {
        marginTop: 2,
    },
    rightFotter: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    rightFotterText: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        marginTop: 6,
        alignItems: 'center',
    },
    offerPrice: {
        fontSize: 12,
        lineHeight: 16,
        color: '#5F5F5F',
        textDecorationLine: 'line-through',
        marginLeft: 4,
    },
    price: {
        marginLeft: 4,
        fontSize: 12,
        color: '#5F5F5F',
        textDecorationLine: 'line-through',
        lineHeight: 16,
        letterSpacing: 0.06
    },
    btnAdd: {
        fontSize: 18,
        lineHeight: 24,
        color: 'white',
        fontFamily: SF_PRO_DISPLAY_MEDIUM,
        // borderWidth:1
    },
    addText: {
        fontSize: 17,
        fontFamily: SF_PRO_DISPLAY_MEDIUM,
    },
    btnDisable: {
        width: 80,
        height: 32,
        borderRadius: 6,
        color: 'white',
        padding: 0,
        alignItems: 'center',
        backgroundColor: '#D3d3d3'
    },
    btnAddDisable: {
        fontSize: 17,
        color: '#5F5F5F',
        fontFamily: SF_PRO_DISPLAY_MEDIUM,
        // borderWidth:1
    },
    // added cart button
    addButtonContainer: {
        borderRadius: 6,
        overflow: 'hidden',
        position: 'absolute',
        flexDirection: 'row',
        bottom: 8,
        left: 8,
        right: 8,
        justifyContent: 'center',
    },
    btnText: {
        // padding: 0,
        // paddingHorizontal: 10,
        // paddingVertical: 4,
    },
    btnAddSub: {
        fontSize: 17,
        color: 'white',
        fontFamily: SF_PRO_DISPLAY_MEDIUM,
        paddingBottom: 8,
        paddingTop: 6,
        paddingHorizontal: 10,
        textAlign: 'center',
    },
    qty: {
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
    leftButton: {
        borderRadius: 8,
        padding: 0,
        overflow: 'hidden',
        borderBottomRightRadius: 0,
        borderTopRightRadius: 0,
    },
    rightButton: {
        padding: 0,
        borderBottomLeftRadius: 0,
        borderTopLeftRadius: 0,
        borderRadius: 8,
    },
    // addd cart button
    width100: {
        width: '100%',
    },
    width50: {
        width: '50%',
    },
    width30: {
        width: '33.33%',

    },

    recItemCon: {
        width: 145,
        height: 264,
        flex: 1,
        paddingHorizontal: 8,
        paddingTop: 10,
        marginTop: 18,
        marginRight: 14,
        // paddingBottom: 46
    },
    prdImgContainer: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    productImg: {
        height: 92,
        width: 92,
    },
    offerTextContainer: {
        borderRadius: 4,
        overflow: 'hidden',
        position: 'absolute',
        top: -4,
        left: 0,
    },
    offertext: {
        fontSize: 12,
        color: 'white',
        paddingHorizontal: 4,
        paddingVertical: 2,
        backgroundColor: '#F2933D',
    },
    productName: {
        marginTop: HORIZONTALMARGIN,
        fontSize: 15,
        color: '#868686',
        marginTop: Platform.OS == "ios" ? 6 : 0,
        lineHeight: 20,
        letterSpacing: 0.34
    },
    productDec: {
        fontSize: 15,
        color: PRIMARY_COLOR,
        marginTop: Platform.OS == "ios" ? 6 : 0,
        lineHeight: 20,
        letterSpacing: 0.34
    },
    qnty: {
        fontSize: 14,
        color: '#868686',
        marginTop: Platform.OS == "ios" ? 6 : 0,
        lineHeight: 20,
        letterSpacing: 0.34
    },
    priceContainer: {
        flexDirection: 'row',
        marginTop: 8,
        alignItems: 'center',
    },
    price: {
        color: '#DB6027',
        fontSize: 15,
        lineHeight: 20,
    },
    btn: {
        // height:40,
        padding: 5,
        borderRadius: 6,
        position: 'absolute',
        bottom: 8,
        left: 8,
        right: 8,
        justifyContent: 'center',
        alignItems: 'center'
    },
    viewAllContainer: {
        flexDirection: 'row',
        // marginRight: HORIZONTALMARGIN,
        alignItems: 'center',
    },
    AllContainer: {
        flexDirection: 'row',
        marginRight: HORIZONTALMARGIN,
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    viewAll: {
        color: '#61B9A1',
        fontSize: 16,
    },
});