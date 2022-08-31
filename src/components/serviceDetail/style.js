import { StyleSheet } from 'react-native';
import { SF_PRO_DISPLAY_BOLD , HORIZONTALMARGIN, PRIMARY_COLOR, SF_PRO_DISPLAY_MEDIUM } from '../shared/AppTheme';

export default StyleSheet.create({
    headerTitle:{
        fontFamily: SF_PRO_DISPLAY_BOLD,
    },
    progrssBar:{
        flex: 1,
    },
    subItemContainer:{
        paddingHorizontal: HORIZONTALMARGIN,
        paddingTop: 12,
        paddingBottom: HORIZONTALMARGIN,
        backgroundColor: 'white',
        flex: 1,
    },
    prdContainer:{
        flexDirection: 'row',
    },
    prdImage:{
        height: 80,
        width: 80,
        marginRight: 19,
    },
    prdNameContainer:{
        flexDirection: 'row',
        // marginTop: 8,
        alignItems: 'center',
    },
    subItem:{
        fontSize: 16,
        letterSpacing: -0.38,
        lineHeight: 24,
        color: PRIMARY_COLOR,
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
        marginLeft: 8,
    },
    sizelbl:{
        fontSize: 14,
        lineHeight: 20,
        letterSpacing: -0.34,
        color: '#5F5F5F',
        marginRight: HORIZONTALMARGIN,
    },
    subItemBottomContainer:{
        marginTop: 16,
        flexDirection: 'row',
        alignItems: 'center',
    },
    dropdowContainer:{
        backgroundColor: '#DEDEDE',
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderRadius: 6,
        overflow: 'hidden',
        flexDirection: 'row',
        alignItems: 'center',
    },
    drdTitle:{
        fontSize: 17,
        lineHeight: 24,
        letterSpacing: -0.41,
        color: '#323B4C',
    },
    prdDetail:{
        marginTop: 24,
        paddingBottom: 6,
    },
    provider:{
        fontSize: 14,
        lineHeight: 24,
        letterSpacing: -0.34,
        color: '#1F1F1F',
    },
    bookContainer:{
        marginTop: 24,
        flexDirection: 'row',
        alignItems: 'center',
    },
    offerPrice:{
        color:  '#DB6027',
        fontSize: 16,
        lineHeight: 24,
        letterSpacing: -0.38,
    },
    price:{
        fontSize: 12,
        lineHeight: 16,
        letterSpacing: 0.06,
        color: '#5F5F5F',
        textDecorationLine: 'line-through',
        marginLeft: 4,
    },
    bookNowButtonDisable:{
        borderRadius: 6,
        overflow: 'hidden',
        width: 109,
        position: 'absolute',
        right: 0,
        backgroundColor:'#D3d3d3'

    },
    btnBookDisable:{
        color: 'white',
        fontSize: 17,
        letterSpacing: -0.41,
        lineHeight: 24,
        fontFamily: SF_PRO_DISPLAY_MEDIUM, 
        color: '#5F5F5F',
    },
    bookNowButton:{
        borderRadius: 6,
        overflow: 'hidden',
        width: 109,
        position: 'absolute',
        right: 0,
    },
    btnBook:{
        color: 'white',
        fontSize: 17,
        letterSpacing: -0.41,
        lineHeight: 24,
        fontFamily: SF_PRO_DISPLAY_MEDIUM, 
    },
    addButtonContainer:{
        borderRadius: 6,
        overflow: 'hidden',
        right: 0,
        position: 'absolute',
        flexDirection: 'row',
    },
    btnAdd:{
        padding: 0,
        paddingHorizontal: HORIZONTALMARGIN,
        paddingVertical: 6,
    },
    btnText:{
        fontSize: 17,
        color: 'white',
        padding: 0,
        paddingHorizontal: 10,
        paddingVertical: 4,
    },
    qty:{
        lineHeight: 24,
        letterSpacing: -0.41,
        color: '#4CAD91',
        backgroundColor: '#E6F9F3',
        borderRadius: 0,
    },
    leftButton:{
        borderRadius: 0,
    },
    rightButton:{
        borderRadius: 0,
    },
    generalPriceMar:{
        marginTop: HORIZONTALMARGIN,
    },
    generalPriceCon:{
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
    },
    noItemContainer:{
        flex: 1,
        paddingHorizontal: HORIZONTALMARGIN,
    }
});