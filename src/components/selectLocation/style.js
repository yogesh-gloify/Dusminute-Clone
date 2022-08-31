import { StyleSheet, Platform } from 'react-native';
import { HORIZONTALMARGIN, SECONDRY_COLOR, DIVIDER_COLOR, SF_PRO_DISPLAY_MEDIUM, YELLOW_COLOR, SF_PRO_DISPLAY, SF_PRO_DISPLAY_SEMIBOLD, SF_PRO_DISPLAY_BOLD } from '../shared/AppTheme';

export default StyleSheet.create({
    container:{
        paddingTop: 10,
        flexDirection: 'column',
    },
    progrssBar:{
        flex: 1,
    },
    header: {
        fontFamily: SF_PRO_DISPLAY_BOLD,
        fontSize: 16, 
        textAlign: "center",
        marginTop: Platform.select({ ios: 35, android: 34 }),
    },
    searchInput:{
        borderColor: '#D7D7D7',
        borderRadius: 6,
        marginTop: 20,
        marginHorizontal: HORIZONTALMARGIN,
        marginBottom: 16,
    },
    listSection:{
        flex: 1,
    },
    itemContainer:{
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: HORIZONTALMARGIN,
        paddingTop: 10,
        paddingBottom: 10,
    },
    image:{
        height: 60,
        width: 60,
        backgroundColor: DIVIDER_COLOR
    },
    rightSection:{
        marginLeft: 14,
        flex: 1,
    },
    title:{
        color: 'black',
        fontSize: 16,
        fontFamily: SF_PRO_DISPLAY_MEDIUM,
        letterSpacing: 0.3,
        textTransform: 'capitalize'
    },
    address:{
        color: '#9ea4af',
        fontSize: 15,
        marginTop: 4,
        letterSpacing:0.6
    },
    divider:{
        borderBottomWidth: 1,
        borderColor: DIVIDER_COLOR
    },
    noSocityContainer:{
        flex: 1,
    },
    otherContainerView:{
        justifyContent: 'center',
        alignItems: 'center',
    },
    otherContainer:{
        marginHorizontal: HORIZONTALMARGIN,
        marginTop: 28,
        flexDirection: 'row',
        width: '70%',
    },
    noSocityMsg:{
        fontSize: 16,
        textAlign: 'center',
        lineHeight: 18,
    },
    socity:{
        fontSize: 16,
        color: YELLOW_COLOR,
    }
})