import { StyleSheet } from 'react-native';
import { SF_PRO_DISPLAY_BOLD, SF_PRO_DISPLAY, SECONDRY_COLOR, PRODUC_COLOR, HORIZONTALMARGIN, PRIMARY_COLOR } from '../shared/AppTheme';

export default StyleSheet.create({
    headerTitle:{
        fontFamily: SF_PRO_DISPLAY_BOLD,
    },
    mainContainer:{
        backgroundColor: PRODUC_COLOR,
    },
    container:{
        marginHorizontal: 8,
        marginTop: 10,
        borderTopLeftRadius: 6,
        borderTopRightRadius: 6,
        backgroundColor: 'white',
        flex: 1,
        alignItems: 'center',
        paddingHorizontal: HORIZONTALMARGIN,
    },
    section1:{
        fontSize: 17,
        textAlign: 'center',
        lineHeight: 24,
        marginTop: 24,
    },
    sectionImage:{
        height: 180,
        width: '100%',
        marginTop: HORIZONTALMARGIN,
    },
    section3:{
        fontFamily: SF_PRO_DISPLAY,
        fontSize: 16,
        lineHeight: 22,
        marginTop: HORIZONTALMARGIN,
    },
    section5Contwainer:{
        marginTop: 20,
    },
    section5:{
        color: PRIMARY_COLOR,
        fontSize: 14,
        textAlign: 'center',
        lineHeight: 24,
    },
    section6:{
        marginTop: 20,
    },
    section7:{
        marginTop: 24,
        paddingHorizontal: 20,   
        paddingVertical:10,
        borderRadius: 8, 
        alignSelf: 'center',
    },
    section10:{
        marginTop: 24,
        fontFamily: SF_PRO_DISPLAY,
        fontSize: 12,
        lineHeight: 16,
    }
});