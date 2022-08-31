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
import CalendarPicker from 'react-native-calendar-picker';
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
import {GreenButton, RedButton} from './Buttons';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

export const DateModal = ({
  datePickerVisible = false,
  selectedDate,
  onDateChange,
  onDateDone,
  minDate = false,
}) => {
  const [date, setDate] = useState();
  return (
    <Modal
      animationType={'fade'}
      transparent={true}
      visible={datePickerVisible}
      onRequestClose={() => {}}>
      <View style={styles.outerContainer}>
        <View style={styles.dateModalContainer}>
          <View>
            <CalendarPicker
              customDayHeaderStyles={() => {
                return {
                  textStyle: styles.calendarHeaderTextStyle,
                  style: styles.calendarHeaderStyle,
                };
              }}
              initialDate={selectedDate}
              selectedStartDate={selectedDate}
              dayLabelsWrapper={{borderTopWidth: 0}}
              headerWrapperStyle={{justifyContent: 'center'}}
              monthTitleStyle={styles.yearStyles}
              yearTitleStyle={styles.yearStyles}
              startFromMonday={true}
              minDate={minDate || moment(new Date()).add(24, 'hours')}
              customDatesStyles={() => {
                return {
                  containerStyle: {
                    paddingBottom: 10,
                    marginTop: 6,
                    borderBottomColor: '#F2F4F6',
                    borderBottomWidth: 1,
                  },
                };
              }}
              previousComponent={
                <AppIcon
                  iconType={IconType.materialIcons}
                  name="keyboard-arrow-left"
                  color="#ACB4BC"
                  size={40}
                />
              }
              nextComponent={
                <AppIcon
                  iconType={IconType.materialIcons}
                  name="keyboard-arrow-right"
                  size={40}
                  color="#ACB4BC"
                />
              }
              selectedDayColor="#4CAD91"
              todayBackgroundColor="white"
              selectedDayTextColor="white"
              textStyle={{
                fontFamily: SF_PRO_DISPLAY,
                // color: PRIMARY_COLOR,
              }}
              onDateChange={(date) => onDateChange(date)}
            />
          </View>
          <AppButton
            style={[styles.btnDone, styles.btndDateDone]}
            textStyle={styles.doneText}
            text="Done"
            // onPress={() => alert(moment(date).format('x').toString())}
            onPress={() => onDateDone()}
          />
        </View>
      </View>
    </Modal>
  );
};

export const TimeModal = ({
  timeSlotsData = [],
  timePickerVisible = false,
  selectedTime,
  onTimeChange,
  onTimeDone,
}) => {
  return (
    <Modal
      animationType={'fade'}
      transparent={true}
      visible={timePickerVisible}
      onRequestClose={() => {}}>
      <View style={styles.outerContainer}>
        <View style={styles.timeContainer}>
          <AppText style={styles.modalTitle} fontType={SF_PRO_DISPLAY_SEMIBOLD}>
            Select time slot
          </AppText>

          {timeSlotsData ? (
            <View>
              {timeSlotsData.morningactive && (
                <View>
                  <AppText fontType={SF_PRO_DISPLAY} style={{marginBottom: 10}}>
                    Morning
                  </AppText>

                  {timeSlotsData.morningtime.map((time, index) => (
                    <TouchableOpacity
                      key={1}
                      activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
                      style={[styles.timeList]}
                      onPress={() => onTimeChange(time.displaytime)}>
                      <AppText
                        fontType={SF_PRO_DISPLAY_SEMIBOLD}
                        style={[
                          styles.timeText,
                          selectedTime == time.displaytime
                            ? styles.activeTime
                            : null,
                        ]}>
                        {time.displaytime}
                      </AppText>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
              {timeSlotsData.eveningtimeactive && (
                <View>
                  <AppText fontType={SF_PRO_DISPLAY} style={{marginBottom: 10}}>
                    Evening
                  </AppText>

                  {timeSlotsData.eveningtime.map((time, index) => (
                    <TouchableOpacity
                      key={1}
                      activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
                      style={[styles.timeList]}
                      onPress={() => onTimeChange(time.displaytime)}>
                      <AppText
                        fontType={SF_PRO_DISPLAY_SEMIBOLD}
                        style={[
                          styles.timeText,
                          selectedTime == time.displaytime
                            ? styles.activeTime
                            : null,
                        ]}>
                        {time.displaytime}
                      </AppText>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>
          ) : null}

          <AppButton
            style={styles.btnDone}
            textStyle={styles.doneText}
            text="Done"
            onPress={() => onTimeDone()}
          />
        </View>
      </View>
    </Modal>
  );
};

export const DeliveriesModal = ({
  isReachargeModelVisible = false,
  deliveriesData = [],
  selectedDeliveries,
  onDeliveriesDone,
  onDeliveriesChange,
}) => {
  return (
    <Modal
      animationType={'fade'}
      transparent={true}
      visible={isReachargeModelVisible}
      onRequestClose={() => {}}>
      <View style={styles.outerContainer}>
        <View style={styles.timeContainer}>
          <AppText style={styles.modalTitle} fontType={SF_PRO_DISPLAY_SEMIBOLD}>
            Select deliveries
          </AppText>

          {deliveriesData.map((item, index) => (
            <TouchableOpacity
              key={1}
              activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
              style={[
                styles.timeList,
                //  index == 0 ? styles.firstItem : null
              ]}
              onPress={() => onDeliveriesChange(item)}>
              <AppText
                fontType={SF_PRO_DISPLAY_SEMIBOLD}
                style={[
                  styles.timeText,
                  selectedDeliveries === item ? styles.activeTime : null,
                ]}>
                {item} Deliveries
              </AppText>
            </TouchableOpacity>
          ))}
          <AppButton
            style={styles.btnDone}
            textStyle={styles.doneText}
            text="Done"
            onPress={() => onDeliveriesDone()}
          />
        </View>
      </View>
    </Modal>
  );
};

export const Day = ({dayName, active, size = 'sm'}) => {
  return (
    <View style={{marginLeft: 17}}>
      {active ? (
        <View style={size == 'lg' ? styles.daysIconBig : styles.daysIcon}>
          <AppText
            style={{fontSize: size == 'lg' ? 15 : 12}}
            fontType={SF_PRO_DISPLAY}
            color={'white'}>
            {dayName}
          </AppText>
        </View>
      ) : (
        <View
          style={[
            size == 'lg' ? styles.daysIconBig : styles.daysIcon,
            {backgroundColor: 'gray'},
          ]}>
          <AppText
            style={{fontSize: size == 'lg' ? 15 : 12}}
            fontType={SF_PRO_DISPLAY}
            color={'white'}>
            {dayName}
          </AppText>
        </View>
      )}
    </View>
  );
};

export const DaysModal = ({
  isDaysPickerVisible = false,
  selectedDayFrequency,
  changeToDaily,
  changeToWeekDays,
  changeToWeekEnd,
  handleDayChange,
  onDaysDone,
  daysData = [],
}) => {
  return (
    <Modal
      animationType={'fade'}
      transparent={true}
      visible={isDaysPickerVisible}
      onRequestClose={() => {}}>
      <View style={styles.outerContainer}>
        <View style={styles.timeContainer}>
          <AppText style={styles.modalTitle} fontType={SF_PRO_DISPLAY_SEMIBOLD}>
            Choose Days
          </AppText>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              alignContent: 'center',
            }}
            horizontal={true}
            showsHorizontalScrollIndicator={false}>
            <TouchableOpacity
              activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
              style={styles.chooseDaysSelectors}
              onPress={() => {
                changeToDaily();
              }}>
              <View
                style={[
                  styles.catItemView,
                  selectedDayFrequency == 1 ? styles.activeCat : null,
                ]}>
                <AppText
                  style={[
                    styles.cartName,
                    selectedDayFrequency == 1 ? {color: '#0C7D63'} : null,
                  ]}
                  fontType={SF_PRO_DISPLAY_MEDIUM}>
                  Daily
                </AppText>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.chooseDaysSelectors}
              activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
              onPress={() => {
                changeToWeekDays();
              }}>
              <View
                style={[
                  styles.catItemView,
                  selectedDayFrequency == 2 ? styles.activeCat : null,
                ]}>
                <AppText
                  style={[
                    styles.cartName,
                    selectedDayFrequency == 2 ? {color: '#0C7D63'} : null,
                  ]}
                  fontType={SF_PRO_DISPLAY_MEDIUM}>
                  Weekdays
                </AppText>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
              onPress={() => {
                changeToWeekEnd();
              }}>
              <View
                style={[
                  styles.catItemView,
                  selectedDayFrequency == 3 ? styles.activeCat : null,
                ]}>
                <AppText
                  style={[
                    styles.cartName,
                    selectedDayFrequency == 3 ? {color: '#0C7D63'} : null,
                  ]}
                  fontType={SF_PRO_DISPLAY_MEDIUM}>
                  Weekends
                </AppText>
              </View>
            </TouchableOpacity>
          </View>
          <View
            style={{
              flexDirection: 'row',
              marginTop: 15,
              marginLeft: -20,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <TouchableOpacity
              onPress={() => handleDayChange(!daysData.sun, 'sun')}>
              <Day active={daysData.sun} dayName="S" size="lg" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => handleDayChange(!daysData.mon, 'mon')}>
              <Day active={daysData.mon} dayName="M" size="lg" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => handleDayChange(!daysData.tue, 'tue')}>
              <Day active={daysData.tue} dayName="T" size="lg" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => handleDayChange(!daysData.wed, 'wed')}>
              <Day active={daysData.wed} dayName="W" size="lg" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => handleDayChange(!daysData.thu, 'thu')}>
              <Day active={daysData.thu} dayName="T" size="lg" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => handleDayChange(!daysData.fri, 'fri')}>
              <Day active={daysData.fri} dayName="F" size="lg" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => handleDayChange(!daysData.sat, 'sat')}>
              <Day active={daysData.sat} dayName="S" size="lg" />
            </TouchableOpacity>
          </View>

          <AppButton
            style={styles.btnDone}
            textStyle={styles.doneText}
            text="Done"
            onPress={() => onDaysDone()}
          />
        </View>
      </View>
    </Modal>
  );
};

export const ConfirmationModal = ({
  isVisible = false,
  onCancel,
  onConfirm,
  title,
  subTitle = null,
}) => {
  const insets = useSafeAreaInsets();
  const OSType = Platform.OS;

  return (
    <Modal
      animationType="slide"
      transparent={true}
      backgroundColor={'#323B4C66'}
      visible={isVisible}
      onRequestClose={() => {
        // this.closeButtonFunction()
      }}>
      <View style={[styles.outerContainer, {alignItems: 'center'}]}>
        <View
          style={[
            styles.dateModalContainer,
            {
              position: 'absolute',
              width: wp('100%'),
              bottom: 0,
              height: 'auto',
              borderRadius: 20,
            },
          ]}>
          <View style={{bottom: 20}}>
            <View style={styles.footer}>
              <AppText
                fontType={SF_PRO_DISPLAY_SEMIBOLD}
                style={{marginTop: 30, fontSize: 20}}>
                {title}
              </AppText>
              <AppText
                fontType={SF_PRO_DISPLAY}
                style={{marginTop: 20, fontSize: 18}}>
                {subTitle}
              </AppText>
            </View>
            <View
              style={{
                marginTop: 30,
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              <RedButton title={'Cancel'} onPress={() => onCancel()} />
              <GreenButton title={'Confirm'} onPress={() => onConfirm()} />
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};
