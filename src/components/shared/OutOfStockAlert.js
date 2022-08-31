import React, { useState } from 'react';
import { View, StyleSheet, Modal, TouchableOpacity } from 'react-native';
import { PRIMARY_COLOR, SF_PRO_DISPLAY_SEMIBOLD, HORIZONTALMARGIN, SF_PRO_DISPLAY } from './AppTheme';
import { AppText } from './AppText';
import { IconType } from './SharedType';
import { AppIcon } from './AppIcon';

const OutOfStockAlert = (props) => {
    return (
        <Modal animationType={"fade"} transparent={true} visible={props.isShow} onRequestClose={() => { console.log("Modal has been closed.") } }>
            <View style={styles.outStockOuterContainer}>
                <View style={styles.outStockModalInContainer}>
                    <TouchableOpacity style={styles.close} onPress={props.onClose}>
                        <AppIcon iconType={IconType.materialCommunityIcons} name="close" size={20} color={PRIMARY_COLOR} />
                    </TouchableOpacity>
                    <AppText fontType={SF_PRO_DISPLAY_SEMIBOLD} style={styles.outStockTitlt}>Item out of Stock</AppText>
                    <AppText fontType={SF_PRO_DISPLAY} style={styles.outStockMsg}>Additional quantities for this product is not availabale</AppText>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    outStockOuterContainer:{
        backgroundColor: '#00000099',
        alignItems: 'center',
        // justifyContent: 'center',
        padding: 10,
        flex: 1, 
    },
    outStockModalInContainer:{
        backgroundColor: 'white',
        marginTop: '40%',
        paddingHorizontal: HORIZONTALMARGIN,
        paddingVertical: 20,
        width: 240,
        alignContent: 'center',
        borderRadius: 4,
    },
    close:{
        position: 'absolute',
        right: 8,
        top: 4,
        padding: 4,
    },
    outStockTitlt:{
        color: '#DB6032',
        textAlign: 'center',
        marginTop: 10,
        paddingHorizontal: HORIZONTALMARGIN,
    },
    outStockMsg:{
        color: PRIMARY_COLOR,
        marginTop: 12,
        lineHeight: 24,
        fontSize: 14,
        textAlign: 'center',
        letterSpacing: 0.07,
    }
});

export { OutOfStockAlert };