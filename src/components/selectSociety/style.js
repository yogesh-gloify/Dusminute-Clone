import { StyleSheet } from 'react-native';
import { SECONDRY_COLOR, SF_PRO_DISPLAY_BOLD } from '../shared/AppTheme';

export default StyleSheet.create({
    container: {
        paddingTop: '25%',
        alignItems: 'center',
        padding: 20,
    },
    logo:{
        height: 60,
        width: 60,
    },
    selectSocietyText:{
        fontSize: 22,
        marginTop: 18,
    },
    locationContainer:{
        flexDirection: 'row',
        marginTop: 22,
        alignItems: 'center',
    },
    locationText:{
        fontSize: 14,
        color: SECONDRY_COLOR,
        marginLeft: 10,
    },
    apartmentInput:{
        marginTop: 30,
        // flex: 1,
        // flexDirection: 'row',
    },
    button:{
        marginTop: 26,
    },
    btnDone:{
        flex: 1,
    }
});