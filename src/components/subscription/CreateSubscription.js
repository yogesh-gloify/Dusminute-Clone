import React, {Component, createRef, useState} from 'react';
import {
  View,
  TouchableOpacity,
  FlatList,
  Image,
  ScrollView,
  DeviceEventEmitter,
  Dimensions,
  AppState,
  Modal,
} from 'react-native';
import Collapsible from 'react-native-collapsible';
import CalendarPicker from 'react-native-calendar-picker';
import moment from 'moment';

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import TopUp from './../../images/icons/topUp.svg';
import Calendar from './../../images/icons/calendar1.svg';
import OnlineSubscription from './../../images/onlineSubscription.svg';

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
  CustomInfoPopup,
} from '../shared';
import styles from './style';
import CheckBox from 'react-native-check-box';
import {
  HORIZONTALMARGIN,
  SF_PRO_DISPLAY,
  TOUCHABLE_ACTIVE_OPACITY,
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY_MEDIUM,
  SF_PRO_DISPLAY_SEMIBOLD,
  PRIMARY_COLOR,
  SECONDRY_COLOR,
  YELLOW_COLOR,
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

import CardSnakbar from '../shared/components/cardSnakbar';
const {width} = Dimensions.get('window');

import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
const Tab = createMaterialTopTabNavigator();
import ListSubProducts from './ListSubProducts';
import MySubscriptions from './MySubscriptions';
import {
  DateModal,
  Day,
  DaysModal,
  DeliveriesModal,
  TimeModal,
} from './subComponents/Modals';

const CreateSubscription = ({navigation, route}) => {
  const {productDetails} = route.params;
  console.log('productDetailsSS##', productDetails);

  var prdQuantity = productDetails.count;
  var prdDaysData = productDetails.daysData;
  var prdSelectedTime = productDetails.selectedTime;
  var prdSelectedDate = productDetails.selectedDate;
  var prdSelectedDeliveries = productDetails.selectedDeliveries;

  const daysDataInitials = {
    mon: true,
    tue: true,
    wed: true,
    thu: true,
    fri: true,
    sat: true,
    sun: true,
  };

  const [selectedDate, setSelectedDate] = useState(
    prdSelectedDate || moment().add(48, 'hours'),
  );
  const [selectedTime, setSelectedTime] = useState(prdSelectedTime);
  const [datePickerVisible, setDatePickerVisible] = useState(false);
  const [timePickerVisible, setTimePickerVisible] = useState(false);
  const [isDateTimeCollapsed, setIsDateTimeCollapsed] = useState(true);
  const [selectedDeliveries, setSelectedDeliveries] = useState(
    prdSelectedDeliveries || '30',
  );
  const [isReachargeModelVisible, setIsReachargeModelVisible] = useState(false);
  const [isDaysPickerVisible, setIsDaysPickerVisible] = useState(false);
  const [daysData, setDaysData] = useState(prdDaysData || daysDataInitials);
  const [selectedDayFrequency, setSelectedDayFrequency] = useState(1);
  const [timeSlotsData, setTimeSlotsData] = useState([]);
  const [deliveriesData, setDeliveriesData] = useState([]);
  const [userData, setUserData] = useState();
  const [quantity, setQuantity] = useState(prdQuantity || 1);
  const [isLoading, setIsLoading] = useState(true);
  const [cartItems, setCartItems] = useState([]);

  const [isAllowToSubscribe, setIsAllowToSubscribe] = useState(false);

  const [clearCartAlertVisible, setClearCartAlertVisible] = useState(false);

  React.useEffect(() => {
    initPage();
    let eventTrigger = DeviceEventEmitter.addListener(
      CART_CHANGE,
      getCartItem(),
    );
    return () => {
      if (eventTrigger) {
        eventTrigger.remove;
      }
    };
  }, []);

  const cartChange = () => {
    DeviceEventEmitter.emit(CART_CHANGE);
  };

  const getCartItem = () => {
    getCart().then((dbCart) => {
      if (dbCart != null) {
        var cartItem = JSON.parse(dbCart);
        setCartItems(cartItem);
      } else {
        setCartItems([]);
      }
    });
  };

  let daysArray = [
    daysData.sun && 0,
    daysData.mon && 1,
    daysData.tue && 2,
    daysData.wed && 3,
    daysData.thu && 4,
    daysData.fri && 5,
    daysData.sat && 6,
  ];

  daysArray = daysArray.filter((element) => typeof element === 'number');

  const validateDays = () => {
    if (
      daysData.sun == false &&
      daysData.mon == false &&
      daysData.tue == false &&
      daysData.wed == false &&
      daysData.thu == false &&
      daysData.fri == false &&
      daysData.sat == false
    ) {
      alert('Please select repeat frequency');
    } else {
      setIsDaysPickerVisible(false);
    }
  };

  let onlydays = [];

  const addToCart = () => {
    let productDetailsPrepare = {
      ...productDetails,
      selectedDate,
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
    // console.log('SUBPRODUCTCARTT', cartItem);
  };

  const clearAndAdd = () => {
    clearCart();
    addToCart();
    setClearCartAlertVisible(false);
  };

  async function initPage() {
    await getUserData();
    await setIsLoading(false);
  }

  const getUserData = async () => {
    await getUser().then(async (dbUser) => {
      if (dbUser != null) {
        var user = JSON.parse(dbUser);
        setUserData(user);
        await getTimeSlots(user.communityId._id);
        await getDeliveries(user.communityId._id);
      }
    });
  };

  const getTimeSlots = async (storeId) => {
    setIsAllowToSubscribe(false);
    let param = {
      communityId: storeId,
    };
    Service.getTimeSlotsForSubProducts(param).then((response) => {
      if (response.success) {
        setTimeSlotsData(response.data);
        prdSelectedTime
          ? setSelectedTime(prdSelectedTime)
          : setSelectedTime(response.data.morningtime[0].displaytime);
        setIsAllowToSubscribe(true);
      } else {
        console.log('errAPI', response);
      }
    });
  };

  const getDeliveries = async (storeId) => {
    setIsAllowToSubscribe(false);
    let param = {
      communityId: storeId,
    };
    Service.getDeliveriesForSubProducts(param).then((response) => {
      if (response.success) {
        setDeliveriesData(response.data.dayslist);
        setIsAllowToSubscribe(true);
      } else {
        console.log('errAPI', response);
      }
    });
  };

  const onDateChange = (date) => {
    setSelectedDate(date);
  };

  const onTimeChange = (time) => {
    setSelectedTime(time);
  };
  const onDeliveriesChange = (deliveries) => {
    setSelectedDeliveries(deliveries);
  };

  const SubItem = () => {
    var isArray = Array.isArray(productDetails.unitSellQuantity);
    return (
      <View
        style={[
          styles.refereContainer,
          {paddingBottom: 10, paddingHorizontal: HORIZONTALMARGIN},
        ]}>
        <View style={styles.prdContainer}>
          <Image
            style={styles.productImg}
            source={{
              uri: productDetails.image,
            }}
          />

          <View style={{marginLeft: 10, marginTop: 10}}>
            <AppText
              adjustSpacing={true}
              fontType={SF_PRO_DISPLAY_MEDIUM}
              style={styles.productName}
              numberOfLines={2}>
              {productDetails.brand}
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
              {productDetails.name}
            </AppText>
            <View style={{flexDirection: 'row'}}>
              <AppText
                adjustSpacing={true}
                fontType={SF_PRO_DISPLAY_MEDIUM}
                style={styles.productName}
                numberOfLines={2}>
                {productDetails.unit}
              </AppText>
            </View>

            <View style={styles.priceContainer}>
              <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.price}>
                ₹{' '}
                {!productDetails.isFraction
                  ? priceFormat(productDetails.priceDiscounted)
                  : isArray
                  ? priceFormat(
                      productDetails.unitSellQuantity[selectedQty] *
                        productDetails.priceDiscounted,
                    )
                  : priceFormat(
                      productDetails.unitSellQuantity *
                        productDetails.priceDiscounted,
                    )}
              </AppText>
              {productDetails.priceDiscount > 0 ? (
                <AppText
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={styles.offerPrice}>
                  {`₹ ${
                    !productDetails.isFraction
                      ? productDetails.price
                      : isArray
                      ? priceFormat(
                          productDetails.unitSellQuantity[selectedQty] *
                            productDetails.price,
                        )
                      : priceFormat(
                          productDetails.unitSellQuantity *
                            productDetails.price,
                        )
                  }`}
                </AppText>
              ) : null}
            </View>
          </View>
        </View>

        <View style={styles.priceContainer}>
          <View style={{marginTop: -20}}>
            <AppText
              color="gray"
              fontType={SF_PRO_DISPLAY_MEDIUM}
              style={{marginLeft: '80%', marginTop: -45, fontSize: 14}}>
              Qty/day
            </AppText>
          </View>
          <View style={styles.addButtonContainer}>
            <AppButton
              disable={quantity <= 1 && true}
              onPress={() => setQuantity(quantity - 1)}
              style={[styles.leftButton]}
              textStyle={styles.btnAddSub}
              text="-"
            />
            <AppText
              fontType={SF_PRO_DISPLAY_BOLD}
              style={[styles.btnText, styles.qty]}>
              {quantity}
            </AppText>
            <AppButton
              onPress={() => setQuantity(quantity + 1)}
              style={[styles.rightButton]}
              textStyle={styles.btnAddSub}
              text="+"
            />
          </View>
        </View>
      </View>
    );
  };
  const DateAndTime = () => {
    return (
      <View style={[styles.refereContainer]}>
        <TouchableOpacity
          activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
          style={styles.dateContainer}
          onPress={() => setIsDateTimeCollapsed(!isDateTimeCollapsed)}>
          <AppIcon
            iconType={IconType.materialIcons}
            name="event"
            size={20}
            color={PRIMARY_COLOR}
          />
          <View style={{flex: 1}}>
            <AppText fontType={SF_PRO_DISPLAY} style={styles.selectDate}>
              Select date and time
            </AppText>
            {isDateTimeCollapsed && (
              <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.selectDate}>
                {/* {moment().add(24, 'hours').format('Do MMM')} */}
                {moment(selectedDate).format('Do MMMM')}, {selectedTime}
              </AppText>
            )}
          </View>

          {isDateTimeCollapsed ? (
            <AppIcon
              iconType={IconType.materialIcons}
              name="keyboard-arrow-right"
              size={25}
              color={PRIMARY_COLOR}
            />
          ) : (
            <AppIcon
              iconType={IconType.materialIcons}
              name="keyboard-arrow-down"
              size={25}
              color={PRIMARY_COLOR}
            />
          )}
        </TouchableOpacity>

        <Collapsible collapsed={isDateTimeCollapsed}>
          <View style={[styles.dateTimeContainer]}>
            <TouchableOpacity
              style={styles.dateTimeView}
              onPress={() => {
                setDatePickerVisible(true);
              }}>
              <AppText
                fontType={SF_PRO_DISPLAY_SEMIBOLD}
                style={[
                  styles.selectDateTimeText,
                  {color: selectedDate ? '#DB6032' : '#828282'},
                ]}>
                {selectedDate
                  ? moment(selectedDate, 'YYYY MM DD').format('DD MMM YYYY')
                  : '+ Select Date'}
              </AppText>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.dateTimeView}
              onPress={() => {
                setTimePickerVisible(true);
              }}>
              <AppText
                fontType={SF_PRO_DISPLAY_SEMIBOLD}
                style={[
                  styles.selectDateTimeText,
                  {color: selectedTime ? '#DB6032' : '#828282'},
                ]}>
                {selectedTime || '+ Select Time'}
              </AppText>
            </TouchableOpacity>
          </View>
        </Collapsible>
      </View>
    );
  };

  const ReachargeTopUp = () => {
    return (
      <View style={[styles.refereContainer]}>
        <TouchableOpacity
          activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
          style={styles.dateContainer}
          onPress={() => setIsReachargeModelVisible(true)}>
          <TopUp color={PRIMARY_COLOR} height={20} width={20} />
          <View style={{flex: 1}}>
            <AppText fontType={SF_PRO_DISPLAY} style={styles.selectDate}>
              Recharge / Top up
            </AppText>

            <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.selectDate}>
              {selectedDeliveries} Deliveries
            </AppText>
          </View>

          <AppIcon
            iconType={IconType.materialIcons}
            name="keyboard-arrow-right"
            size={25}
            color={PRIMARY_COLOR}
          />
        </TouchableOpacity>
      </View>
    );
  };

  const Days = () => {
    return (
      <View style={[styles.refereContainer]}>
        <TouchableOpacity
          activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
          style={styles.dateContainer}
          onPress={() => setIsDaysPickerVisible(true)}>
          <Calendar color={PRIMARY_COLOR} height={20} width={20} />
          <View style={{flex: 1}}>
            <AppText fontType={SF_PRO_DISPLAY} style={styles.selectDate}>
              Repeat Frequency (
              {selectedDayFrequency == 1
                ? 'Daily'
                : selectedDayFrequency == 2
                ? 'Week days'
                : selectedDayFrequency == 3
                ? 'Week end'
                : 'Custom'}
              )
            </AppText>
            <View style={{flexDirection: 'row', marginTop: 8}}>
              <Day active={daysData.sun} dayName="S" />
              <Day active={daysData.mon} dayName="M" />
              <Day active={daysData.tue} dayName="T" />
              <Day active={daysData.wed} dayName="W" />
              <Day active={daysData.thu} dayName="T" />
              <Day active={daysData.fri} dayName="F" />
              <Day active={daysData.sat} dayName="S" />
            </View>
          </View>

          <AppIcon
            iconType={IconType.materialIcons}
            name="keyboard-arrow-right"
            size={25}
            color={PRIMARY_COLOR}
          />
        </TouchableOpacity>
      </View>
    );
  };

  React.useEffect(() => {
    if (
      daysData.mon &&
      daysData.tue &&
      daysData.wed &&
      daysData.thu &&
      daysData.fri &&
      !daysData.sat &&
      !daysData.sun
    ) {
      setSelectedDayFrequency(2);
    } else if (
      !daysData.mon &&
      !daysData.tue &&
      !daysData.wed &&
      !daysData.thu &&
      !daysData.fri &&
      daysData.sat &&
      daysData.sun
    ) {
      setSelectedDayFrequency(3);
    } else if (
      daysData.mon &&
      daysData.tue &&
      daysData.wed &&
      daysData.thu &&
      daysData.fri &&
      daysData.sat &&
      daysData.sun
    ) {
      setSelectedDayFrequency(1);
    } else {
      setSelectedDayFrequency(4);
    }
  }, [daysData]);

  const changeToDaily = () => {
    setDaysData({
      ...daysData,
      mon: true,
      tue: true,
      wed: true,
      thu: true,
      fri: true,
      sat: true,
      sun: true,
    });
    setSelectedDayFrequency(1);
  };
  const changeToWeekDays = () => {
    setDaysData({
      ...daysData,
      mon: true,
      tue: true,
      wed: true,
      thu: true,
      fri: true,
      sat: false,
      sun: false,
    });
    setSelectedDayFrequency(2);
  };
  const changeToWeekEnd = () => {
    setDaysData({
      ...daysData,
      mon: false,
      tue: false,
      wed: false,
      thu: false,
      fri: false,
      sat: true,
      sun: true,
    });
    setSelectedDayFrequency(3);
  };

  const Notes = () => {
    return (
      <>
        <View
          style={{
            alignContent: 'center',
            alignItems: 'center',
            marginTop: '5%',
            marginHorizontal: HORIZONTALMARGIN,
          }}>
          <OnlineSubscription width="180" height="180" />
        </View>
        <View style={{marginHorizontal: HORIZONTALMARGIN, marginBottom: '10%'}}>
          <AppText
            fontType={SF_PRO_DISPLAY_SEMIBOLD}
            style={{letterSpacing: 0.7, fontSize: 15}}
            color="black">
            Get your most used products delivered fuss-free with subscription
          </AppText>

          <AppText
            fontType={SF_PRO_DISPLAY}
            style={{
              marginTop: 10,
              letterSpacing: 0.7,
              fontSize: 16,
            }}
            color="gray">
            • Auto-adjustment as per market prices
          </AppText>
          <AppText
            fontType={SF_PRO_DISPLAY}
            style={{
              marginTop: 10,
              letterSpacing: 0.7,
              fontSize: 16,
            }}
            color="gray">
            • Easy cancellations or rescheduling
          </AppText>

          <AppText
            fontType={SF_PRO_DISPLAY}
            style={{
              marginTop: 10,
              letterSpacing: 0.7,
              fontSize: 16,
            }}
            color="gray">
            • Flexible vacation settings
          </AppText>
        </View>
      </>
    );
  };

  const SubscribeButton = () => {
    return (
      <>
        <View style={[styles.refereContainer]}></View>
        <View
          style={{marginTop: '5%', opacity: !isAllowToSubscribe ? 0.65 : 1}}>
          <AppButton
            disable={!isAllowToSubscribe}
            style={[styles.btnSubscribe]}
            textStyle={styles.btnAdd}
            text={prdQuantity ? 'Update now' : 'Subscribe Now'}
            removeDisableStyle={true}
            onPress={() => addToCart()}
          />
        </View>
      </>
    );
  };

  const handleDayChange = (val, fieldName) => {
    setDaysData({...daysData, [fieldName]: val});
  };

  return (
    <MasterView>
      <Header
        title={'Create Subscription '}
        headerTitle={styles.headerTitle}
        leftAction={LeftActionType.back}
        navigation={navigation}
      />
      {isLoading ? (
        <View style={styles.progrssBar}>
          <Progressbar color={PRIMARY_COLOR} size="small" />
        </View>
      ) : (
        <>
          {productDetails ? (
            <>
              <ScrollView>
                <SubItem />
                <Days />
                <DateAndTime />
                <ReachargeTopUp />
                <Notes />
              </ScrollView>
              <View>
                <SubscribeButton />
              </View>
            </>
          ) : (
            <View>
              <AppText style={{textAlign: 'center'}} fontType={SF_PRO_DISPLAY}>
                Sorry, Products details are not availabale
              </AppText>
            </View>
          )}
        </>
      )}
      {/* TIME MODEL */}
      <TimeModal
        timeSlotsData={timeSlotsData}
        timePickerVisible={timePickerVisible}
        selectedTime={selectedTime}
        onTimeChange={onTimeChange}
        onTimeDone={() => setTimePickerVisible(false)}
      />
      {/* DELIVERIES MODEL */}
      <DeliveriesModal
        isReachargeModelVisible={isReachargeModelVisible}
        deliveriesData={deliveriesData}
        selectedDeliveries={selectedDeliveries}
        onDeliveriesDone={() => setIsReachargeModelVisible(false)}
        onDeliveriesChange={onDeliveriesChange}
      />
      {/* DAYS PICKER MODEL */}
      <DaysModal
        isDaysPickerVisible={isDaysPickerVisible}
        daysData={daysData}
        selectedDayFrequency={selectedDayFrequency}
        changeToDaily={changeToDaily}
        changeToWeekDays={changeToWeekDays}
        changeToWeekEnd={changeToWeekEnd}
        handleDayChange={handleDayChange}
        onDaysDone={() => validateDays()}
      />

      <DateModal
        datePickerVisible={datePickerVisible}
        selectedDate={selectedDate}
        onDateDone={() => setDatePickerVisible(false)}
        onDateChange={onDateChange}
        minDate={moment().add(2, 'days')}
      />
      <CustomAlert
        isShow={clearCartAlertVisible}
        title="Replace cart items?"
        description={`Your cart already contains products. Do you want to discard the selection & add new category?`}
        cancelButton="No"
        okButton="Yes"
        okButtonClick={() => clearAndAdd()}
        cancelButtonClick={() => setClearCartAlertVisible(false)}
      />
    </MasterView>
  );
};

export default CreateSubscription;
