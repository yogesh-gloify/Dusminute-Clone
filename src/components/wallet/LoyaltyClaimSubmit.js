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
  SUB_PRODUCT_CHANGED,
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

const LoyaltyClaimSubmit = ({navigation}) => {
  return (
    <MasterView>
      <Header
        title={'Information'}
        headerTitle={styles.headerTitle}
        navigation={navigation}
      />
      <View
        style={{
          alignContent: 'center',
          alignItems: 'center',
          marginTop: '30%',
        }}>
        <View
          style={{width: '60%', alignContent: 'center', alignItems: 'center'}}>
          <AppText fontType={SF_PRO_DISPLAY_BOLD} style={[styles.fontTitle]}>
            SUBMITED!
          </AppText>
          <AppText
            fontType={SF_PRO_DISPLAY}
            style={[styles.fontTitle, {textAlign: 'center'}]}>
            Your request to claim the Loyalty points has been sucessfully
            submitted. Our team would respond within 48 working hours
          </AppText>
          <TouchableOpacity onPress={() => navigation.navigate('Home')}>
            <AppText
              fontType={SF_PRO_DISPLAY_BOLD}
              style={[styles.fontTitle, {fontSize: 15}]}>
              Go to profile
            </AppText>
          </TouchableOpacity>
        </View>
      </View>
    </MasterView>
  );
};

export default LoyaltyClaimSubmit;
