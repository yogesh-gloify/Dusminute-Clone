import { StyleSheet } from 'react-native';
import { SF_PRO_DISPLAY_BOLD, PRODUC_COLOR, HORIZONTALMARGIN, SECONDRY_COLOR, ORANGE_COLOR } from '../shared/AppTheme';

export default StyleSheet.create({
    headerTitle:{
        fontFamily: SF_PRO_DISPLAY_BOLD,
        // lineHeight: 24,
        // letterSpacing: 0.3,
        // color: 'black',
    },
    mainContainer:{
        backgroundColor: PRODUC_COLOR,
        paddingHorizontal: HORIZONTALMARGIN,
        flex: 1,
    },
    progrssBar:{
        flex: 1,
        // backgroundColor: PRODUC_COLOR,
    },
    launchingSoonImage:{
width:'100%',
height:'100%'
    },
    cardView:{
        borderRadius: 8,
        flex: 1,
        marginTop: 0,
        marginBottom: HORIZONTALMARGIN,
        paddingBottom: 12,
        overflow: "hidden",
    },
    event:{
      flex: 1,  
      height: 152,
    },
    status:{
        fontSize: 12,
        backgroundColor: SECONDRY_COLOR,
        position: 'absolute',
        color: 'white',
        paddingHorizontal: 4,
        paddingVertical: 2,
        borderRadius: 3,
        overflow: 'hidden',
        letterSpacing: 0.06,
        left: 12,
        top: 12,
    },
    upcomingStatus:{
        backgroundColor: '#5f5f5f',
    },
    eventTitleContainer:{
        flexDirection: 'row',
        marginTop: 8,
        marginHorizontal: 12,
        alignItems: 'center',
    },
    eventName:{
        color: '#3A4357',
        fontSize: 16,
        lineHeight: 24,
        letterSpacing: -0.38,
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
    bottomContainer:{
        flexDirection: 'row',
        marginTop: 4,
        marginHorizontal: 12,
    },
    date:{
        fontSize: 14,
        lineHeight: 20,
        letterSpacing: -0.34,
        color: '#868686',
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
    }
});