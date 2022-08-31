import PropTypes from 'prop-types';
import React from 'react';
import { StyleSheet, TextInput, Platform, View, Image } from 'react-native';
import { PRIMARY_COLOR, BORDER_COLOR, NUNITO_SANS, EDITTEXT_COLOR, SF_PRO_DISPLAY, SF_PRO_DISPLAY_MEDIUM } from '../AppTheme';
import { AppIcon } from '../AppIcon';

const AppTextInput = (props) => {
    return (
            <View style={[styles.textInputContainer, props.style]}>
                { props.leftIconUri ? {...props.leftIconUri}  :
                <AppIcon name={props.leftIconName} style={styles.iconStyle} size={props.leftIconSize} color={props.iconColor}/>
                }
                <TextInput {...props}
                    ref={props.textRef}
                    textAlign={props. isCenter ? 'center' : null}
                    style={[styles.input, {fontSize: props.fontSize, fontFamily: props.fontType, marginLeft: props.removeLeftSpace ? 0 : 12 }]}
                    placeholderTextColor={ props.placeholderTextColor || PRIMARY_COLOR}
                    underlineColorAndroid="transparent"
                />
            </View>
    );
};

AppTextInput.propTypes = {
    fontType: PropTypes.string,
    fontSize: PropTypes.number,
    leftIconName: PropTypes.string,
    removeLeftSpace: PropTypes.bool,
    leftIconSize: PropTypes.number,
    textRef: PropTypes.string, 
}

AppTextInput.defaultProps = {
    fontType: SF_PRO_DISPLAY_MEDIUM,
    removeLeftSpace: false,
    leftIconSize: 14,
    fontSize: 14,
    textRef: null,
    // multiline: false,
}

const styles = StyleSheet.create({
    textInputContainer:{
        flexDirection: 'row',
        borderColor: BORDER_COLOR,
        borderWidth: 1,
        borderRadius: 3,
        overflow: "hidden",
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: Platform.OS == "ios" ? 8 : 0,
        ...Platform.select({
            android: {
                height: 42,
            }
        }),
        
        // marginHorizontal: 0,
        // padding: 0
    },
    iconStyle:{
    //    top: 1
    },
    input:{
        flex: 1,
        color: EDITTEXT_COLOR
    }
});

export { AppTextInput };

