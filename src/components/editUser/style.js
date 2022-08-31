import { StyleSheet, Platform } from 'react-native';
import { SF_PRO_DISPLAY_BOLD, PRODUC_COLOR, HORIZONTALMARGIN, PRIMARY_COLOR, SF_PRO_DISPLAY_MEDIUM } from '../shared/AppTheme';

export default StyleSheet.create({
    headerTitle: {
        fontFamily: SF_PRO_DISPLAY_BOLD,
        lineHeight: 24,
        letterSpacing: -0.38,
    },
    scrollContainer: {
        flex: 1,
        backgroundColor: PRODUC_COLOR,
    },
    mainContaier: {
        paddingVertical: HORIZONTALMARGIN,
        paddingHorizontal: HORIZONTALMARGIN,
    },
    label: {
        color: PRIMARY_COLOR,
        fontSize: 16,
        marginTop: HORIZONTALMARGIN,
        marginLeft: 2,
        letterSpacing: 0.6,
    },
    input: {
        borderColor: '#DEDEDE',
        backgroundColor: 'white',
        borderRadius: 6,
        marginTop: 8,
        height: 42,
        paddingVertical: Platform.OS == "ios" ? 10 : 0,
        letterSpacing: 0.6,
    },

    disable: {
        // backgroundColor: '#dddddd'
        opacity: 0.6
    },
    dropDown: {
        fontFamily: SF_PRO_DISPLAY_MEDIUM,
        color: 'black'
    },
    inActiveDropDown: {
        fontFamily: SF_PRO_DISPLAY_MEDIUM,
        color: 'gray'
    },
    addressContainer: {
        flexDirection: 'row',
    },
    blockDropdown: {
        flex: 1,
        marginRight: 6,
    },
    houseDropdown: {
        flex: 1,
        marginLeft: 6,
    },
    btnSave: {
        marginTop: 50,
        padding: 14,
        width: '50%',
        borderRadius: 6,
        alignSelf: 'center',
    },
    saveText: {
        fontSize: 18,
        fontFamily: SF_PRO_DISPLAY_MEDIUM,
    }
});