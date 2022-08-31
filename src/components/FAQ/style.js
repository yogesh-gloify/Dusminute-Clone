import { StyleSheet } from 'react-native';
import { PRIMARY_COLOR, SF_PRO_DISPLAY_SEMIBOLD, HORIZONTALMARGIN,PRODUC_COLOR } from '../shared/AppTheme';

export default StyleSheet.create({
    groceryCollapseTitle:{
        marginBottom: 5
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
        lineHeight:24,
        letterSpacing:0.38,
        // textTransform: 'capitalize'
    },
    grocerySubList:{
        backgroundColor: 'white', 
        paddingLeft: HORIZONTALMARGIN,
        paddingRight: 5,
    },
    container:{
        flex: 1,
        backgroundColor: PRODUC_COLOR,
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
    perCarItemCon:{
        marginRight: 12,
        marginBottom: 12, 
        width: '100%', 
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
    prdImage:{
        height: 74,
        width: 74,
    },
    progrssBar:{
        flex: 1,
        backgroundColor: PRODUC_COLOR,
    },
    drowdowArrow:{
        padding: 2,
    },
    width100:{
        width: '100%',
    },
    width50: {
        width: '50%',
    },
    width30: {
        width:'33.33%'
    },
});