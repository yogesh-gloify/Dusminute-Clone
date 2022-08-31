import { StyleSheet } from 'react-native';
import { SF_PRO_DISPLAY_BOLD, PRODUC_COLOR, HORIZONTALMARGIN,PRIMARY_COLOR } from '../shared/AppTheme';

export default StyleSheet.create({
    container:{
      flex: 1,  
      backgroundColor: PRODUC_COLOR,
      paddingBottom: 40,
      paddingTop: 12,
    },
    horizontalContainer:{
        borderBottomColor: '#F4F4F4',
        borderBottomWidth: 1,
        paddingBottom: 12,
        // marginTop:5
    },
    headerTitle:{
        fontFamily: SF_PRO_DISPLAY_BOLD,
    },
    prdImage:{
        height: 80,
        width: 70,
    },
    prdName:{
        fontSize: 15,
        textAlign: 'center',
        marginTop: 4,
        color: PRIMARY_COLOR,
        paddingHorizontal: 8,
        textTransform: 'capitalize',
        lineHeight:18,
        letterSpacing:0.34
    },
    saleCont:{
        backgroundColor: 'white',
        marginTop: 6,
        paddingVertical: 12,
    },
    cardView:{
        alignItems: 'center',
        marginTop: 0,
        paddingBottom: 8,
        paddingTop: 4,
        minWidth: 107,
        width: '100%',
        minHeight: 135,
        flex: 1,
        // marginRight: 12,
        borderColor: 'rgba(76,173,144,0.2)',
        borderWidth: 2,
        borderRadius: 10,
    },
    
    progrssBar:{
        flex: 1,
        backgroundColor: 'white',
    },
    catItemView:{
        paddingHorizontal: 12,
        paddingVertical: 10,
        backgroundColor: PRODUC_COLOR,
        borderRadius: 8,
        borderColor: '#DEDEDE',
        borderWidth: 1,
        marginRight: 8,
    },
    activeCat:{
        backgroundColor: 'rgba(76,173,144,0.1)',
        borderColor: '#4CAD90',
    },
    cartName:{
        fontSize: 16,
        letterSpacing: -0.34,
        lineHeight: 20,
        color: '#5F5F5F',
        textTransform: 'capitalize'
    },
    productContainer:{
        marginTop: 10,
        backgroundColor:"white"
        // flex: 1
    },
    noItem:{
        textAlign: "center",
    }
});