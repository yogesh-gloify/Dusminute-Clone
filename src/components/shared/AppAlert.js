import PropTypes from 'prop-types';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AppText } from './AppText';
import { AppIcon } from './AppIcon';

const AppAlert = (props) => {
    return (
        <View style={[styles.container, props.style]} >
            <AppIcon name="exclamation-triangle" size={14} color="#DB6032" />
            <AppText style={styles.msg}>{props.msg}</AppText>
        </View>
    );
};

AppAlert.propTypes = {
    // fontType: PropTypes.string,
}

AppAlert.defaultProps = {
    // fontType: NUNITO_SANS,
}

const styles = StyleSheet.create({
    container:{
        flexDirection: 'row',
        backgroundColor: 'white',
        padding: 6,
        borderRadius: 6,
        borderColor: '#E2E2E2',
        borderWidth: 1,
        justifyContent: "center",
        alignItems: 'center'
    },
    msg:{
        fontSize: 14,
        textAlign: 'center',
        marginLeft: 6,
    }
});

export { AppAlert };

