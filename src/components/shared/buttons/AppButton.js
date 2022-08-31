import PropTypes from 'prop-types';
import React from 'react';
import { StyleSheet, TouchableOpacity, Text} from 'react-native';
import { AppText } from '../AppText';
import { SECONDRY_COLOR, SF_PRO_DISPLAY, PRIMARY_COLOR, SF_PRO_DISPLAY_SEMIBOLD } from '../AppTheme';
import { Progressbar } from '../Progressbar';

const AppButton = (props) => {
    return (
        <TouchableOpacity {...props} style={[styles.button, props.style, {opacity: (props.isLoading || props.disable) && !props.removeDisableStyle ? 0.6 : 1}]} onPress={props.onPress} disabled={props.isLoading || props.disable}>
            {props.isLoading ? <Progressbar style={{flex: 0, marginRight: 10}} color="white" size="small" /> : null}
            <AppText fontType={SF_PRO_DISPLAY_SEMIBOLD} style={[styles.text, {fontWeight: props.fontWeight}, props.textStyle]}>{props.text}</AppText>
        </TouchableOpacity>
    );
};

AppButton.propTypes = {
    text: PropTypes.string,
    fontWeight: PropTypes.string
}

AppButton.defaultProps = {}

const styles = StyleSheet.create({
    button:{
        backgroundColor: SECONDRY_COLOR,
        padding: 8,
        flexDirection: 'row',
        borderRadius: 3,
        alignItems: 'center',
        justifyContent: "center",
    },
    text:{
        // flex: 1,
        textAlign: 'center',
        color: 'white',
        fontSize: 18,
    }
});

export { AppButton };

