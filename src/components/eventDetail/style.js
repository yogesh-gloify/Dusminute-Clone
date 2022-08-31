import { StyleSheet } from 'react-native';
import { HORIZONTALMARGIN, ORANGE_COLOR, SF_PRO_DISPLAY_MEDIUM, SECONDRY_COLOR, DIVIDER_COLOR } from '../shared/AppTheme';

export default StyleSheet.create({
    progressbar:{
        flex: 1,
    },
    mainCotainer:{
        flex: 1,
        marginTop: 20,
    },
    eventImage:{
        height: 200,
        width: '100%',
        // resizeMode: 'contain',
        // backgroundColor: '#E4E4E4',
    },
    headerStyle:{
        position: 'absolute',
    },
    eventContainer:{
        marginTop: HORIZONTALMARGIN,
        marginHorizontal: HORIZONTALMARGIN,
        paddingBottom: 40,
    },
    eventTitleContainer:{
        flexDirection: 'row',
    },
    eventName:{
        fontSize: 19, 
        lineHeight: 24,
        letterSpacing: -0.46,
        flex: 1,
    },
    offer:{
        backgroundColor: ORANGE_COLOR,
        fontSize: 12,
        lineHeight: 16,
        letterSpacing: 0.06,
        color: 'white',
        paddingHorizontal: 4,
        paddingVertical: 2,
        marginLeft: 12,
        borderRadius: 3,
        overflow: "hidden",
    },
    datePriceContainer:{
        flexDirection: 'row',
        marginTop: 4,
    },
    date:{
        fontSize: 16,
        lineHeight: 24,
        // letterSpacing: -0.38,
        color: '#818181',
    },
    bullet:{
        marginHorizontal: 8,
    },
    priceContainer:{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: "flex-end",
        flex: 1,
    },
    price:{
        color: '#5F5F5F',
        fontSize: 12,
        lineHeight: 16,
        letterSpacing: 0.06,
        textDecorationLine: 'line-through',
    },
    offerPrice:{
        color: '#DB6027',
        marginLeft: 4,
        fontSize: 16,
        lineHeight: 24,
        letterSpacing: -0.38,
    },
    description:{
        fontSize: 16,
        lineHeight: 24,
        letterSpacing: -0.38,
        color: '#3A4357',
        marginTop: 24,
    },
    eventDesc:{
        fontSize: 14,
        lineHeight: 20,
        letterSpacing: 0.34,
        color: '#757575',
        marginTop: 8,
        paddingRight: 12,
    },
    selectBHKTitle:{
        fontSize: 16,
        textAlign: 'center',
        marginTop: HORIZONTALMARGIN,
    },
    serviceProviderLbl:{
        fontSize: 14,
        lineHeight: 16,
        letterSpacing: 0.34,
        color: '#1F1F1F',
        marginTop: 16,
    },
    serviceProvider:{
        fontSize: 14,
        lineHeight: 20,
        letterSpacing: 0.34,
        color: '#5F5F5F',
        marginTop: 8,
        paddingRight: 12,
    },
    bottomSheet:{
        backgroundColor: 'white',
        paddingHorizontal: 16,
        paddingVertical: 12,
        paddingBottom: 34,
        shadowColor: "#000000",
        shadowOpacity: 0.4,
        shadowRadius: 2,
        shadowOffset: {
          height: 1,
          width: 0
        }
    },
    btnRegister:{
        paddingVertical: 12,
        borderRadius: 6,
    },
    register:{
        fontFamily: SF_PRO_DISPLAY_MEDIUM,
        fontSize: 17,
        lineHeight: 24,
        letterSpacing: 0.41,
    },
    eventTypeCon:{
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: "row",
        // width: '70%',
        marginTop: 10,
    },
    header:{
        backgroundColor: SECONDRY_COLOR,
        paddingVertical: 4,
        color: "white",
    },
    checkBox:{
        width: 40,
    },
    tableContainer:{
        flexDirection: 'row',
        borderColor: DIVIDER_COLOR,
        borderWidth: 1,
        flex: 1,
        alignItems: 'center',
        paddingVertical: 4,
    },
    tablepriceContainer:{
        borderColor: DIVIDER_COLOR,
        borderLeftWidth: 1,
        borderRightWidth: 1,
        flex: 1,
    },
    items:{
        marginTop: 0,
    },
    catText:{
        fontSize: 14,
        flex: 1,
        textAlign: "center",
        // borderColor: DIVIDER_COLOR,
        // borderWidth: 1,
    }
});