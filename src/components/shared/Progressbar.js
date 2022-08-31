import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';

const Progressbar = ({ size, color, style }) => {
    return (
        <View style={[styles.spinnerStyle, style]}>
            <ActivityIndicator size={size || 'large'} color={color || 'gray'} />
        </View>
    );
};

const styles = StyleSheet.create({
    spinnerStyle: {
        flex: 1,
        justifyContent: 'center',
    }
});

export { Progressbar };