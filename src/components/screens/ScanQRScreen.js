import React, {useContext, useState, useCallback} from 'react';
import {StyleSheet, Image, View, Alert, Vibration} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';

import AppContext from '../contexts/AppContext';
import QRScannerView from '../views/QRScannerView';
import Service from '../../utilities/Service';
import {LeftActionType, RightActionType, ANALYTICS} from '../shared/SharedType';
import {
  MasterView,
  Header,
  AppText,
  Progressbar,
  AppProgressModal,
} from '../shared';
import {
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY_MEDIUM,
  HORIZONTALMARGIN,
  YELLOW_COLOR,
} from '../shared/AppTheme';

const styles = StyleSheet.create({
  headerTitle: {
    fontFamily: SF_PRO_DISPLAY_BOLD,
  },
  header: {
    marginLeft: HORIZONTALMARGIN,
  },
  container: {
    justifyContent: 'center',
    flex: 1,
  },
  msg: {
    textAlign: 'center',
  },
  headerTitle: {
    fontFamily: SF_PRO_DISPLAY_BOLD,
  },
  launchingSoonImage: {
    flex: 1,
  },
});

const NIFLR_VALIDATION = {
  WALLET_LEVEL: 'Wallet level',
  PROFILE_LEVEL: 'Profile level',
};

const ScanQRScreen = ({navigation}) => {
  const {currentUser} = useContext(AppContext);
  const [loader, setLoader] = useState(false);

  const isNiflrUser = currentUser?.communityId?.niflr;
  console.log('dmscreen', currentUser?.communityId);

  useFocusEffect(
    useCallback(() => {
      setLoader(false);
    }, []),
  );

  const validateNiflrUser = () =>
    new Promise((resolve) => {
      Service.getAllowedInfo().then((response) => {
        if (response.success) {
          resolve();
          return;
        }

        switch (response.data) {
          case NIFLR_VALIDATION.WALLET_LEVEL:
            Alert.alert(
              'Wallet Insufficient',
              'Looks like your wallet balance is insufficient. Kindly recharge before proceeding.',
              [
                {text: 'Cancel', onPress: () => setLoader(false)},
                {
                  text: 'Wallet',
                  onPress: () => navigation.navigate('Wallet'),
                  style: 'ok',
                },
              ],
            );
            break;

          case NIFLR_VALIDATION.PROFILE_LEVEL:
            Alert.alert(
              'Profile Incomplete',
              'Looks like your profile is incomplete. Kindly fill up the required details before proceeding',
              [
                {text: 'Cancel', onPress: () => setLoader(false)},
                {
                  text: 'Profile',
                  onPress: () =>
                    navigation.navigate('EditUser', {user: currentUser}),
                  style: 'ok',
                },
              ],
            );
            break;

          default:
            Alert.alert(
              'Profile Incomplete',
              'Looks like your profile is incomplete & wallet has insufficient balance. Kindly complete before proceeding',
              [
                {text: 'Cancel', onPress: () => setLoader(false)},
                {
                  text: 'Profile',
                  onPress: () =>
                    navigation.navigate('EditUser', {user: currentUser}),
                  style: 'ok',
                },
              ],
            );
            break;
        }
      });
    });

  const fetchNiflrProducts = ({qrCode}) => {
    validateNiflrUser().then(() => {
      Service.niflrUnlockMachine({qrCode}).then((response) => {
        if (!response.success) {
          Alert.alert('', response.message, [
            {text: 'Ok', onPress: () => setLoader(false)},
          ]);
          return;
        }

        navigation.push('LiveCart');
      });
    });
  };

  const barcodeScannerCallback = (result) => {
    setLoader(true);
    Vibration.vibrate(100);
    fetchNiflrProducts({qrCode: result.data});
  };

  return (
    <MasterView>
      <Header
        title={currentUser.communityId.name}
        headerTitle={styles.headerTitle}
        isDropdown={true}
        leftIconColor={YELLOW_COLOR}
        leftAction={LeftActionType.location}
        navigation={navigation}
        rightActions={[
          {
            type: RightActionType.search,
          },
        ]}
      />
      <View style={styles.container}>
        {isNiflrUser ? (
          <QRScannerView
            onSuccessCallback={barcodeScannerCallback}
            loading={loader}
            navigation={navigation}
          />
        ) : (
          <>
            <AppText
              fontType={SF_PRO_DISPLAY_MEDIUM}
              style={
                styles.msg
              }>{`Sorry, looks like DM 24x7 \nis not active for your community \nComing Soon !`}</AppText>
            <Image
              source={{
                uri: 'https://dusminutefilestore.s3.ap-south-1.amazonaws.com/generals/launching_soon.png',
              }}
              style={styles.launchingSoonImage}
            />
          </>
        )}
        <AppProgressModal isShow={false} />
      </View>
    </MasterView>
  );
};

export default ScanQRScreen;
