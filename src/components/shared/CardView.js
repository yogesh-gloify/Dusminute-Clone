import React from 'react';
import { StyleSheet, View } from 'react-native';

const CardView = (props) => {
    return (
        <View style={[styles.container, props.style]}>
            {props.children}
        </View>
    );
};

const styles = StyleSheet.create({
    container:{
        borderRadius: 10,
        backgroundColor: 'white',
        flex: 1,
        marginTop: 22,
        paddingBottom: 10,
        borderRadius: 8,
        // shadowColor: "#000000",
        // shadowOpacity: 0.1,
        // shadowRadius: 2,
        // shadowOffset: {
        //   height: 1,
        //   width: 0
        // }
    }
});

export { CardView };

