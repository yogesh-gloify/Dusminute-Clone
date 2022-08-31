import { StyleSheet } from 'react-native';
import { SF_PRO_DISPLAY_BOLD, PRODUC_COLOR, HORIZONTALMARGIN } from '../shared/AppTheme';

export default StyleSheet.create({
    headerTitle:{
        fontFamily: SF_PRO_DISPLAY_BOLD,
    },
    container:{
        backgroundColor: PRODUC_COLOR,
    },
    imgContainer:{
        width:'95%',
        marginHorizontal: '2.5%',
        height: 235, 
        marginTop: 10,
    },
    aboutDesc:{
        marginTop: 10, 
        marginHorizontal:10,
        fontSize: 15,
        color:'gray',
    },
    linkContainer:{
        marginTop: 10,
        marginLeft: 10,
        // flex: 1,
    },
    linkText:{
        textDecorationLine: 'underline',
        color: '#FF7553',
        fontSize: 16,
    }
});