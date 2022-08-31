import { StyleSheet } from 'react-native';
import { PRIMARY_COLOR, SECONDRY_COLOR } from '../shared/AppTheme';
const dotHeight = 8;

export default StyleSheet.create({
    container:{
        flex: 1,
    },
    dotstyle:{
        height: dotHeight,
        width: dotHeight,
        backgroundColor: '#C5C4C0',
    },
    activeDotStyle:{
        backgroundColor: SECONDRY_COLOR,
        height: dotHeight,
        width: dotHeight,
    },
    slide:{
        flex: 1,
    },
    walkthroughImage: {
        width: '100%',
        height: '100%',
        marginTop: 20,
    },
    walkContainer:{
        alignItems: 'center',
        justifyContent: 'center',
        bottom: 22,
        flex: 1,
    },
    walkText:{
        fontSize: 18,
        textAlign: 'center',
        color: PRIMARY_COLOR,
        position: 'absolute',
        bottom: 80,
    },
    buttonContainer:{
        flex: 1,
        // top: 15,
        padding: 10,
        paddingRight: 15,
    },
    buttonTex:{
        color: SECONDRY_COLOR,
        fontSize: 15
    }
});