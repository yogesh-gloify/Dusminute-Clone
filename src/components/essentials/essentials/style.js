import { StyleSheet } from 'react-native';
import { HORIZONTALMARGIN, NUNITO_SANS_BOLD, PRODUC_COLOR, PRIMARY_COLOR, SF_PRO_DISPLAY_BOLD } from '../../shared/AppTheme';
var dotHeight = 8;

export default StyleSheet.create({
    headerTitle:{
        fontFamily: SF_PRO_DISPLAY_BOLD,
    },
    progrssBar:{
        flex: 1,
        backgroundColor: PRODUC_COLOR
    },
    container:{
        backgroundColor: PRODUC_COLOR,
        flex: 1,
        paddingBottom: 40,
    },
    sliderContainer:{
        marginTop: 22,
        // paddingBottom: 32,
        // marginHorizontal: HORIZONTALMARGIN,
    },
    fruitVegContainer:{
        marginTop: HORIZONTALMARGIN,
    },
    dotstyle:{
        height: dotHeight,
        width: dotHeight,
        borderRadius: dotHeight,
        backgroundColor: '#C5C4C0',
        top: 28,
        marginHorizontal: -20,
        padding: 0,
        margin: 0
    },
    title:{
        marginHorizontal: HORIZONTALMARGIN,
        fontSize: 19,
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
        width: 107,
        minHeight: 130,
        flex: 1,
        marginRight: 12,
        borderColor: 'rgba(76,173,144,0.2)',
        borderWidth: 1,
        borderRadius: 10,
    },
    perCardView:{
        alignItems: 'center',
        marginTop: 0,
        paddingBottom: 8,
        paddingTop: 4,
        width: 107,
        minHeight: 128,
        marginRight: 12,
        borderColor: 'rgba(76,173,144,0.2)',
        borderWidth: 1,
        borderRadius: 10,
        // flex: 1,
        width: '100%'
    },
    prdImage:{
        height: 74,
        width: 74,
    },
    prdName:{
        fontSize: 15,
        textAlign: 'center',
        marginTop: 4,
        color: PRIMARY_COLOR,
        paddingHorizontal: 8,
        textTransform: 'capitalize',
    },
    grocery:{
        marginTop: 15,
    },
    groceryListContainer:{
        marginTop: 8,
    },
    groceryCollapseTitle:{
        flex:1,
        marginBottom: 12
    },
    groceryItem:{
        backgroundColor: 'white',
        paddingHorizontal: HORIZONTALMARGIN,
        paddingVertical: HORIZONTALMARGIN,
        // marginBottom: 12,
        flexDirection: 'row',
    },
    groceryName:{
        color: PRIMARY_COLOR,
        flex: 1,
        fontSize: 17,
        textTransform: 'capitalize'
    },
    grocerySubList:{
        backgroundColor: 'white', 
        paddingLeft: HORIZONTALMARGIN,
        paddingRight: 5,
    },
    drowdowArrow:{
        padding: 2,
    },
    cleanHouseContainer:{
        marginTop: 12,
    },
    cleanHouseList:{
        backgroundColor: 'white',
        marginTop: 6,
        paddingTop: 12,
    },
    cleanHouseItemCon:{
        width: '48%',
        height: 'auto',
        marginRight: 12,
        marginBottom: 12,  
    },
    cleanHouseImage:{
        marginRight: 10,
    },
    perCarCotainer:{
        marginTop: 24,
    },
    perCarItemCon:{
        marginRight: 12,
        marginBottom: 12,  
        width: '100%',
    },
    width30:{
        width:'33.33%'
    },
    width50: {
        width: '50%',
    },
    width100: {
        width: '100%',
    },
});