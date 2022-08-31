import { StyleSheet } from 'react-native';
import { SF_PRO_DISPLAY_BOLD, PRODUC_COLOR, HORIZONTALMARGIN, SF_PRO_DISPLAY_SEMIBOLD, SF_PRO_DISPLAY_MEDIUM, SECONDRY_COLOR, PRIMARY_COLOR } from '../shared/AppTheme';

export default StyleSheet.create({
    headerTitle:{
        fontFamily: SF_PRO_DISPLAY_BOLD,
        lineHeight: 24,
        letterSpacing: -0.38,
    },
    container:{
        flex: 1,
        backgroundColor: PRODUC_COLOR,
    },
    inputContainer:{
        marginHorizontal: HORIZONTALMARGIN,
        marginVertical: HORIZONTALMARGIN,
        paddingBottom: 12,
        flexDirection: 'row',
    },
    textError:{
        flex: 1,
    },
    input:{
        borderColor: '#DEDEDE',
        backgroundColor: 'white',
        borderRadius: 6,
        flex: 1,
        marginRight: 12,
    },
    btnApply:{
        width: 80,
        borderRadius: 6,
    },
    btnText:{
        fontSize: 16,
        fontFamily: SF_PRO_DISPLAY_MEDIUM,
    },
    couponItemContainer:{
        backgroundColor: 'white',
        flex: 1,
    },
    progrssBar:{
        flex: 1,
    },
    cardview:{
        // flex: 1,
        // paddingBottom: 12,
        
        paddingBottom: 0,
    },
    itemContainer:{
        paddingHorizontal: HORIZONTALMARGIN,
    },
    codeContainer:{
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    codeTxt:{
        fontSize: 14,
        backgroundColor: '#F3993F',
        color: 'white',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 4,
        overflow: 'hidden',
    }, 
    btnListApply:{
        backgroundColor: 'transparent',
        width: 70,
    },
    btnListApplyTxt:{
        color: SECONDRY_COLOR,
        fontSize: 15,
        fontFamily: SF_PRO_DISPLAY_MEDIUM,
    },
    codeTitle:{
        fontSize: 14,
        marginTop: 4,
        color: PRIMARY_COLOR,
        paddingRight: HORIZONTALMARGIN,
        letterSpacing: 1.1,
    },
    divider:{
        marginTop: 8,
        marginHorizontal: 8,
        borderBottomColor: '#F4F4F4',
        borderBottomWidth: 1,
    },
    codeDetail:{
        color: '#A6A6A6',
        fontSize: 13,
        marginTop: 8,
    },
    divider2:{
        borderColor: PRODUC_COLOR,
        borderWidth: 3,
        marginTop: HORIZONTALMARGIN,
    },
    couponError:{
        color: 'red',
        fontSize: 16,
        position: 'absolute',
        bottom: -10,
        left: 4,
    }
});