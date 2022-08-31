import { StyleSheet } from 'react-native';
import { SF_PRO_DISPLAY_BOLD, HORIZONTALMARGIN, PRIMARY_COLOR, SECONDRY_COLOR, PRODUC_COLOR } from '../../AppTheme';

export default StyleSheet.create({
    snakbarContainer:{
        backgroundColor: 'white',
        shadowOpacity: 0.3,
        borderTopWidth: 1,
        borderTopColor: 'rgba(31,31,31,0.08)',
        shadowRadius: 16,
        shadowColor: 'rgba(31,31,31,0.08)',
        shadowOffset: { height: 0, width: 0 },
        elevation: 3, 
        paddingBottom: 32,
    },
    snakbarView:{
        marginHorizontal: HORIZONTALMARGIN,
        marginVertical: 12,
        paddingHorizontal: HORIZONTALMARGIN,
        paddingVertical: 12,
        flexDirection: 'row',
        backgroundColor: SECONDRY_COLOR,
        borderRadius: 6,
    },
    scankText:{
        fontSize: 14,
        lineHeight: 24,
        letterSpacing: -0.34,
        color: 'white',
        flex: 1,
    },
    processContainer:{
        flexDirection: 'row',
    },
    processPayText:{
        fontSize: 16,
        lineHeight: 24,
        letterSpacing: -0.38,
        color: 'white',
        marginRight: 8,
    },
});