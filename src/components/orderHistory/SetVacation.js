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
  Modal,
} from 'react-native';
import Collapsible from 'react-native-collapsible';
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
import TimeIcon from '../../images/icons/timeSub.svg';
import DollerIcon from '../../images/icons/doller.svg';
import CarDriveSubIcon from '../../images/icons/carDriveSub.svg';
const dafaultImageUri = Image.resolveAssetSource(defaultImage).uri;
import moment from 'moment';
import CardSnakbar from '../shared/components/cardSnakbar';
import {NavigationContainer} from '@react-navigation/native';
const {width} = Dimensions.get('window');
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  ConfirmationModal,
  DateModal,
  DateModal1,
} from '../subscription/subComponents/Modals';

const SetVacation = ({navigation, route}) => {
  console.log(route.params);
  var futureDates;

  const [isLoading, setIsLoading] = useState(false);
  const [selectedStartDate, setSelectedStartDate] = useState();

  const [minStartDate, setMinStartDate] = useState();
  const [isStartDateCollapsed, setIsStartDateCollapsed] = useState(true);
  const [datePickerVisible1, setDatePickerVisible1] = useState(false);
  const [selectedEndDate, setSelectedEndDate] = useState(
    moment(selectedStartDate),
  );
  const [isEndDateCollapsed, setIsEndDateCollapsed] = useState(true);
  const [datePickerVisible2, setDatePickerVisible2] = useState(false);
  const [isConfirmModalVisible, setIsConfirmModalVisible] = useState(false);

  useEffect(() => {
    if (route.params.hasOwnProperty('subId')) {
      console.log('subIdFound', route.params.subId);
      futureDates = route.params.shedules;
      let isDateBeforeToday;
      if (moment(futureDates[0].dates).isBefore(moment().add(2, 'days'))) {
        setSelectedStartDate(moment().add(3, 'days'));
        setMinStartDate(moment().add(3, 'days'));
        setSelectedEndDate(moment().add(3, 'days'));
        isDateBeforeToday = true;
      } else {
        setMinStartDate(moment(futureDates[0].dates));
        setSelectedEndDate(moment(futureDates[0].dates));
        setSelectedStartDate(moment(moment(futureDates[0].dates)));
        isDateBeforeToday = false;
      }
      console.log('isDateBeforeToday', isDateBeforeToday);
    } else {
      console.log('noSubId');
      setMinStartDate(moment().add(3, 'days'));
      setSelectedEndDate(moment().add(3, 'days'));
      setSelectedStartDate(moment().add(3, 'days'));
    }
  }, []);

  const StartDate = () => {
    return (
      <View style={[styles.refereContainer]}>
        <TouchableOpacity
          activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
          style={styles.dateContainer}
          onPress={() => setIsStartDateCollapsed(!isStartDateCollapsed)}>
          <AppIcon
            iconType={IconType.materialIcons}
            name="event"
            size={20}
            color={PRIMARY_COLOR}
          />
          <View style={{flex: 1}}>
            <AppText fontType={SF_PRO_DISPLAY} style={styles.selectDate}>
              Select start date
            </AppText>
            {isStartDateCollapsed && (
              <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.selectDate}>
                {moment(selectedStartDate).format('Do MMMM')}
              </AppText>
            )}
          </View>

          {isStartDateCollapsed ? (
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

        <Collapsible collapsed={isStartDateCollapsed}>
          <View style={[styles.dateTimeContainer]}>
            <TouchableOpacity
              style={[styles.dateTimeView, {width: '100%'}]}
              onPress={() => {
                setDatePickerVisible1(true);
              }}>
              <AppText
                fontType={SF_PRO_DISPLAY_SEMIBOLD}
                style={[
                  styles.selectDateTimeText,
                  {color: selectedStartDate ? '#DB6032' : '#828282'},
                ]}>
                {selectedStartDate
                  ? moment(selectedStartDate, 'YYYY MM DD').format(
                      'DD MMM YYYY',
                    )
                  : '+ Select Date'}
              </AppText>
            </TouchableOpacity>
          </View>
        </Collapsible>
      </View>
    );
  };

  const EndDate = () => {
    return (
      <View style={[styles.refereContainer]}>
        <TouchableOpacity
          activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
          style={styles.dateContainer}
          onPress={() => setIsEndDateCollapsed(!isEndDateCollapsed)}>
          <AppIcon
            iconType={IconType.materialIcons}
            name="event"
            size={20}
            color={PRIMARY_COLOR}
          />
          <View style={{flex: 1}}>
            <AppText fontType={SF_PRO_DISPLAY} style={styles.selectDate}>
              Select End date
            </AppText>
            {isEndDateCollapsed && (
              <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.selectDate}>
                {moment(selectedEndDate).format('Do MMMM')}
              </AppText>
            )}
          </View>

          {isEndDateCollapsed ? (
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

        <Collapsible collapsed={isEndDateCollapsed}>
          <View style={[styles.dateTimeContainer]}>
            <TouchableOpacity
              style={[styles.dateTimeView, {width: '100%'}]}
              onPress={() => {
                setDatePickerVisible2(true);
              }}>
              <AppText
                fontType={SF_PRO_DISPLAY_SEMIBOLD}
                style={[
                  styles.selectDateTimeText,
                  {color: selectedEndDate ? '#DB6032' : '#828282'},
                ]}>
                {selectedEndDate
                  ? moment(selectedEndDate, 'YYYY MM DD').format('DD MMM YYYY')
                  : '+ Select Date'}
              </AppText>
            </TouchableOpacity>
          </View>
        </Collapsible>
      </View>
    );
  };

  const SetVacationButton = () => {
    return (
      <>
        <View style={styles.refereContainer}></View>
        <View style={{marginTop: '5%'}}>
          <AppButton
            style={styles.btnSubscribe}
            textStyle={styles.btnAdd}
            text={'Set Vacation'}
            removeDisableStyle={true}
            onPress={() => setIsConfirmModalVisible(true)}
          />
        </View>
      </>
    );
  };

  const onEndChange = (date) => {
    setSelectedEndDate(date);
  };
  const onStartChange = (date1) => {
    setSelectedStartDate(date1);
    if (moment(selectedEndDate).isBefore(date1)) {
      setSelectedEndDate(moment(date1));
    }
  };

  const onDone = () => {
    if (route.params.hasOwnProperty('subId')) {
      setIsLoading(true);
      let param = {
        startDate: moment(selectedStartDate),
        endDate: moment(selectedEndDate),
        mySubscribeId: route.params.subId,
      };
      console.log('PARAMS', param);

      Service.setVacationBySubID(param).then((response) => {
        if (response.success) {
          console.log('SETVACATIONRES##', response);
          setIsLoading(false);
          setIsConfirmModalVisible(false);
          alert(
            'Your vacation days are set. Remaining schedule would be automatically adjusted.',
          );
          navigation.goBack();
        } else {
          console.log('err', response);
          alert(response.message);
          setIsLoading(false);
          setIsConfirmModalVisible(false);
        }
      });
    } else {
      setIsLoading(true);
      let param = {
        startDate: moment(selectedStartDate),
        endDate: moment(selectedEndDate),
      };
      console.log('PARAMS', param);

      Service.setVacationGlobal(param).then((response) => {
        console.log('SETVACATIONRESGLOBAL##', response);
        if (response.success) {
          setIsLoading(false);
          setIsConfirmModalVisible(false);
          alert(
            'Your vacation days are set. Remaining schedule would be automatically adjusted.',
          );
          navigation.goBack();
        } else {
          console.log('err', response);
          alert(response.message);
          setIsLoading(false);
          setIsConfirmModalVisible(false);
        }
      });
    }
  };

  return (
    <MasterView style={{}}>
      <Header
        title={'Set Vacation'}
        headerTitle={styles.headerTitle}
        leftAction={LeftActionType.back}
        navigation={navigation}
      />
      <View
        style={[styles.devider, {width: '100%', borderBottomColor: '#ebecf1'}]}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{
          flex: 1,
        }}>
        {isLoading ? (
          <View style={styles.progrssBar}>
            <Progressbar color={PRIMARY_COLOR} size="small" />
          </View>
        ) : (
          <>
            <View style={{flex: 1, marginHorizontal: HORIZONTALMARGIN}}>
              <AppText
                fontType={SF_PRO_DISPLAY_SEMIBOLD}
                style={{
                  fontSize: 17,
                  marginTop: 10,
                }}>
                Create Vacation
              </AppText>
              <AppText
                fontType={SF_PRO_DISPLAY}
                style={{
                  fontSize: 15,
                  marginTop: 10,
                  color: '#5F5F5F',
                }}>
                Now easily suspend all your deliveries when you are vacation by
                selecting vacation start and end dates
              </AppText>
              <View style={{marginTop: 25, flexDirection: 'row'}}>
                <TimeIcon width={19} height={19} style={{marginTop: 3}} />
                <AppText
                  fontType={SF_PRO_DISPLAY_SEMIBOLD}
                  style={{
                    fontSize: 17,
                    marginLeft: 13,
                  }}>
                  Enjoy Seamless Flexibility
                </AppText>
              </View>
              <AppText
                fontType={SF_PRO_DISPLAY}
                style={{
                  fontSize: 14,
                  color: '#5F5F5F',
                  marginLeft: 32,
                  marginTop: 3,
                }}>
                Your order dates would automatically be extended to adjust as
                per your vacation. Just set vacation 48 hours in advance to your
                next scheduled delivery
              </AppText>
              {/* <View style={{marginTop: 25, flexDirection: 'row'}}>
                <DollerIcon width={21} height={21} style={{marginTop: 3}} />
                <AppText
                  fontType={SF_PRO_DISPLAY_SEMIBOLD}
                  style={{
                    fontSize: 17,
                    marginLeft: 13,
                  }}>
                  Deliver once order refund
                </AppText>
              </View>
              <AppText
                fontType={SF_PRO_DISPLAY}
                style={{
                  fontSize: 14,
                  color: '#5F5F5F',
                  marginLeft: 32,
                  marginTop: 3,
                }}>
                we will automatically cancel and refund one time orders
              </AppText> */}

              <View
                style={{
                  backgroundColor: '#4CAD901A',
                  marginHorizontal: -HORIZONTALMARGIN,
                  height: 50,
                  justifyContent: 'center',
                  marginTop: wp('33%'),
                }}>
                <AppText
                  fontType={SF_PRO_DISPLAY_SEMIBOLD}
                  style={{
                    fontSize: 17,
                    marginHorizontal: HORIZONTALMARGIN,
                  }}>
                  Select vacation date
                </AppText>
              </View>
              <View style={{position: 'absolute', top: wp('60%'), right: -70}}>
                <CarDriveSubIcon width={300} />
              </View>
              <View
                style={{
                  marginHorizontal: -HORIZONTALMARGIN,
                }}>
                <StartDate />
                <EndDate />
              </View>
              <View style={{marginBottom: 80}} />
            </View>
          </>
        )}
      </ScrollView>
      <SetVacationButton />

      <DateModal
        datePickerVisible={datePickerVisible1}
        selectedDate={selectedStartDate}
        onDateDone={() => setDatePickerVisible1(false)}
        onDateChange={onStartChange}
        minDate={moment(minStartDate)}
      />
      <DateModal
        datePickerVisible={datePickerVisible2}
        selectedDate={selectedEndDate}
        onDateDone={() => setDatePickerVisible2(false)}
        onDateChange={onEndChange}
        minDate={moment(selectedStartDate)}
      />
      <ConfirmationModal
        title={'Confirm vacation to pause deliveries'}
        subTitle={
          'Vacation date From ' +
          moment(selectedStartDate).format('Do MMMM') +
          ' to ' +
          moment(selectedEndDate).format('Do MMMM')
        }
        isVisible={isConfirmModalVisible}
        onCancel={() => setIsConfirmModalVisible(false)}
        onConfirm={() => onDone()}
      />
    </MasterView>
  );
};

export default SetVacation;
