import React from 'react';
import { View, StyleSheet, Modal } from 'react-native';
import { PRODUC_COLOR, DIVIDER_COLOR, PRIMARY_COLOR, SF_PRO_DISPLAY_SEMIBOLD, HORIZONTALMARGIN, SF_PRO_DISPLAY } from './AppTheme';
import { AppText } from './AppText';
import { AppButton } from './buttons/AppButton';

const CustomAlert = (props) => {
    return (
        <Modal animationType={"fade"} transparent={true} visible={props.isShow}>
            <View style={styles.outerContainer}>
                <View style={styles.progressContainer}>
                    <AppText fontType={SF_PRO_DISPLAY_SEMIBOLD} style={styles.title}>{props.title || "Dusminute"}</AppText>
                    {props.description ? <AppText fontType={SF_PRO_DISPLAY} style={styles.description}>{props.description}</AppText> : null}
                    <View style={styles.buttonContainer}>
                        {props.cancelButton ? <AppButton text={props.cancelButton || "Cancel"} style={[styles.btn, {marginRight: 2}]} onPress={props.cancelButtonClick || null}/> : null}
                        <AppButton text={props.okButton || "Ok"} style={styles.btn} onPress={props.okButtonClick || null}/>
                    </View>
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
        paddingTop: HORIZONTALMARGIN,
        borderRadius: 2,
        backgroundColor: 'white',
        width: '90%',
        borderRadius: 6,
        overflow: 'hidden',
    },
    divider:{
        borderWidth: 1,
        borderColor: DIVIDER_COLOR,
    },
    title:{
        textAlign: "center",
        color: PRIMARY_COLOR,
        fontSize: 18,
        paddingBottom: HORIZONTALMARGIN,
    },
    description:{
        textAlign: "center",
        color: PRIMARY_COLOR,
        fontSize: 16,
        paddingHorizontal: 8,
        paddingBottom: 12,
    },
    buttonContainer:{
        flexDirection: 'row',
    },
    btn:{
        flex: 1,
        borderRadius: 0,
    }
});

export { CustomAlert };