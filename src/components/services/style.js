import { StyleSheet } from 'react-native';
import { SF_PRO_DISPLAY_BOLD, PRODUC_COLOR, DIVIDER_COLOR, HORIZONTALMARGIN, PRIMARY_COLOR, SECONDRY_COLOR } from '../shared/AppTheme';

export default StyleSheet.create({
    headerTitle:{
        fontFamily: SF_PRO_DISPLAY_BOLD,
    },
    progrssBar:{
        flex: 1
    },
    container:{
        backgroundColor: PRODUC_COLOR,
        flex: 1,
        paddingTop: 12,
        paddingBottom: 40,
    },
    scrollContain:
    {
        paddingBottom: 40
    },
    homeContainer:{
         flex: 1,
        marginHorizontal: HORIZONTALMARGIN,
        marginTop:5
    },
    homeText:{
        fontSize: 20,
        textAlign: 'center',
        paddingVertical: 16,
        color: '#DB6027',
        lineHeight: 24,
        letterSpacing: 0.35,
    },
    gridMainContainer :{
        borderTopColor: PRODUC_COLOR, 
        borderTopWidth: 1,
        paddingHorizontal: 6,
    },
    GridViewBlockStyle: {
        flex:1,
        // justifyContent: 'center',
        marginHorizontal: 6,
        marginTop: 12,
    },
    gridImage:{
        height: 128,
        width: '100%',
        flex:1,
        borderRadius: 8,
    },
    gridText:{
        fontSize: 17,
        color: PRIMARY_COLOR,
        position: 'absolute',
        left: 12,
        top: 10,
        flex: 1,
        lineHeight: 22,
        width: "70%",
        lineHeight: 22,
    },
    personalServiceCon:{
        flex: 1,
        marginHorizontal: HORIZONTALMARGIN,
        marginTop:5
    },
    personalTxt:{
        paddingVertical: HORIZONTALMARGIN,
        textAlign: 'center',
        color: '#DB6027',
        fontSize: 19,
    },
    iconContaner:{
        flex: 1, 
        // alignItems: 'center', 
        // marginTop: 24,
        // paddingBottom: 20,
    },
    personalContainer:{
        borderTopColor: PRODUC_COLOR, 
        borderTopWidth: 1,
        paddingHorizontal: 6,
    },
    personalImage:{
        height: 128,
        width: '100%',
        flex:1,
        borderRadius: 8,
    },
    personText:{
        fontSize: 17,
        color: PRIMARY_COLOR,
        position: 'absolute',
        left: 12,
        top: 10,
        flex: 1,
        lineHeight: 22,
        width: "70%",
        lineHeight: 22,
    },
    offerContainer:{
        marginTop: 24,
        marginHorizontal: HORIZONTALMARGIN
    },
    offerImage:{
        height: 112,
        width: '100%',
        borderRadius: 6,
    },
    offerTitle:{
        fontSize: 17,
        left: HORIZONTALMARGIN,
        top: HORIZONTALMARGIN,
        position: 'absolute',
        color: PRIMARY_COLOR,
        width: '60%'
    },
    offerDec:{
        fontSize: 14,
        position: 'absolute',
        bottom: HORIZONTALMARGIN,
        left: HORIZONTALMARGIN,
        color: 'black',
    },
});