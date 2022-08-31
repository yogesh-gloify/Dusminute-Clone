import React, {Component} from 'react';
import {Image, TouchableOpacity} from 'react-native';
import {
  MasterView,
  AppText,
  AppTextInput,
  AppButton,
  AppAlertDialog,
  logEvent,
  ANALYTICS,
  AppProgressModal,
} from '../../components/shared';
import styles from './style';
import {
  setUser,
  setToken,
  setFCM,
  setFCMRefreshCount,
} from '../../utilities/AppStorage';
import {
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY,
  SF_PRO_DISPLAY_SEMIBOLD,
} from '../shared/AppTheme';
import Service from '../../utilities/Service';
import Phone from '../../images/icons/phone.svg';
import messaging from '@react-native-firebase/messaging';

export default class SignIn extends Component {
  constructor(props) {
    super(props);
    this.state = {number: '', isLoading: false, deviceToken: '', userId: ''};
    this.onGetStaredCliick = this.onGetStaredCliick.bind(this);
    this.onChange = this.onChange.bind(this);
    this.checkTokenAndRefresh = this.checkTokenAndRefresh.bind(this);
  }

  componentDidMount() {
    logEvent(ANALYTICS.SignIn, ANALYTICS.SignIn);
  }

  onChange(text) {
    var number = text.replace(/[^0-9]/g, '');
    this.setState({number});
  }

  onGetStaredCliick() {
    this.loginMobile();
    // this.props.navigation.push("VerifyOTP",{ user: {}, mobileNo: {} });
  }

  isMobileExist() {
    var mobile = this.state.number;
    this.setState({isLoading: true}, () => {
      Service.mobileExist({mobile}).then((response) => {
        if (response.success) {
          this.sendOtp();
        } else {
          this.setState({isLoading: false});
        }
      });
    });
  }

  loginMobile() {
    // this.props.navigation.push('SelectSociety');
    // return;
    var error = false;
    if (this.state.number.length != 10) error = true;
    if (!error) {
      this.sendOtp(); //this.isMobileExist()
    } else {
      AppAlertDialog.show(
        'Mobile No.',
        'Kindly enter a valid 10 digit mobile number',
      );
    }
  }

  sendOtp() {
    var param = {
      operation: 'userLoginMobile',
      params: {
        mobile: this.state.number,
        bypassOTP: true,
      },
    };
    this.setState({isLoading: true}, () => {
      Service.postData(param).then((response) => {
        if (response.success) {
          let userData = response.data.userData.user;
          console.log('responseFFF', userData);

          setToken(response.data.userData.token);
          this.setState({userId: userData._id});
          if (userData.communityId && userData.communityId.name) {
            setUser(userData);
          }

          this.checkTokenAndRefresh();

          this.setState({isLoading: false}, () => {
            this.props.navigation.push('SelectSociety');
          });

          // this.setState({isLoading: false}, () => {
          //   this.props.navigation.push('VerifyOTP', {
          //     user: response.data,
          //     mobileNo: this.state.number,
          //   });
          // });
        } else {
          alert('Please check your network connection');
          console.log('errorr', response);
          this.setState({isLoading: false});
        }
      });
    });
  }

  async checkTokenAndRefresh() {
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    // const enabled = await messaging().hasPermission();
    console.log('fcmSTATUS##', enabled);

    if (enabled) {
      const fcmToken = await messaging().getToken();
      setFCM(fcmToken);
      console.log('fcmTOKEN##', fcmToken);
      let params = {
        userId: this.state.userId,
        deviceToken: fcmToken,
      };
      Service.refreshDeviceToken(params).then((response) => {
        console.log('ressss', response);
      });
    }
  }

  signUp() {
    this.props.navigation.push('SignUpLogin');
  }

  render() {
    return (
      <MasterView style={styles.container}>
        <Image
          style={styles.logo}
          source={require('../../images/launchlogo.png')}
          resizeMode="contain"
        />
        <AppText style={styles.signInText} fontType={SF_PRO_DISPLAY_SEMIBOLD}>
          Sign in
        </AppText>
        <AppText style={styles.helpText} fontType={SF_PRO_DISPLAY}>
          Please provide your 10 - digit mobile number to help us identify you.
        </AppText>
        <AppTextInput
          style={styles.mobileInput}
          maxLength={10}
          fontSize={12}
          leftIconUri={<Phone height={10} width={10} />}
          placeholderTextColor="#454545"
          placeholder="Mobile number"
          keyboardType="number-pad"
          value={this.state.number}
          onChangeText={this.onChange}
        />
        <AppButton
          style={styles.button}
          textStyle={styles.btnGetStarted}
          text="Get Started"
          onPress={this.onGetStaredCliick}
        />
        {/* <AppText style={styles.troubleText}>Facing trouble logging in ?</AppText>
                <TouchableOpacity onPress={()=>this.signUp()}>
                    <AppText style={styles.clickText}>Click here</AppText>
                </TouchableOpacity> */}
        <AppProgressModal isShow={this.state.isLoading} />
      </MasterView>
    );
  }
}
