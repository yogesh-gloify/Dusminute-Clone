import { StyleSheet } from 'react-native';
import { PRODUC_COLOR, HORIZONTALMARGIN, PRIMARY_COLOR, SF_PRO_DISPLAY_MEDIUM, SF_PRO_DISPLAY_SEMIBOLD } from '../shared/AppTheme';

export default StyleSheet.create({
    container: {
        backgroundColor: PRODUC_COLOR,
        alignItems: 'center',
        flex: 1,
        paddingTop: 60,
    },
    close:{
        alignSelf: 'flex-end',
        marginRight: 24,
    },
    orderImage:{
        width: 200,
        height: 150,
    },
    orderSuccess:{
        fontSize: 19,
        color: PRIMARY_COLOR,
        marginTop: 24,
    },
    itemList:{
        marginTop: HORIZONTALMARGIN,
        width: 220,
        fontSize: 16,
        color: '#818181',
        textAlign: 'center',
        alignSelf:'center',
        lineHeight: 24,
    },
    showProfileMsg:{
        fontSize: 14,
        color: '#979797',
        marginTop: 2,
        textAlign: 'center',
        lineHeight: 20,
        // letterSpacing: -0.34,
    },
    profileContainer:{
        alignSelf: 'center',
        flexDirection: 'row',
    },
    profile:{
        color: '#3A4357',
    },
    addSubscription:{
        paddingVertical: 12,
        width: 165,
        borderRadius: 6,
        marginTop: 32,
    },
    btnAddSub:{
        fontSize: 17,
        fontFamily: SF_PRO_DISPLAY_MEDIUM,
    },
    recommanText:{
        marginTop: 65,
        color: '#3A4357',
        fontSize: 16,
        alignSelf: 'flex-start',
        marginHorizontal: HORIZONTALMARGIN,
    },
    recomandListContainer:{
        marginTop: HORIZONTALMARGIN,
        flex: 1,
    },
    cardView:{
        marginTop: 0,
        paddingBottom: 8,
        paddingHorizontal: 8,
        paddingVertical: 8,
        marginRight: 12,
        borderRadius: 8,
        width: 276,
      
    },
    itemRecContainer:{
        flexDirection: 'row',
        // flex: 1,
    },
    itemOffer:{
        position: 'absolute',
        marginLeft: 4,
        marginTop: 4,
    },
    prdName:{
        color: '#868686',
        fontSize: 14,
        width: 128,
        paddingRight: 6,
        textTransform: 'capitalize'
    },
    prdDes:{
        fontSize: 14,
        color: PRIMARY_COLOR,
        lineHeight: 20,
    },  
    qty:{
        fontSize: 14,
        color: '#868686',
        marginTop: 2,
    },
    bookContainer:{
        marginTop: 8,
        paddingBottom: 8,
        flexDirection: 'row',
        // alignItems: 'center',
        height: 34,
    },
    offerPriceRec:{
        color:  '#DB6027',
        fontSize: 14,
        // lineHeight: 24,
        letterSpacing: 0.07,
    },
    price:{
        fontSize: 12,
        lineHeight: 16,
        letterSpacing: 0.06,
        color: '#5F5F5F',
        textDecorationLine: 'line-through',
        marginLeft: 4,
    },
    offerText:{
        paddingHorizontal: 4,
        paddingVertical: 2,
        fontSize: 12,
        lineHeight: 16,
        letterSpacing: 0.06,
        color: 'white',
        backgroundColor: '#FA9334',
        borderRadius: 3,
        overflow: 'hidden',        
        position: 'absolute',
        marginLeft: 4,
        marginTop: 4,
    },
    bookNowButton:{
        width: 60,
        position: 'absolute',
        right: 0,
        backgroundColor: 'transparent',
        bottom: 20
    },
    btnBook:{
        color: '#4CAD90',
        fontSize: 14,
        letterSpacing: -0.33,
        lineHeight: 20,
        fontFamily: SF_PRO_DISPLAY_SEMIBOLD, 
    },
});