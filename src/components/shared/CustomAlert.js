import React, {useState} from 'react';
import {View, StyleSheet, Modal} from 'react-native';
import {
  PRODUC_COLOR,
  DIVIDER_COLOR,
  PRIMARY_COLOR,
  SF_PRO_DISPLAY_SEMIBOLD,
  HORIZONTALMARGIN,
  SF_PRO_DISPLAY,
  CHECK_BOX_COLOR,
} from './AppTheme';
import {AppText} from './AppText';
import {AppButton} from './buttons/AppButton';
import {AppTextInput} from './textInputs/AppTextInput';
import CheckBox from 'react-native-check-box';
import {AppIcon} from './AppIcon';
import {IconType} from './SharedType';

const CustomAlert = (props) => {
  const [reason, setReason] = useState('');
  const onOkPress = () => {
    setReason('');
    props.okButtonClick(reason) || null;
  };
  const onNoPress = () => {
    setReason('');
    props.cancelButtonClick() || null;
  };
  return (
    <Modal animationType={'fade'} transparent={true} visible={props.isShow}>
      <View style={styles.outerContainer}>
        <View style={styles.progressContainer}>
          <AppText fontType={SF_PRO_DISPLAY_SEMIBOLD} style={styles.title}>
            {props.title || 'Dusminute'}
          </AppText>
          {props.description ? (
            <AppText fontType={SF_PRO_DISPLAY} style={styles.description}>
              {props.description}
            </AppText>
          ) : null}
          {props?.reason && (
            <View style={{paddingHorizontal: 20, marginBottom: 20}}>
              <AppText style={{fontWeight: 'bold', marginBottom: 10}}>
                Please tell us the reason why?
              </AppText>
              {props?.cancelReasons.map((item) => {
                return (
                  <View style={styles.chckContainer}>
                    <CheckBox
                      isChecked={reason === item}
                      onClick={() => setReason(item)}
                      checkedImage={
                        <AppIcon
                          iconType={IconType.materialCommunityIcons}
                          color={CHECK_BOX_COLOR}
                          name="radiobox-marked"
                          size={25}
                        />
                      }
                      unCheckedImage={
                        <AppIcon
                          iconType={IconType.materialCommunityIcons}
                          color={CHECK_BOX_COLOR}
                          name="radiobox-blank"
                          size={25}
                        />
                      }
                    />
                    <AppText fontType={SF_PRO_DISPLAY} style={styles.chcklbl}>
                      {item}
                    </AppText>
                  </View>
                );
              })}
            </View>
          )}

          <View style={styles.buttonContainer}>
            {props.cancelButton ? (
              <AppButton
                text={props.cancelButton || 'Cancel'}
                style={[styles.btn, {marginRight: 2}]}
                onPress={() => onNoPress()}
              />
            ) : null}
            <AppButton
              text={props.okButton || 'Ok'}
              style={styles.btn}
              onPress={() => onOkPress()}
            />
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
  chcklbl: {
    marginLeft: 7,
  },
  chckContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 2,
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
  divider: {
    borderWidth: 1,
    borderColor: DIVIDER_COLOR,
  },
  title: {
    textAlign: 'center',
    color: PRIMARY_COLOR,
    fontSize: 18,
    paddingBottom: HORIZONTALMARGIN,
  },
  description: {
    textAlign: 'center',
    color: PRIMARY_COLOR,
    fontSize: 16,
    paddingHorizontal: 8,
    paddingBottom: 12,
  },
  buttonContainer: {
    flexDirection: 'row',
  },
  btn: {
    flex: 1,
    borderRadius: 0,
  },
});

export {CustomAlert};
