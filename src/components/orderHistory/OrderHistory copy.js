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

const typesOfOrders = [
  {id: 1, name: 'All'},
  {id: 2, name: 'Grocery orders'},
  {id: 3, name: 'Services orders'},
  {id: 4, name: 'Subscriptions'},
];

const OrderHistory = ({navigation}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [orderType, setOrderType] = useState('All');
  const [activeindex, setActiveindex] = useState();

  let rightActions = [
    {
      type: RightActionType.setVacation,
    },
  ];

  const productRenderItem = (item, index) => {
    return (
      <TouchableOpacity
        activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
        onPress={() => {
          setOrderType(item.name);
          setActiveindex(index);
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

  const NoOrderCard = () => {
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

  const VacationCard = () => {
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

  const DateTitle = ({date}) => {
    return (
      <AppText
        fontType={SF_PRO_DISPLAY_SEMIBOLD}
        style={styles.dateOrder}
        color={YELLOW_COLOR}>
        {date}
      </AppText>
    );
  };

  return (
    <MasterView>
      <Header
        title={'Order History Page'}
        headerTitle={styles.headerTitle}
        leftAction={LeftActionType.back}
        navigation={navigation}
        rightActions={rightActions}
      />

      <View
        style={{
          flex: 1,
          backgroundColor: '#f4f4f4',
        }}>
        {isLoading ? (
          <View style={styles.progrssBar}>
            <Progressbar color={PRIMARY_COLOR} size="small" />
          </View>
        ) : (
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
                  ref={(ref) => (flatListRef = ref)}
                  data={typesOfOrders}
                  showsHorizontalScrollIndicator={false}
                  renderItem={({item, index}) => productRenderItem(item, index)}
                  keyExtractor={(item) => item.id.toString()}
                  initialScrollIndex={activeindex}
                  onScrollToIndexFailed={(info) => {
                    const wait = new Promise((resolve) =>
                      setTimeout(resolve, 500),
                    );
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
            <View>
              <TouchableOpacity
                style={{
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                onPress={() => alert('Load More')}>
                <AppText
                  fontType={SF_PRO_DISPLAY_SEMIBOLD}
                  style={styles.subTitleGreen}
                  color={SECONDRY_COLOR}>
                  View previous orders
                </AppText>
              </TouchableOpacity>
            </View>
            <DateTitle date={'Thu | 15 Jan 2022'} />
            <NoOrderCard />
            <DateTitle date={'Wed | 14 Jan 2022'} />
            <VacationCard />
            <DateTitle date={'Tue | 13 Jan 2022'} />
            <RetailOrder />
          </View>
        )}
      </View>
    </MasterView>
  );
};

export default OrderHistory;
