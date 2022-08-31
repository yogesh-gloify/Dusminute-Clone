import { StyleSheet } from 'react-native';
import { SF_PRO_DISPLAY_BOLD, SF_PRO_DISPLAY_MEDIUM, PRODUC_COLOR, HORIZONTALMARGIN, PRIMARY_COLOR } from '../shared/AppTheme';

export default StyleSheet.create({
    headerTitle:{
        fontFamily: SF_PRO_DISPLAY_BOLD,
        lineHeight: 24,
    },
    container:{
        flex: 1,
        backgroundColor: PRODUC_COLOR,
    },
    progrssBar:{
        flex: 1
    },
    orderItem:{
        marginTop: HORIZONTALMARGIN,
        paddingVertical: HORIZONTALMARGIN,
        backgroundColor: 'white',
    },
    ordertDetailTile:{
        flexDirection: 'row',
        paddingHorizontal: HORIZONTALMARGIN,
        // alignItems: 'center',
    },
    orderLeftPanel:{
        marginLeft: 8,
        marginBottom: 12,
        flex: 1
    },
    orderId:{
        fontSize: 16,
        color: '#394151',
    },
    date:{
        fontSize: 14,
        color: 'dimgrey',
        marginTop: 6,
    },
    orderStatus: {
        fontSize: 16,
        color: '#357e64',
    },
    divider:{
        borderBottomWidth: 1,
        borderColor: '#ececec',
        // marginBottom: HORIZONTALMARGIN,
    },
    orderItemList:{
        paddingHorizontal: HORIZONTALMARGIN,
        marginTop: HORIZONTALMARGIN,
    },
    orderItemInnerList:{
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    rightPriceContainer:{
        alignItems: 'flex-end',
    },
    prdName:{
        fontSize: 15,
        marginBottom: 8,
        color: '#616161',
        textTransform: 'capitalize'
    },
    sunTotal:{
        color: '#5f5f5f',
    },
    discount:{
        color: '#818181'
    },
    total:{
        color: '#323b4c',
    },
    reverdPointContainer:{
        backgroundColor: PRODUC_COLOR,
        paddingHorizontal: HORIZONTALMARGIN,
        paddingVertical: 10,
        justifyContent: 'space-between',
        flexDirection: 'row',
    },
    rewardPointTxt:{
        fontSize: 16,
        color: '#5f5f5f',
    },
    viewLess:{
        fontSize: 14,
        color: '#959595',
        textDecorationLine: 'underline',
        paddingHorizontal: HORIZONTALMARGIN,
        paddingVertical: HORIZONTALMARGIN,
    },
    helpOrderStatusContainer:{
        flexDirection: 'row',
        backgroundColor: 'white',
        paddingHorizontal: HORIZONTALMARGIN,
        paddingVertical: HORIZONTALMARGIN,
        justifyContent: 'space-between'
    },
    help:{
        color: '#4cad91',
        fontSize: 16,
    },
    orderFinalStatus:{
        color: '#db6032',
        fontSize: 16,
    },
    orderDetaile:{
        marginTop: HORIZONTALMARGIN,
        paddingHorizontal: HORIZONTALMARGIN,
        flexDirection: 'row',
    },
    ItemList:{
        flex: 1,
        flexDirection: 'row',
        alignItems: 'flex-end'
    },
    paymentStatus:{
        flex: 0.3,
        alignItems: 'flex-end',
    },
    paumentStatusTxt:{
        color: '#3f4857',
        fontSize: 16,
        textAlign: "right"
    },
    otherContainer:{
        alignItems: 'center'
    },
    others:{
        color: '#4fae92',
        fontSize: 16,
        lineHeight: 24,
         textDecorationLine: 'underline',
        marginLeft: 10,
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