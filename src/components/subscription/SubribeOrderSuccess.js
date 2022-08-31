import React, {Component, createRef, useState, useEffect} from 'react';
import {
  View,
  TouchableOpacity,
  FlatList,
  Image,
  ScrollView,
  DeviceEventEmitter,
  Dimensions,
  AppState,
} from 'react-native';
import {
  MasterView,
  AppText,
  Header,
  LeftActionType,
  RightActionType,
  AppButton,
  AppSlider,
  fromatDiscount,
  CART_CHANGE,
  Progressbar,
  convertKg,
  logEvent,
  ANALYTICS,
  CustomAlert,
  AppIcon,
  convertGKG,
  IconType,
  priceFormat,
  AppActionSheet,
  OutOfStockAlert,
  bannerType,
  CardView,
} from '../shared';
import styles from './style';
import {
  HORIZONTALMARGIN,
  SF_PRO_DISPLAY,
  TOUCHABLE_ACTIVE_OPACITY,
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY_MEDIUM,
  SF_PRO_DISPLAY_SEMIBOLD,
  PRIMARY_COLOR,
  YELLOW_COLOR,
  SECONDRY_COLOR,
} from '../shared/AppTheme';
import {calculateDicount} from '../shared/SharedType';
// import LinearGradient from 'react-native-linear-gradient';
import Service from '../../utilities/Service';
import {
  getUser,
  setBanner,
  getCart,
  setCart,
  clearCart,
  getDeliverable,
} from '../../utilities/AppStorage';
import defaultImage from '../../images/launchlogo.png';
const dafaultImageUri = Image.resolveAssetSource(defaultImage).uri;
import moment from 'moment';
import CardSnakbar from '../shared/components/cardSnakbar';
import {NavigationContainer} from '@react-navigation/native';
const {width} = Dimensions.get('window');

const SubribeOrderSuccess = ({navigation}) => {
  const Banner = ({navigation}) => {
    return (
      <View
        style={{
          marginTop: '50%',
          alignContent: 'center',
          alignItems: 'center',
        }}>
        <Image
          style={styles.subscriberImg}
          source={require('./../../images/successOrder.png')}
        />
        <AppText
          weight="bold"
          color="white"
          style={{
            fontSize: 25,
          }}>
          Subscribed succesfully
        </AppText>
        <AppText
          fontType={SF_PRO_DISPLAY}
          style={{
            marginTop: 10,
            letterSpacing: 0.7,
            textAlign: 'center',
            fontSize: 17,
            paddingHorizontal: HORIZONTALMARGIN,
          }}
          color="white">
          Please check your order calendar to see upcoming orders
        </AppText>

        <TouchableOpacity
          onPress={() =>
            navigation.navigate('Subscriptions', {
              params: {screen: 'My Subscriptions'},
            })
          }>
          <AppText
            fontType={SF_PRO_DISPLAY_SEMIBOLD}
            style={styles.subTitleGreen}
            color={'white'}>
            Go to orders
          </AppText>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <MasterView
      style={{
        paddingTop: '5%',
        backgroundColor: '#4cad91',
      }}>
      <AppText
        onPress={() => navigation.push('Home')}
        fontType={SF_PRO_DISPLAY}
        weight="bold"
        color="white"
        style={{
          fontSize: 35,
          position: 'absolute',
          top: 30,
          right: 20,
        }}>
        x
      </AppText>

      <Banner navigation={navigation} />
    </MasterView>
  );
};

export default SubribeOrderSuccess;
