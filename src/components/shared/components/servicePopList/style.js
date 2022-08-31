import { StyleSheet } from 'react-native';
import { PRIMARY_COLOR, HORIZONTALMARGIN, PRODUC_COLOR, SECONDRY_COLOR, SF_PRO_DISPLAY_SEMIBOLD } from '../../AppTheme';

export default StyleSheet.create({
    popCardView:{
        paddingBottom: 0,
        marginHorizontal: HORIZONTALMARGIN,
    },
    popTitle:{
        fontSize: 19,
        lineHeight: 24,
        letterSpacing: 0.35,
        paddingVertical: 16,
        color: '#5F5F5F',
        paddingHorizontal: 12,
    },
    popItem:{
        flexDirection: 'row',
        marginHorizontal: 16,
        paddingVertical: 20,
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: PRODUC_COLOR,
    },
    gridImage:{
        height: 32,
        width: 32,
    },
    itemText:{
        fontSize: 16,
        lineHeight: 24,
        letterSpacing: 0.38,
        color: PRIMARY_COLOR,
        paddingHorizontal: HORIZONTALMARGIN,
        flex: 1,
    },
    btnBook:{
        backgroundColor: 'transparent',
    },
    bookNow: {
        fontSize: 15,
        lineHeight :20,
        letterSpacing: 0.33,
        color: SECONDRY_COLOR,
        fontFamily: SF_PRO_DISPLAY_SEMIBOLD,
    }
});