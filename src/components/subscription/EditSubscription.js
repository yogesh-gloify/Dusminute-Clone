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
  ConfirmationModal,
  DateModal,
  Day,
  DaysModal,
  DeliveriesModal,
  TimeModal,
} from './subComponents/Modals';
import {GreenButton, RedButton} from './subComponents/Buttons';

const EditSubscription = ({navigation, route}) => {
  const {type, activeDate, sheduledId, sheduleQty, subId} = route.params;
  var prdDetails;
  const [data, setData] = useState(route.params.data);
  console.log('routeee', route.params);

  const daysDataInitials = {
    mon: true,
    tue: true,
    wed: true,
    thu: true,
    fri: true,
    sat: true,
    sun: true,
  };

  const [productDetails, setProductDetails] = useState([null]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [timePickerVisible, setTimePickerVisible] = useState(false);
  const [isDateTimeCollapsed, setIsDateTimeCollapsed] = useState(true);

  const [isDaysPickerVisible, setIsDaysPickerVisible] = useState(false);
  const [daysData, setDaysData] = useState(daysDataInitials);
  const [selectedDayFrequency, setSelectedDayFrequency] = useState(1);
  const [timeSlotsData, setTimeSlotsData] = useState([]);

  const [userData, setUserData] = useState();
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  const [isCancelConfirmVisible, setIsCancelConfirmVisible] = useState(false);
  const [isSubCancelConfirmVisible, setIsSubCancelConfirmVisible] =
    useState(false);

  React.useEffect(() => {
    initPage();
  }, []);

  React.useEffect(() => {
    getInitialData();
  }, [data]);

  async function initPage() {
    if (route.params.data == null) {
      await getSubscriptionDetaiuls();
    }
    await getInitialData();
  }

  const getSubscriptionDetaiuls = async () => {
    if (route.params.data == null) {
      let param = {
        subscribeId: subId,
      };

      Service.getSubscribeProductById(param).then((response) => {
        if (response.success) {
          console.log('PRODUCTSSSDETAILSS##', param, response);
          let res = response.data;
          let fututreDates = res.futureDates;
          setData(res);
        } else {
          console.log('err', response);
        }
      });
    }
  };

  const getInitialData = async () => {
    const selectedDaysArray = {
      mon: data.daysArray.includes(1),
      tue: data.daysArray.includes(2),
      wed: data.daysArray.includes(3),
      thu: data.daysArray.includes(4),
      fri: data.daysArray.includes(5),
      sat: data.daysArray.includes(6),
      sun: data.daysArray.includes(0),
    };

    prdDetails = data.product;
    console.log('prdDetailssss', prdDetails);
    var prdQuantity = sheduleQty || data.quantity;
    var prdDaysData = selectedDaysArray;
    var prdSelectedTime = data.selectedTime;
    var prdSelectedDate = activeDate;

    setProductDetails(prdDetails);
    setDaysData(prdDaysData);
    setSelectedTime(prdSelectedTime);
    setSelectedDate(prdSelectedDate || moment().add(24, 'hours'));
    setQuantity(prdQuantity || 1);

    await getUserData();
    await setIsLoading(false);
  };

  const checkQuantity = (array, id) => {
    if (type == 2) {
      let quantity = 0;

      const size = array.length;

      const indexs = array.findIndex((obj) => {
        return obj._id == id;
      });

      if (indexs > -1) {
        if (indexs == size - 1) {
          const q = array[size - 1];

          return q.quantity;
        } else {
          for (let index = indexs; index < array.length; index++) {
            const element = array[index].quantity;

            quantity += element;

            //     console.log("count quanity", element);
          }

          return quantity;
        }
      } else {
        return 0;
      }
    } else {
      return data.totalQuantityLeft;
    }
  };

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
    let param = {
      communityId: storeId,
    };
    Service.getTimeSlotsForSubProducts(param).then((response) => {
      if (response.success) {
        setTimeSlotsData(response.data);
        prdSelectedTime
          ? setSelectedTime(prdSelectedTime)
          : setSelectedTime(response.data.morningtime[1].displaytime);
      } else {
        console.log('errAPI', response);
      }
    });
  };

  const getDeliveries = async (storeId) => {
    let param = {
      communityId: storeId,
    };
    Service.getDeliveriesForSubProducts(param).then((response) => {
      if (response.success) {
        setDeliveriesData(response.data.dayslist);
      } else {
        console.log('errAPI', response);
      }
    });
  };

  const onTimeChange = (time) => {
    setSelectedTime(time);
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
              style={[styles.productDec, {textTransform: 'capitalize'}]}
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
              disable={
                quantity >= checkQuantity(data.futureDates, sheduledId) && true
              }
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
              {type == 1 ? 'Delivery time' : 'Delivery date and time'}
            </AppText>
            {isDateTimeCollapsed && (
              <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.selectDate}>
                {/* {moment().add(24, 'hours').format('Do MMM')} */}
                {type == 2 && moment(selectedDate).format('Do MMMM') + ','}
                {selectedTime}
              </AppText>
            )}
          </View>

          {/* {isDateTimeCollapsed ? (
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
          )} */}
        </TouchableOpacity>

        <Collapsible collapsed={isDateTimeCollapsed}>
          <View style={[styles.dateTimeContainer]}>
            {type == 2 && (
              <View style={[styles.dateTimeView, {backgroundColor: '#D3D3D3'}]}>
                <AppText
                  fontType={SF_PRO_DISPLAY_SEMIBOLD}
                  style={[
                    styles.selectDateTimeText,
                    {color: selectedDate ? 'black' : '#828282'},
                  ]}>
                  {selectedDate
                    ? moment(selectedDate, 'YYYY MM DD').format('DD MMM YYYY')
                    : '+ Select Date'}
                </AppText>
              </View>
            )}

            <TouchableOpacity
              disabled={type == 2 ? true : false}
              style={[
                styles.dateTimeView,
                {
                  backgroundColor: type == 2 ? '#D3D3D3' : 'white',
                  width: type == 2 ? '45%' : '100%',
                },
              ]}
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
  const handleDayChange = (val, fieldName) => {
    setDaysData({...daysData, [fieldName]: val});
  };

  const Buttons = () => {
    return (
      <View
        style={{
          flex: 1,
          flexDirection: 'row',
          marginHorizontal: HORIZONTALMARGIN,
          marginTop: 10,
          justifyContent: 'space-between',
          marginTop: 20,
          alignSelf: 'center',
        }}>
        {type == 2 && (
          <RedButton
            title={type == 1 ? 'Cancel subscription' : 'Cancel delivery'}
            onPress={() => onCancel()}
          />
        )}

        <GreenButton
          title={'Done'}
          onPress={() => onDone()}
          containerStyles={{
            width: type == 1 ? wp('90%') : wp('42%'),
            marginLeft: type == 1 ? wp('0%') : wp('5%'),
          }}
        />
      </View>
    );
  };

  const onDone = () => {
    type == 1 ? editMainSub() : editSheduledOrder();
  };

  const onCancel = () => {
    type == 1
      ? setIsCancelConfirmVisible(true)
      : setIsSubCancelConfirmVisible(true);
  };

  const editMainSub = () => {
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

    let param = {
      mySubscribeId: data._id,
      daysArray: daysArray,
      selectedTime: selectedTime,
      quantity: quantity,
    };
    console.log('param', param);

    Service.editMainSubscription(param).then((response) => {
      console.log('responseWWW', response);
      if (response.success) {
        alert('Updated');
        navigation.goBack();
      } else {
        console.log('errAPI', response);
      }
    });
  };

  const editSheduledOrder = () => {
    console.log(sheduledId);
    if (sheduledId != null) {
      let param = {
        MySubscribeId: data._id,
        futureScheduleId: sheduledId,
        quantity: quantity,
      };
      console.log('param', param);

      Service.editSheduledOrder(param).then((response) => {
        console.log('responseWWWW', response);
        if (response.success) {
          alert(response?.message);
          navigation.goBack();
        } else {
          alert(response.message);
          navigation.goBack();
          console.log('errAPI', response);
        }
      });
    } else {
      alert('Sheduled id missing');
    }
  };

  const cancelMainSub = () => {
    if (data._id != null) {
      let param = {
        mySubscribeId: data._id,
      };
      console.log('param', param);

      Service.cancelMainSub(param).then((response) => {
        if (response.success) {
          alert('Canceled');
          navigation.navigate('My Subscriptions');
        } else {
          console.log('errAPI', response);
          alert('Seomething went wrong!');
        }
      });
    } else {
      alert('Subscription id is missing');
    }
  };

  const cancelSheduledOrder = () => {
    if (sheduledId != null && data._id != null) {
      let param = {
        mySubscribeId: data._id,
        requestId: sheduledId,
      };
      console.log('param', param);

      Service.cancelSheduledOrder(param).then((response) => {
        console.log('response', response);
        if (response.success) {
          alert('Canceled');
          navigation.goBack();
        } else {
          console.log('errAPI', response);
        }
      });
    } else {
      alert('Something went wrong');
    }
  };

  return (
    <MasterView>
      <Header
        title={type == 1 ? 'Edit Subscription ' : 'Edit Order '}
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
                {type == 1 && <Days />}

                <DateAndTime />
                <Buttons />
              </ScrollView>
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
      {/* DAYS PICKER MODEL */}
      <DaysModal
        isDaysPickerVisible={isDaysPickerVisible}
        daysData={daysData}
        selectedDayFrequency={selectedDayFrequency}
        changeToDaily={changeToDaily}
        changeToWeekDays={changeToWeekDays}
        changeToWeekEnd={changeToWeekEnd}
        handleDayChange={handleDayChange}
        onDaysDone={() => setIsDaysPickerVisible(false)}
      />
      <ConfirmationModal
        title={'Are you sure you want to cancel the subscription ?'}
        subTitle={'Unused balance would be refunded back to your DM Wallet'}
        isVisible={isCancelConfirmVisible}
        onCancel={() => setIsCancelConfirmVisible(false)}
        onConfirm={() => cancelMainSub()}
      />
      <ConfirmationModal
        title={'Are you sure you want to cancel this delivery ?'}
        subTitle={'Remaining order calendar would be auto-adjusted'}
        isVisible={isSubCancelConfirmVisible}
        onCancel={() => setIsSubCancelConfirmVisible(false)}
        onConfirm={() => cancelSheduledOrder()}
      />
    </MasterView>
  );
};

export default EditSubscription;
