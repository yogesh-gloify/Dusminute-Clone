import { StyleSheet } from 'react-native';
import { SF_PRO_DISPLAY_BOLD, PRODUC_COLOR, HORIZONTALMARGIN, PRIMARY_COLOR } from '../shared/AppTheme';

export default StyleSheet.create({
    container:{
        backgroundColor: PRODUC_COLOR,
        paddingTop: HORIZONTALMARGIN,
    },
    headerTitle:{
        fontFamily: SF_PRO_DISPLAY_BOLD,
    },
    progrssBar:{
        flex: 1,
        backgroundColor: PRODUC_COLOR,
    },
    groceryListContainer:{
        marginTop: 8,
    },
    groceryCollapseTitle:{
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
        fontSize: 16,
    },
    grocerySubList:{
        backgroundColor: 'white', 
        paddingHorizontal: HORIZONTALMARGIN
    },
    drowdowArrow:{
        padding: 2,
    },
    cardView:{
        alignItems: 'center',
        marginTop: 0,
        paddingBottom: 8,
        paddingTop: 4,
        width: 107,
        height: 128,
        marginRight: 12,
        borderColor: 'rgba(76,173,144,0.2)',
        borderWidth: 1,
        borderRadius: 10,
    },
    perCarItemCon:{
        marginRight: 12,
        marginBottom: 12,  
    },
    prdImage:{
        height: 74,
        width: 74,
    },
    prdName:{
        fontSize: 14,
        textAlign: 'center',
        marginTop: 4,
        color: PRIMARY_COLOR,
        paddingHorizontal: 8,
    },
    popContainer:{
        // marginLeft: HORIZONTALMARGIN,
        paddingBottom: 40,
    }
});