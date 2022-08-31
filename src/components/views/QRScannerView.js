import Permissions from 'react-native-permissions';
import React, {useRef, useEffect, useState} from 'react';
import {
  AppState,
  Platform,
  View,
  StyleSheet,
  Animated,
  Easing,
  TouchableOpacity,
  Linking,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import {RNCamera} from 'react-native-camera';

import {AppText} from '../shared';
import {checkPermission, requestPermission} from '../../libs/devicePermissions';
import {
  SF_PRO_DISPLAY_MEDIUM,
  YELLOW_COLOR,
  TOUCHABLE_ACTIVE_OPACITY,
  SECONDRY_COLOR,
  SF_PRO_DISPLAY,
} from '../shared/AppTheme';

const CAMERA_PERMISSION = Platform.select({
  android: Permissions.PERMISSIONS.ANDROID.CAMERA,
  ios: Permissions.PERMISSIONS.IOS.CAMERA,
});

const SCANNER_CAMERA_SIZE = 300;
const SCANNER_SIZE = 240;

const styles = StyleSheet.create({
  camera: {
    alignItems: 'center',
    marginTop: 20,
  },
  cameraContainer: {
    alignItems: 'center',
  },
  corderBorder: {
    position: 'absolute',
    height: 30,
    width: 30,
    borderColor: '#DB6032',
  },
  rectangle: {
    height: SCANNER_SIZE,
    width: SCANNER_SIZE,
  },
  topLeftCorner: {
    top: 0,
    left: 0,
    borderLeftWidth: 4,
    borderTopWidth: 4,
    borderTopLeftRadius: 6,
  },
  topRightCorner: {
    top: 0,
    right: 0,
    borderRightWidth: 4,
    borderTopWidth: 4,
    borderTopRightRadius: 6,
  },
  bottomLeftCorner: {
    bottom: 0,
    left: 0,
    borderLeftWidth: 4,
    borderBottomWidth: 4,
    borderBottomLeftRadius: 6,
  },
  bottomRightCorner: {
    bottom: 0,
    right: 0,
    borderRightWidth: 4,
    borderBottomWidth: 4,
    borderBottomRightRadius: 6,
  },
  scanBar: {
    backgroundColor: YELLOW_COLOR,
    height: 2,
    width: '98%',
    marginLeft: '1%',
  },
  loading: {
    backgroundColor: YELLOW_COLOR,
    height: 2,
    width: '98%',
    marginTop: SCANNER_SIZE / 2,
  },
  scanningText: {
    color: '#ABABAB',
    fontSize: 16,
    marginTop: 140,
    textAlign: 'center',
  },
  settingText: {
    fontSize: 16,
    letterSpacing: 2,
    color: 'white',
  },
  settingButtonContainer: {
    marginTop: 40,
  },
  settingButton: {
    alignItems: 'center',
    backgroundColor: SECONDRY_COLOR,
    borderRadius: 6,
    padding: 12,
    justifyContent: 'center',
  },
});

const {LIMITED, GRANTED, DENIED, BLOCKED} = Permissions.RESULTS;
const SETTING = 'SETTING';

const QRScannerView = ({onSuccessCallback, loading, navigation}) => {
  const appState = useRef(AppState.currentState);
  const [scannerPermission, setScannerPermission] = useState('');

  const animatedValue = new Animated.Value(0);

  const checkAndRequestPermission = () => {
    checkPermission(CAMERA_PERMISSION).then((permission) => {
      if (Platform.OS === 'ios') {
        if (permission === DENIED) {
          requestPermission(CAMERA_PERMISSION).then((granted) => {
            setScannerPermission(granted);
          });
        } else {
          setScannerPermission(permission);
        }
      } else {
        if (!permission) {
          requestPermission(CAMERA_PERMISSION).then((granted) => {
            setScannerPermission(granted);
          });
        } else {
          setScannerPermission(GRANTED);
        }
      }
    });
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      checkAndRequestPermission();
    });

    return unsubscribe;
  }, [navigation]);

  useEffect(() => {
    if (navigation.isFocused()) {
      checkAndRequestPermission();
    }
  }, []);

  const startScanning = (isReverse = false) => {
    const toValue = isReverse ? 0 : SCANNER_SIZE;

    Animated.timing(animatedValue, {
      toValue: toValue,
      duration: 1500,
      easing: Easing.linear,
      sInteraction: false,
      useNativeDriver: true,
    }).start(() => startScanning(!isReverse));
  };

  useEffect(() => {
    if (
      (!loading && scannerPermission === GRANTED) ||
      scannerPermission === LIMITED
    ) {
      startScanning();
    }
  }, [scannerPermission, loading]);

  if (scannerPermission === SETTING) {
    return (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <AppText
          fontType={SF_PRO_DISPLAY_MEDIUM}
          style={[styles.msg, {marginBottom: 8}]}>
          Open Scanner
        </AppText>
        <AppText
          fontType={SF_PRO_DISPLAY_MEDIUM}
          style={[styles.msg, {fontSize: 16, textAlign: 'center'}]}>
          Please hit "Launch Camera" to open scanner
        </AppText>
        <View style={styles.settingButtonContainer}>
          <TouchableOpacity
            activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
            style={styles.settingButton}
            onPress={() => checkAndRequestPermission()}>
            <AppText fontType={SF_PRO_DISPLAY} style={styles.settingText}>
              Launch Scanner
            </AppText>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  if (
    scannerPermission === 'never_ask_again' ||
    scannerPermission === DENIED ||
    scannerPermission === BLOCKED
  ) {
    return (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <AppText
          fontType={SF_PRO_DISPLAY_MEDIUM}
          style={[styles.msg, {marginBottom: 8}]}>{`Oh no :(`}</AppText>
        <AppText
          fontType={SF_PRO_DISPLAY_MEDIUM}
          style={[
            styles.msg,
            {fontSize: 16, textAlign: 'center'},
          ]}>{`Looks like the camera permission is not granted. Please go to the phone app settings and allow camera`}</AppText>
        <View style={styles.settingButtonContainer}>
          <TouchableOpacity
            activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
            style={styles.settingButton}
            onPress={() => {
              Linking.openSettings();
              setTimeout(() => setScannerPermission(SETTING), 0);
            }}>
            <AppText fontType={SF_PRO_DISPLAY} style={styles.settingText}>
              Settings
            </AppText>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.cameraContainer}>
      <View style={{position: 'absolute', top: -180}}>
        <AppText
          fontType={SF_PRO_DISPLAY_MEDIUM}
          style={[
            styles.msg,
            {textAlign: 'center'},
          ]}>{`Welcome to DM 24/7 Store. \nScan the QR code to open \nvending machines`}</AppText>
      </View>
      <View style={{height: SCANNER_CAMERA_SIZE, width: SCANNER_CAMERA_SIZE}}>
        {(scannerPermission === GRANTED || scannerPermission === LIMITED) && (
          <RNCamera
            onBarCodeRead={!loading && onSuccessCallback}
            style={styles.camera}
            type={RNCamera.Constants.Type.back}
            barCodeTypes={[RNCamera.Constants.BarCodeType.qr]}
            permissionDialogTitle={null}
            captureAudio={false}
            permissionDialogMessage={null}>
            <View style={styles.rectangleContainer}>
              <View style={styles.rectangle}>
                <View style={[styles.corderBorder, styles.topLeftCorner]} />
                <View style={[styles.corderBorder, styles.topRightCorner]} />
                <View style={[styles.corderBorder, styles.bottomRightCorner]} />
                <View style={[styles.corderBorder, styles.bottomLeftCorner]} />
                {loading ? (
                  <View style={styles.loading} />
                ) : (
                  <Animated.View
                    style={{transform: [{translateY: animatedValue}]}}>
                    <View style={styles.scanBar} />
                  </Animated.View>
                )}
              </View>
            </View>
          </RNCamera>
        )}
      </View>
      <View style={{position: 'absolute', bottom: -100}}>
        <AppText
          fontType={SF_PRO_DISPLAY_MEDIUM}
          style={styles.scanningText}>{`${
          loading ? 'Validating' : 'Scanning'
        } the code...`}</AppText>
      </View>
    </View>
  );
};

export default QRScannerView;
