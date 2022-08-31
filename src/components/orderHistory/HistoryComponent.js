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
  POSITIVE_COLOR,
  YELLOW_COLOR,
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

import NoOrderIcon from '../../images/icons/noOrder.svg';

import IIcon from '../../images/icons/ibutton.svg';
import PauseIcon from '../../images/icons/pause.svg';
import CalIcon from '../../images/icons/calendar2.svg';
const dafaultImageUri = Image.resolveAssetSource(defaultImage).uri;
import moment from 'moment';
import CardSnakbar from '../shared/components/cardSnakbar';
import {NavigationContainer} from '@react-navigation/native';
const {width} = Dimensions.get('window');
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import RetailOrder from './RetailOrder';

export const NoOrderCard = () => {
  return (
    <View
      style={{
        backgroundColor: 'white',
        marginTop: 5,
        paddingVertical: 7,
      }}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
          alignContent: 'center',
          alignItems: 'center',
        }}>
        <NoOrderIcon width={20} height={20} />
        <AppText
          fontType={SF_PRO_DISPLAY}
          style={styles.dateOrder}
          color={'black'}>
          No order for this day
        </AppText>
      </View>
    </View>
  );
};

export const VacationCard = () => {
  return (
    <View
      style={{
        backgroundColor: 'white',
        marginTop: 5,
        paddingVertical: 7,
      }}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
          alignContent: 'center',
          alignItems: 'center',
        }}>
        <PauseIcon width={20} height={20} />
        <AppText
          fontType={SF_PRO_DISPLAY}
          style={{
            ...styles.subTitleGreen,
            textDecorationLine: 'none',
            marginLeft: HORIZONTALMARGIN,
          }}
          color={SECONDRY_COLOR}>
          Vacation Active
        </AppText>
      </View>
    </View>
  );
};

export const DateTitle = ({date}) => {
  return (
    <View style={{marginTop: 20, marginBottom: -5}}>
      <AppText
        fontType={SF_PRO_DISPLAY_SEMIBOLD}
        style={styles.dateOrder}
        color={YELLOW_COLOR}>
        {moment(date).format('ddd | DD MMM YYYY')}
      </AppText>
    </View>
  );
};

export const SortTitles = ({ordersCount, selectedType, onSelectType}) => {
  console.log('selectedTypesssss', selectedType);
  var typesOfOrders = [
    {id: 1, name: 'All'},
    {id: 2, name: 'Grocery orders'},
    {id: 3, name: 'Services orders'},
    {id: 4, name: 'Subscriptions'},
    {id: 5, name: 'NIFLR Orders'},
  ];

  if (ordersCount.niflrOrders == 0) {
    typesOfOrders.splice(4, 4);
  }

  if (ordersCount.groceryOrders == 0) {
    typesOfOrders.splice(1, 1);
  }

  if (ordersCount.serviceOrders == 0) {
    typesOfOrders.splice(2, 3);
  }

  if (ordersCount.subscriptions == 0) {
    typesOfOrders.splice(3, 3);
  }

  var selectedTypp;
  if (selectedType === 1) {
    selectedTypp = 'All';
  } else if (selectedType === 2) {
    selectedTypp = 'Grocery orders';
  } else if (selectedType === 3) {
    selectedTypp = 'Services orders';
  } else if (selectedType === 4) {
    selectedTypp = 'Subscriptions';
  } else if (selectedType === 5) {
    selectedTypp = 'NIFLR Orders';
  }

  const [isLoading, setIsLoading] = useState(false);
  const [orderType, setOrderType] = useState(selectedTypp);
  const [activeindex, setActiveindex] = useState();

  const productRenderItem = (item, index) => {
    return (
      <TouchableOpacity
        activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
        onPress={() => {
          setOrderType(item.name);
          setActiveindex(index);
          onSelectType(item.id);
        }}>
        <View
          style={[
            styles.catItemView,
            item.name == orderType ? styles.activeCat : null,
          ]}>
          <AppText
            style={[
              styles.cartName,
              item.name == orderType ? {color: '#0C7D63'} : null,
            ]}
            fontType={SF_PRO_DISPLAY_MEDIUM}>
            {item.name}
          </AppText>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View>
      {typesOfOrders.length > 0 ? (
        <View style={styles.horizontalContainer}>
          <FlatList
            contentContainerStyle={{
              paddingStart: HORIZONTALMARGIN,
              paddingBottom: '5%',
              paddingTop: '3%',
            }}
            horizontal={true}
            data={typesOfOrders}
            showsHorizontalScrollIndicator={false}
            renderItem={({item, index}) => productRenderItem(item, index)}
            keyExtractor={(item) => item.id.toString()}
            initialScrollIndex={activeindex}
            onScrollToIndexFailed={(info) => {
              const wait = new Promise((resolve) => setTimeout(resolve, 500));
              wait.then(() => {
                flatListRef.current?.scrollToIndex({
                  index: info.index,
                  animated: true,
                });
              });
            }}
          />
        </View>
      ) : null}
    </View>
  );
};

export const ModifiedOrderStmt = ({paidAmount = 0}) => (
  <View>
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 12,
        marginBottom: 5,
      }}>
      <IIcon
        width={18}
        style={{
          marginTop: Platform.OS === 'ios' ? -14 : -13,
          marginLeft: 2,
          marginRight: 5,
          marginBottom: -20,
        }}
      />
      <AppText
        fontType={SF_PRO_DISPLAY_BOLD}
        style={[styles.total, {fontSize: 16}]}>
        Your order details have been Modified
      </AppText>
    </View>

    <View style={[styles.orderItemInnerList, {marginTop: 5, marginBottom: 7}]}>
      <AppText fontType={SF_PRO_DISPLAY_BOLD} style={[styles.total]}>
        Paid amount
      </AppText>
      <AppText fontType={SF_PRO_DISPLAY_BOLD} style={[styles.total]}>
        ₹ {Math.round(paidAmount).toFixed()}
      </AppText>
    </View>
  </View>
);

export const SubBadge = () => (
  <View
    style={{
      width: 100,
      height: 25,
      backgroundColor: '#FA9334',
      borderColor: '#FA9334',
      borderWidth: 1,
      borderRadius: 10,
      borderWidth: 1,
      borderRadius: 15,
      justifyContent: 'center',
      alignItems: 'center',
      alignItems: 'center',
      alignSelf: 'center',
    }}>
    <AppText
      fontType={SF_PRO_DISPLAY}
      style={{
        fontSize: 15,
        color: 'white',
        justifyContent: 'center',
        alignItems: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        marginTop: -2,
      }}>
      Subscription
    </AppText>
  </View>
);

export const ServiceBadge = () => (
  <View
    style={{
      width: 100,
      height: 25,
      backgroundColor: '#9B51E0',
      borderColor: '#9B51E0',
      borderWidth: 1,
      borderRadius: 15,
      justifyContent: 'center',
      alignItems: 'center',
      alignItems: 'center',
      alignSelf: 'center',
    }}>
    <AppText
      fontType={SF_PRO_DISPLAY}
      style={{
        fontSize: 15,
        color: 'white',
        justifyContent: 'center',
        alignItems: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        marginTop: -2,
      }}>
      Services
    </AppText>
  </View>
);
export const GroceryBadge = () => (
  <View
    style={{
      width: 100,
      height: 25,
      borderWidth: 1,
      borderRadius: 15,
      justifyContent: 'center',
      alignItems: 'center',
      alignItems: 'center',
      alignSelf: 'center',
      backgroundColor: '#2F80ED',
      borderColor: '#2F80ED',
    }}>
    <AppText
      fontType={SF_PRO_DISPLAY}
      style={{
        fontSize: 15,
        color: 'white',
        justifyContent: 'center',
        alignItems: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        marginTop: -2,
      }}>
      Grocery
    </AppText>
  </View>
);
