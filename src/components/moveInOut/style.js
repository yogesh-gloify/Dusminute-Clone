import { StyleSheet } from 'react-native';
import { SF_PRO_DISPLAY_BOLD, PRODUC_COLOR, HORIZONTALMARGIN, DIVIDER_COLOR, SF_PRO_DISPLAY, SF_PRO_DISPLAY_MEDIUM } from '../shared/AppTheme';

export default StyleSheet.create({
    headerTitle:{
        fontFamily: SF_PRO_DISPLAY_BOLD,
        lineHeight: 24,
        letterSpacing: -0.38,
    },
    scrollView:{
        backgroundColor: PRODUC_COLOR,
    },
    container:{
        flex: 1,
        paddingBottom: HORIZONTALMARGIN,
    },
    image:{
        width: '100%',
        height: 200,
    },
    ourSupport:{
        fontSize: 16,
        color: "#FF7553",
        paddingHorizontal: HORIZONTALMARGIN,
        paddingVertical: 12,
    },
    titleContainer:{
        backgroundColor: 'white',
    },
    title:{
        marginHorizontal: HORIZONTALMARGIN,
        paddingVertical: 12,
        fontSize: 16,
        color: "#FF7553",
    },
    serviceGrid:{
        marginHorizontal: HORIZONTALMARGIN,
        marginVertical: HORIZONTALMARGIN,
    },
    serviceListContainer:{
        flexDirection: "row",
    },
    serviceList:{
        flex: 1,
        alignItems: "center",
    },
    serviceImg:{
        height: 80,
        width: 80,
    },
    serviceName:{
        fontSize: 14,
        textAlign: 'center',
        marginTop: 4,
    },
    divider:{
        borderColor: DIVIDER_COLOR,
        borderRightWidth: 1,
    },
    serviceDivider:{
        borderBottomWidth: 1,
        marginHorizontal: 6,
        marginVertical: 12,
    },
    detailContainer:{
        marginHorizontal: HORIZONTALMARGIN,
        marginVertical: 10,
    },
    detail:{
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 6,
    },
    bullet:{
        borderRadius: 2.5, 
        width: 5, 
        height: 5, 
        backgroundColor: '#505050' ,
    },
    deatilText:{
        fontSize: 12,
        marginLeft: 6,
    },
    dateTimeContainer:{
        marginVertical: 30,
        flexDirection: 'row',
        justifyContent: 'center',
    },
    dropdownContainer:{
        justifyContent: 'center', 
        alignItems: 'center', 
        marginRight: 15, 
        borderRadius: 5, 
        borderWidth: 1, 
        flexDirection: 'row',
    },
    dropdownSelected:{
        paddingVertical: 6, 
        marginLeft: 5,
        fontSize: 14,
    },
    drpdivider:{
        height: 14, 
        borderWidth: 1, 
        borderColor: 'gray', 
        marginLeft: 10, 
        marginRight: 2 
    },
    drd2:{
        marginLeft: 15,
    },
    btnEnquireNow:{
        marginHorizontal: HORIZONTALMARGIN,
        borderRadius: 8,
    },
    enquireNow:{
        fontFamily: SF_PRO_DISPLAY_MEDIUM,
    },
    // date modal
    outerContainer: {
        backgroundColor: '#00000099',
        justifyContent: 'center',
        padding: 10,
        flex: 1,
    },
    dateModalContainer:{
        backgroundColor: 'white',
        height: 415,
        borderRadius: 6,
        paddingHorizontal: HORIZONTALMARGIN,
        
    },
    calendarHeaderStyle:{
        marginTop: 15,
        marginBottom: 2,
        borderColor: 'transparent',
        borderWidth: 0,
    },
    calendarHeaderTextStyle:{
        color: '#9CA3A9',
        fontFamily: SF_PRO_DISPLAY,
    },
    yearStyles:{
        fontSize: 40,
        color: 'red'
    },
    btndDateDone:{
        position: 'absolute',
        bottom: 10,
        right: HORIZONTALMARGIN,
    },
    btnDone:{
        backgroundColor: 'transparent',
        width: 90,
        padding: 0,
        paddingVertical: 6,
        marginTop: 4,
        alignSelf: 'flex-end',
    },
    doneText:{
        color: '#DB6032',
        textAlign: 'right',
        fontFamily: SF_PRO_DISPLAY_MEDIUM,
        letterSpacing: 0.6,
    },
    // date modal

    // timemodal
    timeContainer: {
        alignSelf: 'center',
        paddingHorizontal: 20,
        paddingVertical: 20,
        borderRadius: 2,
        backgroundColor: 'white',
        width: '100%'
    },
    modalTitle:{
        letterSpacing: 1.1,
    },
    timeList:{
        marginBottom: 12,
    },
    firstItem:{
        marginTop: HORIZONTALMARGIN,
    },
    timeText:{
        fontSize: 15,
        textAlign: 'center',
        paddingVertical: 14,
        borderRadius: 4,
        borderColor: '#CDD3D9',
        borderWidth: 1,
    },
    activeTime:{
        backgroundColor: '#C5F1E3',
        borderColor: '#4CAD91',
    },
});