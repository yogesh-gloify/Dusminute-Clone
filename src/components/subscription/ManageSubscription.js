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
import Toast, {DURATION} from 'react-native-easy-toast';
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
import EditIcon from '../../images/icons/edit.svg';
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
import {GreenButton, RedButton} from './subComponents/Buttons';
import {Transaction} from './subComponents/Basics';
import {ConfirmationModal} from './subComponents/Modals';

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

const ManageSubscription = ({navigation, route}) => {
  const {subId, screen} = route.params;
  const [isLoading, setIsLoading] = useState(false);
  const [productDetails, setProductDetails] = useState({});
  const [shedules, setShedules] = useState([]);
  const [sortedShedules, setSortedShedules] = useState([]);
  const [resData, setResData] = useState();
  const [count, setCount] = useState(5);
  const [isCancelConfirmVisible, setIsCancelConfirmVisible] = useState(false);
  const [isExpired, setIsExpired] = useState(false);
  const [clearCartAlertVisible, setClearCartAlertVisible] = useState(false);

  console.log('screenfrom', screen);
  React.useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      setIsLoading(true);
      initPage();
    });
    return unsubscribe;
  }, [navigation]);

  useEffect(() => {
    setIsLoading(true);

    initPage();
  }, []);

  useEffect(() => {
    calculateShedules();
  }, [shedules, count]);

  const clearAndAddProduct = () => {
    clearCart();
    setClearCartAlertVisible(false);
    addToCart();
  };

  const initPage = () => {
    let param = {
      subscribeId: subId,
    };

    Service.getSubscribeProductById(param).then((response) => {
      if (response.success) {
        console.log('PRODUCTSSSDETAILSS##', param, response);
        let res = response.data;

        let fututreDates = res.futureDates;
        let fututreDatess = fututreDates.filter(
          (item) => item.isCancled == false,
        );
        // console.log('Shedulesss', fututreDatess);
        setProductDetails(res.product);
        setShedules(fututreDatess);
        setResData(res);
        setIsExpired(res.isCompleted);
        setIsLoading(false);
      } else {
        console.log('err', response);
        setIsLoading(false);
      }
    });
  };
  const calculateShedules = () => {
    let limit = parseInt(count);
    let totalCount = shedules.length;

    var sheduless = shedules.slice(0, limit);
    console.log('sortedshdeull', sheduless, count);

    setSortedShedules(sheduless);
  };

  const ProductCard = ({productDetails, navigation, data}) => {
    console.log('prddataa', data);
    let prd = productDetails;

    return (
      <>
        {Object.keys(prd).length > 0 && (
          <CardView style={[styles.recItemConHcard]}>
            <View style={[{flexDirection: 'row'}]}>
              <Image
                style={styles.productImg}
                source={{
                  uri: prd.image,
                }}
              />
              <View style={{marginLeft: 10, marginTop: 10}}>
                <AppText
                  adjustSpacing={true}
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={styles.productName}
                  numberOfLines={1}>
                  {prd.brand}
                </AppText>
                <AppText
                  adjustSpacing={true}
                  fontType={SF_PRO_DISPLAY_BOLD}
                  style={[
                    styles.productDec,
                    {
                      textTransform: 'capitalize',
                      width: Platform.OS === 'ios' ? wp('54%') : wp('50%'),
                    },
                  ]}
                  numberOfLines={2}>
                  {prd.name}
                </AppText>

                <AppText
                  adjustSpacing={true}
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={styles.productName}
                  numberOfLines={1}>
                  {prd.unit}
                </AppText>

                <AppText
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={[styles.price, {marginTop: 4}]}>
                  ₹ {data?.price}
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
                    {data.type}
                  </AppText>
                  {/* <TouchableOpacity
                    onPress={() =>
                      navigation.navigate('EditSubscription', {
                        type: 1,
                        data: data,
                        activeDate: data.selectedDate,
                        sheduledId: null,
                        sheduleQty: null,
                      })
                    }>
                    <EditIcon
                      style={{marginLeft: 5, marginTop: 3}}
                      width={15}
                      height={15}
                    />
                  </TouchableOpacity> */}

                  <View
                    style={{
                      alignItems: 'flex-end',
                      position: 'absolute',
                      right: wp('2%'),
                      bottom: -wp('2%'),
                    }}>
                    {data.isActive ? (
                      <ActiveBadge />
                    ) : data.isCancelled ? (
                      <CanceledBadge />
                    ) : (
                      <ExpiredBadge />
                    )}
                  </View>
                </View>
              </View>
            </View>

            <View style={{marginTop: prd.name.length > 20 ? 25 : 13}}>
              <View style={styles.center}>
                <View style={styles.devider}></View>
              </View>
              <View
                style={{
                  marginRight: 10,
                  marginTop: 10,
                  marginHorizontal: HORIZONTALMARGIN,
                }}>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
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
                    {data.quantity}
                  </AppText>
                  {/* <TouchableOpacity
                  onPress={() =>
                    navigation.navigate('EditSubscription', {
                      type: 1,
                      data: data,
                      activeDate: data.selectedDate,
                      sheduledId: null,
                      sheduleQty: null,
                    })
                  }>
                  <EditIcon
                    style={{marginTop: 5, marginRight: 10, marginLeft: -5}}
                    width={15}
                    height={15}
                  />
                </TouchableOpacity> */}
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
                    {data.totalQuantityLeft}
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
                    {(resData.expireDate &&
                      moment(resData.expireDate).format('DD MMM YYYY')) ||
                      'No date'}
                  </AppText>
                </View>

                <View style={{flexDirection: 'row'}}>
                  <AppText
                    adjustSpacing={true}
                    fontType={SF_PRO_DISPLAY}
                    style={[styles.productDec, {textTransform: 'capitalize'}]}
                    numberOfLines={2}>
                    {'Delivery time'}
                  </AppText>
                  <AppText
                    adjustSpacing={true}
                    fontType={SF_PRO_DISPLAY}
                    style={[
                      styles.productDecRight,
                      {textTransform: 'lowercase'},
                    ]}
                    numberOfLines={2}>
                    {data.product.selectedTime}
                  </AppText>
                </View>
              </View>
            </View>
          </CardView>
        )}
      </>
    );
  };

  const Shedule = ({item, data, position}) => {
    console.log(
      'sheduleITEMM',
      item.dates,
      moment(item.dates).isAfter(moment().add(48, 'hours')),
    );
    return (
      <View
        style={{
          backgroundColor: 'white',
          marginTop: 5,
        }}>
        <View style={{marginHorizontal: 20}}>
          <View
            activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
            style={styles.sheduleContainer}>
            <View style={{flex: 1}}>
              <AppText fontType={SF_PRO_DISPLAY} style={styles.sheduleData1}>
                {moment(item.dates).format('DD MMM YYYY')} (
                {moment(item.dates).format('ddd')})
              </AppText>
              <AppText
                fontType={SF_PRO_DISPLAY_BOLD}
                style={styles.sheduleData}>
                {item.quantity} Quantity
                {/* - {item._id} */}
              </AppText>
            </View>
            {moment(item.dates)
              .startOf('day')
              .isAfter(moment().add(48, 'hours')) ? (
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('EditSubscription', {
                    type: 2,
                    data: data,
                    activeDate: item.dates,
                    sheduledId: item._id,
                    sheduleQty: item.quantity,
                  })
                }>
                <AppIcon
                  iconType={IconType.antDesign}
                  name="edit"
                  size={25}
                  color={PRIMARY_COLOR}
                />
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                onPress={() =>
                  alert(
                    'This order is already placed. Upcoming deliveries can only be edited 48 hours in advance',
                  )
                }>
                {/* <AppIcon
                  iconType={IconType.antDesign}
                  name="checkcircle"
                  size={25}
                  color={SECONDRY_COLOR}
                /> */}

                <AppIcon
                  iconType={IconType.antDesign}
                  name="edit"
                  size={25}
                  color={'lightgray'}
                />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    );
  };

  const ViewMore = ({navigation}) => {
    return (
      <TouchableOpacity
        onPress={() => setCount(parseInt(count + 5))}
        style={{alignItems: 'center'}}>
        <AppText
          fontType={SF_PRO_DISPLAY_MEDIUM}
          style={{
            letterSpacing: 0.7,
            textDecorationLine: 'underline',
            marginTop: 10,
            fontSize: 15,
            paddingBottom: 10,
          }}
          color={SECONDRY_COLOR}>
          View more
        </AppText>
      </TouchableOpacity>
    );
  };

  const Buttons = (isDisable) => {
    console.log('ssssss', isDisable.data);
    return (
      <View
        style={{
          flex: 1,
          flexDirection: 'row',
          marginHorizontal: HORIZONTALMARGIN,
          marginTop: 10,
          justifyContent: 'space-between',
        }}>
        {!isDisable.data && (
          <>
            <RedButton
              title={'Cancel subscription'}
              onPress={() => setIsCancelConfirmVisible(true)}
            />
            <GreenButton
              title={'Set Vacation'}
              onPress={() =>
                navigation.navigate('SetVacation', {
                  subId: subId,
                  shedules: shedules,
                })
              }
            />
          </>
        )}
      </View>
    );
  };

  const cancelMainSub = () => {
    if (subId != null) {
      console.log('subidcancel', subId);
      let param = {
        mySubscribeId: subId,
      };
      console.log('param', param);

      Service.cancelMainSub(param).then((response) => {
        console.log('responsecancelsub', response);
        if (response.success) {
          setIsCancelConfirmVisible(false);
          alert('Your subscription has been canceled successfully');
          navigation.goBack();
        } else {
          setIsCancelConfirmVisible(false);
          alert(response.message);
          console.log('errAPI', response);
        }
      });
    } else {
      alert('Subscription id is missing');
    }
  };

  const cartChange = () => {
    DeviceEventEmitter.emit(CART_CHANGE);
  };

  const getReachargeDate = (typeWio, expireDate) => {
    console.log(
      '====>>>',
      moment(expireDate).isBefore(moment().add(2, 'days')),
      'expiredDataaa',
      expireDate,
      'checkkk',
      moment().add(2, 'days'),
    );
    if (moment(expireDate).isBefore(moment().add(2, 'days'))) {
      return moment().add(48, 'hours');
    } else {
      console.log('typeWio', typeWio);
      var dayMover = 1;
      console.log('dayMover', dayMover);

      while (dayMover < 7) {
        var finalDate = moment(expireDate).add(dayMover, 'days');

        if (typeWio == 'weekends') {
          if (moment(finalDate).day() == 0 || moment(finalDate).day() == 6) {
            return finalDate;
          }
        }
        if (typeWio == 'weekdays') {
          console.log('finalDate', finalDate, dayMover);
          if (moment(finalDate).day() !== 0 && moment(finalDate).day() !== 6) {
            return finalDate;
          }
        }

        if (typeWio == 'daily') {
          return finalDate;
        }

        dayMover++;
      }
    }
  };

  const addToCart = () => {
    console.log('resData.expireDate', resData.expireDate);
    const selectedDate = resData.expireDate;
    const selectedTime = productDetails.selectedTime;
    const selectedDeliveries = productDetails.selectedDeliveries;
    const daysData = productDetails.daysData;
    const daysArray = productDetails.daysArray;

    const quantity = resData.quantity;
    const selectedDayFrequency = resData.type;

    console.log('frequencyyyy', resData);

    let productDetailsPrepare = {
      ...productDetails,
      // selectedDate: moment(selectedDate).add(1, 'days'),
      selectedDate: getReachargeDate(
        selectedDayFrequency,
        moment(selectedDate),
      ),
      selectedTime,
      selectedDeliveries,
      daysData,
      daysArray,
      type: selectedDayFrequency,
      quantity,
    };

    var isArray = Array.isArray(productDetails.unitSellQuantity);

    var cartItem = {
      subProduct: {
        ...productDetailsPrepare,
        totalAmount: !productDetails.isFraction
          ? (productDetails.priceDiscounted || productDetails.price) *
            quantity *
            selectedDeliveries
          : isArray
          ? priceFormat(
              productDetails.unitSellQuantity[quantity] *
                productDetails.priceDiscounted *
                selectedDeliveries,
            )
          : priceFormat(
              productDetails.unitSellQuantity *
                productDetails.priceDiscounted *
                selectedDeliveries,
            ),
        count: quantity,
      },
      selectedQtyIndex: quantity,
      purchasedQuantity: !productDetails.isFraction
        ? (isArray
            ? productDetails.unitSellQuantity[
                productDetails.selectedQtyIndex || 0
              ]
            : productDetails.unitSellQuantity) * quantity
        : quantity,
      count: quantity,
      frequency: 'daily',
      frequencyDays: [moment().format('dddd').toLocaleLowerCase()],
    };

    var cartValue = {
      orderType: 'subscribe',
      countTotal: quantity,
      amountTotal: !productDetails.isFraction
        ? (productDetails.priceDiscounted || productDetails.price) * quantity
        : (isArray
            ? priceFormat(
                productDetails.unitSellQuantity[selectedQty] *
                  productDetails.priceDiscounted,
              )
            : priceFormat(
                productDetails.unitSellQuantity *
                  productDetails.priceDiscounted,
              )) * quantity,
      amountTotalWeekly: 0,
      deliveries: 0,
      deliveryDates: [],
      deliveryCharges: 0,
      couponDiscount: 0,
      couponName: null,
    };

    Service.isProductSubscribeable(productDetailsPrepare._id).then(
      (response) => {
        console.log('APIRESSS', response);
        if (response.data) {
          getCart().then((dbCart) => {
            console.log('GETCART');
            if (dbCart != null) {
              var cart = JSON.parse(dbCart);
              console.log('DBCART', cart);
              if (cart.items && Object.keys(cart.items).length > 0) {
                if (cart.orderType == 'subscribe') {
                  cart.items[productDetails._id] = cartItem;

                  console.log('ENTERED3FFF', cart);

                  setCart(cart);
                  cartChange();
                  navigation.navigate('Cart');
                } else {
                  // alert('show alert banner');
                  setClearCartAlertVisible(true);
                }
              } else {
                var cart = {
                  ...cartValue,
                  items: {
                    [productDetails._id]: cartItem,
                  },
                };
                console.log('ENTERED1', cart);

                setCart(cart);
                cartChange();
                navigation.navigate('Cart');
                //  this.setState({cartItem: cart, isCheckingAvailable: false}, () => {
                //    this.cartChange();
                //  });
              }
            } else {
              var cart = {
                ...cartValue,
                items: {
                  [productDetails._id]: cartItem,
                },
              };
              console.log('ENTERED2', cart);
              setCart(cart);
              cartChange();
              navigation.navigate('Cart');
            }
          });
        } else {
          alert(response.message);
        }
      },
    );

    console.log('SUBPRODUCTCARTT', cartItem);
  };

  const rechargeSub = () => {
    addToCart();
  };

  const RechargeButton = () => {
    return (
      <>
        <View style={styles.refereContainer}></View>
        <View style={{marginTop: '5%'}}>
          <AppButton
            style={styles.btnSubscribe}
            textStyle={styles.btnAdd}
            text={'Recharge'}
            removeDisableStyle={true}
            onPress={() => rechargeSub()}
          />
        </View>
      </>
    );
  };

  return (
    <MasterView>
      <Header
        title={'Manage Subscription '}
        headerTitle={styles.headerTitle}
        leftAction={LeftActionType.back}
        navigation={navigation}
      />

      {isLoading ? (
        <View style={styles.progrssBar}>
          <Progressbar color={PRIMARY_COLOR} size="small" />
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={{
            flex: 1,
            backgroundColor: '#f4f4f4',
          }}>
          <>
            <View style={{flex: 1}}>
              <View style={{alignItems: 'center'}}>
                <ProductCard
                  data={resData}
                  productDetails={productDetails}
                  navigation={navigation}
                />
              </View>
              <AppText
                fontType={SF_PRO_DISPLAY_MEDIUM}
                style={{
                  fontSize: 16,
                  marginVertical: 20,
                  marginBottom: 10,
                  marginHorizontal: HORIZONTALMARGIN,
                }}>
                Order schedule
              </AppText>

              {sortedShedules.length > 0 && (
                <>
                  {/* {shedules.slice(0, 5)?.map((item, i) => ( */}
                  {sortedShedules.map((item, i) => (
                    <Shedule item={item} data={resData} position={i} />
                  ))}
                </>
              )}

              {shedules.length <= count ? (
                <View style={{marginTop: 20}}></View>
              ) : (
                <ViewMore navigation={navigation} />
              )}

              <Buttons data={isExpired} />

              <View style={{marginBottom: 80}} />
            </View>
          </>
        </ScrollView>
      )}

      <RechargeButton />
      <ConfirmationModal
        title={'Are you sure you want to cancel the subscription ?'}
        subTitle={
          'Unused balance of ' +
          resData?.leftordercount +
          ' deliveries would be refunded back to your DM wallet'
        }
        isVisible={isCancelConfirmVisible}
        onCancel={() => setIsCancelConfirmVisible(false)}
        onConfirm={() => cancelMainSub()}
      />

      <CustomAlert
        isShow={clearCartAlertVisible}
        title="Replace cart items?"
        description={`Your cart already contains products. Do you want to discard the selection & add new category?`}
        cancelButton="No"
        okButton="Yes"
        okButtonClick={() => clearAndAddProduct()}
        cancelButtonClick={() => setClearCartAlertVisible(false)}
      />
    </MasterView>
  );
};

export default ManageSubscription;
