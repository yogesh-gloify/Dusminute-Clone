import React, {Component, createRef} from 'react';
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
  SECONDRY_COLOR,
} from '../shared/AppTheme';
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
const {width} = Dimensions.get('window');

import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
const Tab = createMaterialTopTabNavigator();
import ListSubProducts from './ListSubProducts';
import MySubscriptions from './MySubscriptions';

const index = ({navigation, route}) => {
  var route = route.params;
  return (
    <MasterView>
      <Header
        title={'My Subscription'}
        headerTitle={styles.headerTitle}
        leftAction={LeftActionType.back}
        navigation={navigation}
      />

      <Tab.Navigator
        initialRouteName={
          route?.navigateTo == 2 ? 'My Subscriptions' : 'Products'
        }
        tabBarOptions={{
          activeTintColor: SECONDRY_COLOR,
          inactiveTintColor: 'gray',
          pressColor: 'gray', //for click (ripple) effect color
          style: {
            backgroundColor: 'white', //color you want to change
          },
          labelStyle: {
            fontSize: 17,
            fontFamily: SF_PRO_DISPLAY_MEDIUM,
            textTransform: 'capitalize',
          },
          indicatorStyle: {
            backgroundColor: 'white',
            height: '100%',
            borderBottomColor: SECONDRY_COLOR,
            borderBottomWidth: 1,
          },
        }}>
        <Tab.Screen name="Products" component={ListSubProducts} />
        <Tab.Screen name="My Subscriptions" component={MySubscriptions} />
      </Tab.Navigator>
    </MasterView>
  );
};

export default index;
