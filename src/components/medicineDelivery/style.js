import { StyleSheet } from 'react-native';
import { NUNITO_SANS_BOLD, SF_PRO_DISPLAY_BOLD, PRODUC_COLOR, HORIZONTALMARGIN, PRIMARY_COLOR, SF_PRO_DISPLAY_MEDIUM } from '../shared/AppTheme';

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
        alignItems: 'center'
    },
    partnerText:{
        fontSize: 17,
        textAlign: 'center',
        paddingHorizontal: 24,
        lineHeight: 24,
        marginTop: 24,
    },
    pharm:{
        color: '#4CAD91',
    },
    offerImg:{
        width: '100%',
        marginTop: HORIZONTALMARGIN,
        height: 180,
    },
    offerText:{
        color: PRIMARY_COLOR,
        fontSize: 14,
        marginTop: 20,
        textAlign: 'center',
        lineHeight: 24,
        paddingHorizontal: 12,
        // letterSpacing: 0.2,
    },
    btnOrder:{
        marginTop: 36,
        height: 46,
        alignItems: 'center',
        width: 155,
        borderRadius: 6,
    },
    textOrderNow:{
        fontFamily: SF_PRO_DISPLAY_MEDIUM,
    }
});