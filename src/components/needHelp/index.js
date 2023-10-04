import React, {Component} from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  TextInput,
  Modal,
  Alert,
  Linking,
  Keyboard,
  KeyboardAvoidingView,
} from 'react-native';
import {
  MasterView,
  Header,
  AppText,
  LeftActionType,
  CardView,
  AppIcon,
  IconType,
  AppButton,
  Progressbar,
  CustomAlert,
} from '../shared';
import styles from './style';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY,
  SF_PRO_DISPLAY_MEDIUM,
  SF_PRO_DISPLAY_SEMIBOLD,
  CHECK_BOX_COLOR,
  PRIMARY_COLOR,
  PRODUC_COLOR,
} from '../shared/AppTheme';
import CheckBox from 'react-native-check-box';
import Service from '../../utilities/Service';
import Toast, {DURATION} from 'react-native-easy-toast';
import moment from 'moment';
import {getFCM} from '../../utilities/AppStorage';

const CATEGORY = Object.freeze({
  ORDERS: 'Order Related',
  PAYMENTS: 'Payment Related',
  ITEMS: 'Items Related',
  OTHER: 'Others',
  SUGGEST_PRODUCT: 'Suggest product',
});

export default class NeedHelp extends Component {
  constructor(props) {
    super(props);
    pageProps = props.route.params || [];
    this.state = {
      category: '',
      comment: '',
      isLoading: false,
      settings: [],
      alertVisible: false,
      fcmToken: null,
    };
    this.onChangeCheck = this.onChangeCheck.bind(this);
    this.onSubmit = this.onSubmit.bind(this);
    this.callCustomerSupport = this.callCustomerSupport.bind(this);
  }

  componentDidMount() {
    this.getSettingDetail();

    // console.log("Need help order is", this.pageProps);
    getFCM().then((fcmToken) => {
      // alert(fcmToken);
      this.setState({fcmToken: fcmToken});
    });
  }

  onChangeCheck(value) {
    this.setState({category: value});
  }

  componentDidMount() {
    if (pageProps?.type === 'suggestion') {
      this.setState({category: CATEGORY.SUGGEST_PRODUCT});
    }
  }

  onSubmit() {
    Keyboard.dismiss();
    const title = this.state.category;
    const comments = this.state.comment;
    const dataOrder = pageProps;
    // console.log("Props", dataOrder.order);

    // console.log("This props are",this.pageProps);

    if (!title.length) {
      this.toast.show('Please select category', 2000);
      return;
    } else if (!comments.length) {
      this.toast.show('Please add comment', 2000);
      return;
    }

    this.setState({isLoading: true});

    if (dataOrder?.order) {
      const orderId = dataOrder.order.id || dataOrder.order.orderData.id;
      // console.log("Order id is",orderId);
      Service.createTicket({title, comments, orderId}).then((response) => {
        if (response.success) {
          this.setState({isLoading: false, alertVisible: true});
        }
      });
    } else if (pageProps?.type === 'suggestion') {
      Service.productSuggestion({comments}).then((response) => {
        if (response.success) {
          // alert(response.message);
          this.setState({isLoading: false, alertVisible: true});
        } else {
          this.setState({isLoading: false});
          alert('Something went wrong');
        }
      });
    } else {
      console.log('title, comments', title, comments);

      Service.emailSupport({title, comment: comments}).then((response) => {
        if (response.success) {
          // alert(response.message);
          this.setState({isLoading: false, alertVisible: true});
        } else {
          this.setState({isLoading: false});
          alert('Something went wrong');
        }
      });
    }
  }

  getSettingDetail() {
    Service.getRefferal().then((response) => {
      //
      if (response.success) {
        this.setState({settings: response.data.refferal[0], isLoading: false});
      } else {
        this.setState({isLoading: false});
      }
    });
  }

  callCustomerSupport() {
    let current_time = moment().format('HH');
    if (current_time < 19) {
      var settings = this.state.settings;
      if (settings != null && settings.phoneLine1 != null) {
        Linking.openURL(`tel:${settings.phoneLine1}`);
      } else if (settings != null && settings.phoneLine2 != null) {
        Linking.openURL(`tel:${settings.phoneLine2}`);
      } else {
        Linking.openURL(`tel:7406075360`);
      }
    } else {
      Alert.alert(
        '',
        'Call support is not available at this hour, please drop us a message and we would get in touch within 24 hours',
        [{text: 'Ok', onPress: () => {}}],
      );
    }
  }

  okButtonClick() {
    this.props.navigation.goBack();
  }

  render() {
    const {category} = this.state;
    return (
      <MasterView>
        <Header
          title="Help"
          headerTitle={styles.headerTitle}
          leftAction={LeftActionType.back}
          navigation={this.props.navigation}
        />
        <View style={styles.container}>
          <KeyboardAwareScrollView keyboardShouldPersistTaps="always">
            <CardView style={styles.cardView}>
              <Image
                style={styles.logo}
                source={require('../../images/launchlogo.png')}
                resizeMode="contain"
              />
              <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.helpText}>
                Hi, how can we help you today?
              </AppText>
              <TouchableOpacity
                style={styles.callContainer}
                onPress={this.callCustomerSupport}>
                <AppIcon
                  iconType={IconType.materialCommunityIcons}
                  name="phone"
                  size={26}
                  color="white"
                />
                <AppText fontType={SF_PRO_DISPLAY} style={styles.clickToCall}>
                  Click to call Customer Support
                </AppText>
              </TouchableOpacity>
              <AppText fontType={SF_PRO_DISPLAY} style={styles.availableTime}>
                We are available every{' '}
                <AppText
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={[styles.availableTime, styles.dayTime]}>
                  {' '}
                  Mon - Sat{' '}
                </AppText>
                from{' '}
                <AppText
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={[styles.availableTime, styles.dayTime]}>
                  9 am - 7 pm
                </AppText>
              </AppText>
              <View style={styles.emailContainer}>
                <View style={styles.emailHeaderContainer}>
                  <AppIcon
                    iconType={IconType.materialCommunityIcons}
                    name="email-outline"
                    color="#357e64"
                    size={28}
                  />
                  <AppText
                    fontType={SF_PRO_DISPLAY_SEMIBOLD}
                    style={styles.title}>
                    or drop us a query
                  </AppText>
                </View>
                <View style={styles.catmsgContainer}>
                  <AppText
                    fontType={SF_PRO_DISPLAY_SEMIBOLD}
                    style={styles.category}>
                    Select Category*
                  </AppText>
                  <View style={styles.chckMain}>
                    <View style={styles.chckContainer}>
                      <CheckBox
                        isChecked={category === CATEGORY.ORDERS}
                        onClick={() => this.onChangeCheck(CATEGORY.ORDERS)}
                        // style={styles.checkbox}
                        checkedImage={
                          <AppIcon
                            iconType={IconType.materialIcons}
                            color={CHECK_BOX_COLOR}
                            name="check-box"
                            size={32}
                          />
                        }
                        unCheckedImage={
                          <AppIcon
                            iconType={IconType.materialIcons}
                            color={CHECK_BOX_COLOR}
                            name="check-box-outline-blank"
                            size={32}
                          />
                        }
                      />
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.chcklbl}>
                        {CATEGORY.ORDERS}
                      </AppText>
                    </View>
                    <View style={[styles.chckContainer, styles.chckContainer2]}>
                      <CheckBox
                        isChecked={category === CATEGORY.PAYMENTS}
                        onClick={() => this.onChangeCheck(CATEGORY.PAYMENTS)}
                        checkedImage={
                          <AppIcon
                            iconType={IconType.materialIcons}
                            color={CHECK_BOX_COLOR}
                            name="check-box"
                            size={32}
                          />
                        }
                        unCheckedImage={
                          <AppIcon
                            iconType={IconType.materialIcons}
                            color={CHECK_BOX_COLOR}
                            name="check-box-outline-blank"
                            size={32}
                          />
                        }
                      />
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.chcklbl}>
                        {CATEGORY.PAYMENTS}
                      </AppText>
                    </View>
                  </View>
                  <View style={styles.chckMain}>
                    <View style={styles.chckContainer}>
                      <CheckBox
                        isChecked={category === CATEGORY.ITEMS}
                        onClick={() => this.onChangeCheck(CATEGORY.ITEMS)}
                        checkedImage={
                          <AppIcon
                            iconType={IconType.materialIcons}
                            color={CHECK_BOX_COLOR}
                            name="check-box"
                            size={32}
                          />
                        }
                        unCheckedImage={
                          <AppIcon
                            iconType={IconType.materialIcons}
                            color={CHECK_BOX_COLOR}
                            name="check-box-outline-blank"
                            size={32}
                          />
                        }
                      />
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.chcklbl}>
                        {CATEGORY.ITEMS}
                      </AppText>
                    </View>
                    <View style={[styles.chckContainer, styles.chckContainer2]}>
                      <CheckBox
                        isChecked={category === CATEGORY.SUGGEST_PRODUCT}
                        onClick={() =>
                          this.onChangeCheck(CATEGORY.SUGGEST_PRODUCT)
                        }
                        checkedImage={
                          <AppIcon
                            iconType={IconType.materialIcons}
                            color={CHECK_BOX_COLOR}
                            name="check-box"
                            size={32}
                          />
                        }
                        unCheckedImage={
                          <AppIcon
                            iconType={IconType.materialIcons}
                            color={CHECK_BOX_COLOR}
                            name="check-box-outline-blank"
                            size={32}
                          />
                        }
                      />
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.chcklbl}>
                        {CATEGORY.SUGGEST_PRODUCT}
                      </AppText>
                    </View>
                  </View>

                  <View style={styles.chckMain}>
                    <View style={styles.chckContainer}>
                      <CheckBox
                        isChecked={category === CATEGORY.OTHER}
                        onClick={() => this.onChangeCheck(CATEGORY.OTHER)}
                        checkedImage={
                          <AppIcon
                            iconType={IconType.materialIcons}
                            color={CHECK_BOX_COLOR}
                            name="check-box"
                            size={32}
                          />
                        }
                        unCheckedImage={
                          <AppIcon
                            iconType={IconType.materialIcons}
                            color={CHECK_BOX_COLOR}
                            name="check-box-outline-blank"
                            size={32}
                          />
                        }
                      />
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.chcklbl}>
                        {CATEGORY.OTHER}
                      </AppText>
                    </View>
                  </View>

                  <View style={styles.msgContainer}>
                    <AppText
                      fontType={SF_PRO_DISPLAY_SEMIBOLD}
                      style={styles.category}>
                      Enter Message*
                    </AppText>
                    <TextInput
                      multiline
                      style={styles.input}
                      value={this.state.comment}
                      // value={this.state.fcmToken}
                      onChangeText={(text) => {
                        this.setState({comment: text});
                      }}
                    />
                  </View>
                  <AppButton
                    style={styles.btnSubmit}
                    textStyle={styles.submit}
                    text="Submit"
                    onPress={this.onSubmit}
                  />
                </View>
              </View>
            </CardView>
          </KeyboardAwareScrollView>
          <Toast
            ref={(toast) => (this.toast = toast)}
            style={{backgroundColor: 'red'}}
            textStyle={{color: 'white', fontFamily: SF_PRO_DISPLAY}}
            positionValue={160}
            fadeInDuration={750}
            fadeOutDuration={1000}
          />
        </View>
        <CustomAlert
          isShow={this.state.alertVisible}
          title="Successfully Sent"
          description={`Thank you for submitting your request, our team will get back to you within 24 hours.`}
          okButton="OK"
          okButtonClick={this.okButtonClick.bind(this)}
        />
      </MasterView>
    );
  }
}
