import { StyleSheet } from 'react-native';
import { SF_PRO_DISPLAY_BOLD, PRODUC_COLOR, DIVIDER_COLOR, HORIZONTALMARGIN, PRIMARY_COLOR, SECONDRY_COLOR, SF_PRO_DISPLAY_MEDIUM } from '../shared/AppTheme';

export default StyleSheet.create({
    headerTitle:{
        fontFamily: SF_PRO_DISPLAY_BOLD,
        lineHeight: 24,
        letterSpacing: 0.3,
        color: 'black',
    },
    container:{
        backgroundColor: PRODUC_COLOR,
        paddingHorizontal: HORIZONTALMARGIN,
        paddingVertical: HORIZONTALMARGIN,
        flex: 1,
    },
    title:{
        textAlign: 'center',
        marginBottom: HORIZONTALMARGIN,
        color: PRIMARY_COLOR,
    },
    slotContainer:{
        borderColor: DIVIDER_COLOR,
        borderWidth: 1,
        borderRadius: 8,
        // flex: 1,
        width: '30%',
        marginHorizontal: 4,
        marginVertical: 4,
        paddingVertical: 20,
    },
    activeSlot:{
        backgroundColor: SECONDRY_COLOR,
    },
    selected:{
        color: 'white',
    },
    slot:{
        flex: 1,
        fontSize: 14,
        textAlign: 'center',
        color: PRIMARY_COLOR
    },
    register:{
        fontFamily: SF_PRO_DISPLAY_MEDIUM,
    }
});