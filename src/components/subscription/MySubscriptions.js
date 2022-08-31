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
  NEGATIVE_COLOR,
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

const ActiveBadge = () => {
  return (
    <View
      style={{
        backgroundColor: '#27AE60',
        width: 70,
        borderRadius: 5,
        alignContent: 'center',
        alignItems: 'center',
        paddingVertical: 5,
      }}>
      <AppText
        adjustSpacing={true}
        fontType={SF_PRO_DISPLAY_MEDIUM}
        style={[styles.productName, {color: 'white', marginTop: 0}]}
        numberOfLines={2}>
        {'Active'}
      </AppText>
    </View>
  );
};

const ExpiredBadge = () => {
  return (
    <View
      style={{
        backgroundColor: YELLOW_COLOR,
        width: 70,
        borderRadius: 5,
        alignContent: 'center',
        alignItems: 'center',
        paddingVertical: 5,
      }}>
      <AppText
        adjustSpacing={true}
        fontType={SF_PRO_DISPLAY_MEDIUM}
        style={[styles.productName, {color: 'white', marginTop: 0}]}
        numberOfLines={2}>
        {'Expired'}
      </AppText>
    </View>
  );
};

const CanceledBadge = () => {
  return (
    <View
      style={{
        backgroundColor: NEGATIVE_COLOR,
        width: 80,
        borderRadius: 5,
        alignContent: 'center',
        alignItems: 'center',
        paddingVertical: 5,
      }}>
      <AppText
        adjustSpacing={true}
        fontType={SF_PRO_DISPLAY_MEDIUM}
        style={[styles.productName, {color: 'white', marginTop: 0}]}
        numberOfLines={2}>
        {'Cancelled'}
      </AppText>
    </View>
  );
};

const MySubscriptions = ({navigation}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    setIsLoading(true);
    initPage();
  }, []);

  React.useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      setIsLoading(true);
      initPage();
    });
    return unsubscribe;
  }, [navigation]);

  const initPage = () => {
    getUser().then((dbuser) => {
      if (dbuser != null) {
        var user = JSON.parse(dbuser);
        mySubscribedProducts(user.communityId._id);
      }
    });
  };

  const mySubscribedProducts = (storeId) => {
    let param = {
      communityId: storeId,
    };

    Service.mySubscribedProducts(param).then((response) => {
      console.log('SUBBEDPRODUCTSSS##', response);
      if (response.success) {
        console.log('SUBBEDPRODUCTSSS##', response);
        setProducts(response.data);
        setIsLoading(false);
      } else {
        console.log('err', response);
        setIsLoading(false);
      }
    });
  };

  const ProductCard = ({item, navigation}) => {
    console.log('MYSUBITEM', item);
    return (
      <TouchableOpacity
        onPress={() =>
          !item.isCancelled
            ? navigation.navigate('ManageSubscription', {
                subId: item._id,
              })
            : null
        }>
        <CardView style={styles.recItemConHcard}>
          <View style={{marginHorizontal: 5}}>
            <View style={[{flexDirection: 'row'}]}>
              <Image
                style={styles.productImg}
                source={{
                  uri: item.product.image,
                }}
              />
              <View style={{marginLeft: 10, marginTop: 10}}>
                <AppText
                  adjustSpacing={true}
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={styles.productName}
                  numberOfLines={1}>
                  {item.product.brand}
                </AppText>

                <AppText
                  adjustSpacing={true}
                  fontType={SF_PRO_DISPLAY_BOLD}
                  style={[
                    styles.productDec,
                    {textTransform: 'capitalize', width: wp('50%')},
                  ]}
                  numberOfLines={2}>
                  {item.product.name}
                </AppText>

                <AppText
                  adjustSpacing={true}
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={styles.productName}
                  numberOfLines={1}>
                  {item.product.unit}
                </AppText>
                <View style={{flexDirection: 'row', marginTop: 5}}>
                  <CalIcon
                    width={18}
                    height={18}
                    style={{marginRight: 5, marginTop: 2}}
                  />
                  <AppText
                    adjustSpacing={true}
                    fontType={SF_PRO_DISPLAY_MEDIUM}
                    style={styles.productName}
                    numberOfLines={1}>
                    {item.type}
                  </AppText>
                  <View
                    style={{
                      alignItems: 'flex-end',
                      position: 'absolute',
                      right: -wp('0%'),
                      bottom: -wp('2%'),
                    }}>
                    {item.isActive ? (
                      <ActiveBadge />
                    ) : item.isCancelled ? (
                      <CanceledBadge />
                    ) : (
                      <ExpiredBadge />
                    )}
                  </View>
                </View>
              </View>
            </View>
            <View style={{marginTop: item.product.name.length > 20 ? 15 : 3}}>
              <View style={styles.center}>
                <View style={styles.devider}></View>
              </View>
              <View style={{marginLeft: 10, marginTop: 10}}>
                <View style={{flexDirection: 'row'}}>
                  <AppText
                    adjustSpacing={true}
                    fontType={SF_PRO_DISPLAY}
                    style={[styles.productDec, {textTransform: 'capitalize'}]}
                    numberOfLines={2}>
                    {'Quantity per day'}
                  </AppText>
                  <AppText
                    adjustSpacing={true}
                    fontType={SF_PRO_DISPLAY}
                    style={[styles.productDecRight]}
                    numberOfLines={2}>
                    {item.quantity}
                  </AppText>
                </View>
                <View style={{flexDirection: 'row'}}>
                  <AppText
                    adjustSpacing={true}
                    fontType={SF_PRO_DISPLAY}
                    style={[styles.productDec, {textTransform: 'capitalize'}]}
                    numberOfLines={2}>
                    {'Quantity remaining'}
                  </AppText>
                  <AppText
                    adjustSpacing={true}
                    fontType={SF_PRO_DISPLAY}
                    style={[styles.productDecRight]}
                    numberOfLines={2}>
                    {/* {item.leftordercount} */}
                    {item.totalQuantityLeft}
                    {/* Approx */}
                  </AppText>
                </View>
                <View style={{flexDirection: 'row'}}>
                  <AppText
                    adjustSpacing={true}
                    fontType={SF_PRO_DISPLAY}
                    style={[styles.productDec, {textTransform: 'capitalize'}]}
                    numberOfLines={2}>
                    {'Valid till'}
                  </AppText>
                  <AppText
                    adjustSpacing={true}
                    fontType={SF_PRO_DISPLAY}
                    style={[styles.productDecRight]}
                    numberOfLines={2}>
                    {(item.expireDate &&
                      moment(item.expireDate).format('DD MMM YYYY')) ||
                      'No date'}
                  </AppText>
                </View>
              </View>
              <View style={{marginLeft: 10, marginBottom: 10}}>
                <View style={[styles.priceContainer, {flexDirection: 'row'}]}>
                  <AppText
                    onPress={() =>
                      navigation.navigate('NeedHelp', {order: item})
                    }
                    weight="bold"
                    color={SECONDRY_COLOR}
                    style={styles.needHelp}>
                    Need help?
                  </AppText>
                  {item.isActive ? (
                    <TouchableOpacity
                      style={
                        (styles.needHelp,
                        {
                          alignItems: 'flex-end',
                          marginLeft: 'auto',
                          marginRight: 10,
                          marginTop: 10,
                          fontSize: 16,
                        })
                      }>
                      <AppText
                        onPress={() =>
                          navigation.navigate('ManageSubscription', {
                            subId: item._id,
                            screen: 'mysubscriptions',
                          })
                        }
                        weight="bold"
                        color={YELLOW_COLOR}>
                        Edit
                      </AppText>
                    </TouchableOpacity>
                  ) : item.isCancelled ? (
                    <AppText
                      // onPress={needHelpCallback}
                      weight="bold"
                      color={YELLOW_COLOR}
                      style={
                        (styles.needHelp,
                        {
                          alignItems: 'flex-end',
                          marginLeft: 'auto',
                          marginRight: 10,
                          marginTop: 10,
                          color: 'red',
                          fontSize: 16,
                        })
                      }>
                      Cancelled
                    </AppText>
                  ) : (
                    <AppText
                      // onPress={needHelpCallback}
                      weight="bold"
                      color={YELLOW_COLOR}
                      style={
                        (styles.needHelp,
                        {
                          alignItems: 'flex-end',
                          marginLeft: 'auto',
                          marginRight: 10,
                          marginTop: 10,
                          fontSize: 16,
                        })
                      }>
                      Recharge Now
                    </AppText>
                  )}
                </View>
              </View>
            </View>
          </View>
        </CardView>
      </TouchableOpacity>
    );
  };

  const fruitsVeg = [
    {id: 1, name: 'Fruits'},
    {id: 2, name: 'Vegetables'},
    {id: 3, name: 'Herbs and flowers'},
    {id: 4, name: 'Herbs and flowers'},
    {id: 5, name: 'Herbs and flowers'},
    {id: 6, name: 'Herbs and flowers'},
  ];

  const NoActiveSubs = ({navigation}) => {
    return (
      <View
        style={{
          marginTop: '15%',
          alignContent: 'center',
          alignItems: 'center',
        }}>
        <Image
          style={styles.subscriberImg}
          source={require('./../../images/subscriber.png')}
        />
        <AppText weight="bold" color={YELLOW_COLOR}>
          Sorry
        </AppText>
        <AppText
          fontType={SF_PRO_DISPLAY_SEMIBOLD}
          style={{letterSpacing: 0.7}}
          color="black">
          You have no active subscriptions!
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
          color="gray">
          Explore our range of products & enjoy timely deliveries
        </AppText>

        <TouchableOpacity onPress={() => navigation.navigate('Products')}>
          <AppText
            fontType={SF_PRO_DISPLAY_SEMIBOLD}
            style={{
              letterSpacing: 0.7,
              textDecorationLine: 'underline',
              marginTop: 10,
              fontSize: 15,
              paddingBottom: 10,
            }}
            color={SECONDRY_COLOR}>
            Explore now
          </AppText>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <MasterView
      style={{
        backgroundColor: '#f4f4f4',
        alignItems: 'center',
      }}>
      {isLoading ? (
        <View style={styles.progrssBar}>
          <Progressbar color={PRIMARY_COLOR} size="small" />
        </View>
      ) : (
        <>
          {products.length > 0 ? (
            <View
              style={{
                paddingHorizontal: HORIZONTALMARGIN,
              }}>
              <FlatList
                showsVerticalScrollIndicator={false}
                data={products}
                renderItem={({item, index}) => (
                  <ProductCard item={item} navigation={navigation} />
                )}
                keyExtractor={(item) => item._id.toString()}
                ListFooterComponent={<View style={{paddingBottom: 100}}></View>}
              />
            </View>
          ) : (
            <NoActiveSubs navigation={navigation} />
          )}
        </>
      )}
    </MasterView>
  );
};

export default MySubscriptions;
