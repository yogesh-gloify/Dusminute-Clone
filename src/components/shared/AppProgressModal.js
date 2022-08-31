import React from 'react';
import { View, StyleSheet, Modal } from 'react-native';
import { Progressbar } from './Progressbar';
import { PRODUC_COLOR } from './AppTheme';

const AppProgressModal = (props) => {
    return (
        <Modal animationType={"fade"} transparent={true} visible={props.isShow}>
            <View style={styles.outerContainer}>
                <View style={styles.progressContainer}>
                    <Progressbar color={PRODUC_COLOR} />
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    outerContainer: {
        backgroundColor: '#00000099',
        justifyContent: 'center',
        padding: 10,
        flex: 1,
    },
    progressContainer: {
        alignSelf: 'center',
        paddingHorizontal: 20,
        paddingVertical: 20,
        borderRadius: 2,
        // backgroundColor: 'white',
        width: '100%'
    },
});

export { AppProgressModal };