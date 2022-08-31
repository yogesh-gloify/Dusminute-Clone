import { StyleSheet, Dimensions } from 'react-native';
import { SF_PRO_DISPLAY_BOLD, HORIZONTALMARGIN, YELLOW_COLOR } from '../shared/AppTheme';
const { width, height } = Dimensions.get('screen');
const RectHeight = 300;

export default StyleSheet.create({
    headerTitle:{
        fontFamily: SF_PRO_DISPLAY_BOLD,
    },
    header:{
        marginLeft: HORIZONTALMARGIN
    },
    container:{
        paddingHorizontal: HORIZONTALMARGIN,
        marginHorizontal: HORIZONTALMARGIN,
        flex: 1,
    },
   
    msg:{
        textAlign : "center",
    },
    cameraContainer:{
        flex: 1,
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'transparent',
        borderLeftWidth: (width - RectHeight) / 6,
        borderRightWidth: (width - RectHeight) / 6,
        borderTopWidth: ((height - RectHeight) / 3) - Platform.select({ ios: 55, android: 75 }),
        borderBottomWidth: ((height - RectHeight) / 2.4) - Platform.select({ ios: 56, android: 76 }),
        borderColor: 'white'//'#00000096',
    },
    camera: {
        flex: 1,
        // alignItems: 'center',
    },
    corderBorder: {
        position: 'absolute',
        height: '12%',
        width: '12%',
        borderColor: '#DB6032',
        // overflow: 'hidden'
    },
    rectangle: {
        height: RectHeight,
        width: RectHeight,
        backgroundColor: 'transparent',
        position: 'relative',
    },
    topLeftCorner: {
        top: 0,
        left: 0,
        borderLeftWidth: 4,
        borderTopWidth: 4,
        borderTopLeftRadius: 6,
    },
    topRightCorner: {
        top: 0,
        right: 0,
        borderRightWidth: 4,
        borderTopWidth: 4,
        borderTopRightRadius: 6,
    },
    bottomLeftCorner: {
        bottom: 0,
        left: 0,
        borderLeftWidth: 4,
        borderBottomWidth: 4,
        borderBottomLeftRadius: 6,
    },
    bottomRightCorner: {
        bottom: 0,
        right: 0,
        borderRightWidth: 4,
        borderBottomWidth: 4,
        borderBottomRightRadius: 6,
    },
    scanBar: {
        backgroundColor: YELLOW_COLOR,
        height: 2,
        width: '98%',
        marginLeft: '1%'
    },
    scanningText:{
        color: '#ABABAB',
        fontSize: 16,
        marginTop: 32,
    }
});