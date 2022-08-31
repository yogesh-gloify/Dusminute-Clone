import PropTypes from 'prop-types';
import React from 'react';
import { StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { PRIMARY_COLOR, BORDER_COLOR, EDITTEXT_COLOR, TOUCHABLE_ACTIVE_OPACITY } from '../AppTheme';
import { AppIcon } from '../AppIcon';
import { AppText } from '../../shared';

const AppDropDown = (props) => {
    return (
            <TouchableOpacity activeOpacity={TOUCHABLE_ACTIVE_OPACITY} style={[styles.dropDownContainer, props.style]} onPress={props.onPress} disabled={props.disabled || false}>
                {props.leftIconUri ? {...props.leftIconUri} : (!props.removeLeftIcon ? <AppIcon name={props.leftIconName} size={props.leftIconSize}/> : null)}
                <AppText style={[styles.titleText, {fontSize: props.fontSize ,marginLeft: props.removeLeftIcon ? 0 : 10,color:props.disabled?'gray':'' }, props.titleStyle ]}>{props.title || ""}</AppText>
                <AppIcon name="caret-down" size={props.rightIconSize} style={{...styles.dropdownIcon,color:props.disabled?'gray':'' }}/>
            </TouchableOpacity>
    );
};

AppDropDown.propTypes = {
    leftIconName: PropTypes.string,
    rightIconName: PropTypes.string,
}

AppDropDown.defaultProps = {
    leftIconSize: 14,
    rightIconSize: 18,
    removeLeftIcon: false
}

const styles = StyleSheet.create({
    dropDownContainer:{
        flexDirection: 'row',
        borderColor: BORDER_COLOR,
        alignItems: 'center',
        alignContent: 'center',
        borderWidth: 1,
        borderRadius: 3,
        color:'gray',
        overflow: "hidden",
        paddingHorizontal: 14,
        paddingVertical: 8,
    },
    titleText:{
        fontSize: 14,
        marginLeft: 10,
        marginRight: 10,
        flex: 1,
        
    },
    dropdownIcon:{
        marginTop: Platform.OS == "ios" ? -4 : 0,
  
    }
});

export { AppDropDown };

