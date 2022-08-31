import { StyleSheet } from 'react-native';
import { SF_PRO_DISPLAY_BOLD, PRODUC_COLOR, HORIZONTALMARGIN, PRIMARY_COLOR, SF_PRO_DISPLAY_MEDIUM } from '../../shared/AppTheme';

export default StyleSheet.create({
    headerTitle:{
        fontFamily: SF_PRO_DISPLAY_BOLD,
    },
    progrssBar:{
        flex: 1,
        backgroundColor: 'white',
    },
    container:{
        backgroundColor: PRODUC_COLOR,
        flex: 1,
        paddingBottom: 40,
        paddingTop: 12,
    },
    fruitsVegCont:{
        backgroundColor: 'white',
        marginTop: 6,
        paddingVertical: 12,
    },
    cardView:{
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
    prdImage:{
        height: 80,
        width: 70,
    },
    prdName:{
        fontSize: 15,
        textAlign: 'center',
        marginTop: 4,
        color: PRIMARY_COLOR,
        paddingHorizontal: 8,
        textTransform: 'capitalize',
        lineHeight:18,
        letterSpacing:0.34
    },
    popularSociContainer:{
        marginTop: HORIZONTALMARGIN,
        backgroundColor: 'white',
        // flex: 1,
    },
    title:{
       paddingHorizontal: HORIZONTALMARGIN,
       paddingVertical: HORIZONTALMARGIN,
       fontSize: 18,
       lineHeight:24,
       letterSpacing:0.38
    },
    popSocItemView:{
        flexDirection: 'row',
        marginVertical: 8,
    },
    separator:{
        borderBottomColor: '#F4F4F4',
        borderBottomWidth: 1,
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
    PopPName:{
        fontSize: 14,
        color: '#868686',
        lineHeight: 20,
        letterSpacing:0.34
    },
    PopPDec:{
        fontSize: 17,
        lineHeight: 24,
        letterSpacing:0.38,
        color: PRIMARY_COLOR,
        marginRight: 12,
        textTransform: 'capitalize',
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
    },
    rightFotter:{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    rightFotterText:{
        flexDirection: 'row',
        alignItems: 'flex-end',
        marginTop: 6,
        alignItems: 'center',
    },
    offerPrice:{
        fontSize: 17,
        color: '#DB6027',
        lineHeight: 24,
        letterSpacing:0.38
    },
    price:{
        marginLeft: 4,
        fontSize: 12,
        color: '#5F5F5F',
        textDecorationLine: 'line-through',
        lineHeight:16,
        letterSpacing:0.06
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
    },
    btnDisable:{
        width: 80,
        height: 32,
        borderRadius: 6,
        color: 'white',
        padding: 0,
        alignItems: 'center',
        backgroundColor:'#D3d3d3'
    },
    btnAddDisable:{
        fontSize: 17,
        color: '#5F5F5F',
        fontFamily: SF_PRO_DISPLAY_MEDIUM,
        // borderWidth:1
    },
    // added cart button
    addButtonContainer:{
        borderRadius: 6,
        overflow: 'hidden',
        // position: 'absolute',
        flexDirection: 'row',
        // width:80,
        height:32
        // bottom: 8,
        // left: 8,
        // right: 8,
        // justifyContent: 'center',
    },
    btnText:{
        // padding: 0,
        // paddingHorizontal: 10,
        // paddingVertical: 4,
    },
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
    // addd cart button
    width100:{
        width: '100%',
    },
    width50: {
       width: '50%',  
    },
    width30: {
        width:'33.33%',
        
    },
});