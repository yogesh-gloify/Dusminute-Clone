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
  Platform,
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
} from '../../shared';
import styles from './../style';
import {
  HORIZONTALMARGIN,
  SF_PRO_DISPLAY,
  TOUCHABLE_ACTIVE_OPACITY,
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY_MEDIUM,
  SF_PRO_DISPLAY_SEMIBOLD,
  PRIMARY_COLOR,
  SECONDRY_COLOR,
  POSITIVE_COLOR,
  YELLOW_COLOR,
} from '../../shared/AppTheme';
import {calculateDicount} from '../../shared/SharedType';
// import LinearGradient from 'react-native-linear-gradient';
import Service from '../../../utilities/Service';
import {
  getUser,
  setBanner,
  getCart,
  setCart,
  clearCart,
  getDeliverable,
} from '../../../utilities/AppStorage';
import defaultImage from '../../../images/launchlogo.png';
import EditIcon from '../../../images/icons/edit.svg';
import CalIcon from '../../../images/icons/calendar2.svg';
const dafaultImageUri = Image.resolveAssetSource(defaultImage).uri;
import moment from 'moment';
import CardSnakbar from '../../shared/components/cardSnakbar';
import {NavigationContainer} from '@react-navigation/native';
const {width} = Dimensions.get('window');
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export const Transaction = ({note, id, amount, date, type}) => {
  return (
    <View
      style={{
        backgroundColor: 'white',
        marginTop: 2,
      }}>
      <View style={{marginHorizontal: 20}}>
        <View
          activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
          style={styles.transactionContainer}>
          <View style={{width: '100%'}}>
            <View style={{maxWidth: '65%'}}>
              <AppText
                numberOfLines={2}
                fontType={SF_PRO_DISPLAY_BOLD}
                style={styles.transactionData}>
                {note}
              </AppText>
            </View>
            <AppText fontType={SF_PRO_DISPLAY} style={styles.transactionData1}>
              {id}
            </AppText>
          </View>

          <TouchableOpacity>
            <View style={{flex: 1}}>
              {type == 1 ? (
                <AppText
                  fontType={SF_PRO_DISPLAY_BOLD}
                  style={styles.amountGreen}>
                  + &#x20B9;{amount.toFixed(2)}
                </AppText>
              ) : (
                <AppText
                  fontType={SF_PRO_DISPLAY_BOLD}
                  style={styles.amountRed}>
                  - &#x20B9;{amount.toFixed(2)}
                </AppText>
              )}
              <AppText fontType={SF_PRO_DISPLAY} style={styles.transactionDate}>
                {date}
              </AppText>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
