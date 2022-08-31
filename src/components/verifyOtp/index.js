import React, {Component} from 'react';
import {View, TouchableOpacity, ScrollView} from 'react-native';
import {
  MasterView,
  AppText,
  Header,
  AppTextInput,
  AppButton,
  AppAlert,
  AppAlertDialog,
  formatMobile,
  AppProgressModal,
} from '../shared';
import {LeftActionType, logEvent, ANALYTICS} from '../shared/SharedType';
import {SF_PRO_DISPLAY_BOLD, SF_PRO_DISPLAY_SEMIBOLD} from '../shared/AppTheme';
import styles from './style';
import Service from '../../utilities/Service';
import {
  setUser,
  setToken,
  setFCM,
  setFCMRefreshCount,
} from '../../utilities/AppStorage';
import OTPInputView from '@twotalltotems/react-native-otp-input';
import Clipboard from '@react-native-clipboard/clipboard';
import messaging from '@react-native-firebase/messaging';
var pageProps = {};
const MINUTE = 0;
const SECOND = 59;
export default class VerifyOTP extends Component {
  constructor(props) {
    super(props);
    pageProps = props.route.params || {};
    this.state = {
      code: '',
      pass1: '',
      pass2: '',
      pass3: '',
      pass4: '',
      pass5: '',
      pass6: '',
      isLast: false,
      isGetCode: false,
      time: `${MINUTE}:${SECOND}`,
      isVerify: false,
      isLoading: false,
      isVerfing: false,
      deviceToken: '',
    };
    this.pass1 = React.createRef();
    this.pass2 = React.createRef();
    this.pass3 = React.createRef();
    this.pass4 = React.createRef();
    this.pass5 = React.createRef();
    this.pass6 = React.createRef();
    this.minute = MINUTE;
    this.second = SECOND;
    this.onChange = this.onChange.bind(this);
    this.verifyOtpClick = this.verifyOtpClick.bind(this);
    this.checkToken = this.checkToken.bind(this);
  }

  componentDidMount() {
    logEvent(ANALYTICS.VerifyOTP, ANALYTICS.verifyOTP);
    this.startTimer();
    this.checkToken();
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  verifyOtpClick() {
    // if(this.state.isVerify){
    //     this.props.navigation.push("SelectSociety")
    // }
    this.verifyOTP();
  }
  async checkToken() {
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    // const enabled = await messaging().hasPermission();
    console.log('fcmSTATUS##', enabled);

    // try {
    //   console.log(messaging());
    // } catch (error) {
    //   console.log('fcm error..........po', error);
    // }

    if (enabled) {
      const fcmToken = await messaging().getToken();
      setFCM(fcmToken);
      setFCMRefreshCount(true);
      console.log('fcmTOKEN##', fcmToken);
      this.setState({
        deviceToken: fcmToken,
      });
    }
  }
  startTimer() {
    this.interval = setInterval(() => {
      if (this.minute == 0 && this.second == 0) {
        clearInterval(this.interval);
      } else {
        this.second -= 1;
        if (this.second == 0 && this.minute > 0) {
          this.minute -= 1;
          this.second = 60;
        }
        var timeS =
          this.minute +
          ':' +
          (this.second.toString().length == 1
            ? `0${this.second}`
            : this.second);
        this.setState({time: timeS});
        if (this.minute == 0 && this.second == 0)
          this.setState({isGetCode: true});
      }
    }, 1000);
  }

  onKeyPress(nativeEvent, index) {
    if (nativeEvent.key === 'Backspace') {
    }
  }
  _onUserLogin(event) {}
  onChange(index, text) {
    this.setState(
      {
        [`pass${index}`]: text,
      },
      () => {
        switch (index) {
          case 1:
            if (this.state.pass1.length > 0) {
              this.pass2.current.focus();
            }
            break;
          case 2:
            if (this.state.pass2.length > 0) {
              this.pass3.current.focus();
            } else {
              this.pass1.current.focus();
            }
            break;
          case 3:
            if (this.state.pass3.length > 0) {
              this.pass4.current.focus();
            } else {
              this.pass2.current.focus();
            }
            break;
          case 4:
            if (this.state.pass4.length > 0) {
              this.pass5.current.focus();
            } else {
              this.pass3.current.focus();
            }
            break;
          case 5:
            if (this.state.pass5.length > 0) {
              this.pass6.current.focus();
            } else {
              this.pass4.current.focus();
            }
            break;
          case 6:
            if (this.state.pass6.length == 0) {
              this.pass5.current.focus();
            }
            break;
        }
        if (
          this.state.pass1.length > 0 &&
          this.state.pass2.length > 0 &&
          this.state.pass3.length > 0 &&
          this.state.pass4.length > 0 &&
          this.state.pass5.length > 0 &&
          this.state.pass6.length > 0
        ) {
          this.setState({isVerify: true});
        } else {
          this.setState({isVerify: false});
        }
      },
    );
  }

  verifyOTP() {
    var param = {
      operation: 'userLoginOTP',
      params: {
        sessionId: pageProps.user.otpData.Details,
        otp: this.state.code, //`${this.state.pass1}${this.state.pass2}${this.state.pass3}${this.state.pass4}${this.state.pass5}${this.state.pass6}`,
        mobile: pageProps.mobileNo,
        deviceToken: this.state.deviceToken,
      },
    };
    console.log('PARAMs', param);
    this.setState({isVerfing: true}, () => {
      Service.postData(param).then((response) => {
        if (response.success) {
          setToken(pageProps.user.userData.token);
          if (
            pageProps.user.userData.user.communityId &&
            pageProps.user.userData.user.communityId.name
          ) {
            setUser(pageProps.user.userData.user);
          }
          this.setState({code: '', isVerfing: false});
          Clipboard.setString('');
          this.props.navigation.push('SelectSociety');
        } else {
          this.setState({isVerfing: false});
          AppAlertDialog.show('Invalid otp', 'Please enter valid otp');
        }
      });
    });
  }

  resendOtp() {
    var param = {
      operation: 'resendOTP',
      params: {
        mobile: pageProps.mobileNo,
      },
    };
    this.setState({isLoading: true}, () => {
      Service.postData(param).then((response) => {
        if (response.success) {
          pageProps = {
            user: response.data,
          };
          clearInterval(this.interval);
          this.minute = MINUTE;
          this.second = SECOND;
          // this.pass1.current.focus();
          this.setState(
            {
              isGetCode: false,
              isLoading: false,
              time: `${MINUTE}:${SECOND}`,
              pass1: '',
              pass2: '',
              pass3: '',
              pass4: '',
              pass5: '',
              pass6: '',
              isVerify: false,
              code: '',
            },
            () => {
              this.startTimer();
            },
          );
        } else {
          this.setState({isGetCode: false, isLoading: false});
        }
      });
    });
  }

  onCodeChange(code) {
    this.setState({code, isVerify: code.length > 5 ? true : false});
  }

  render() {
    return (
      //(632)232-2222
      <MasterView>
        <Header
          leftAction={LeftActionType.back}
          navigation={this.props.navigation}
        />
        <ScrollView
          style={styles.container}
          contentContainerStyle={{flexGrow: 1}}
          keyboardShouldPersistTaps={'handled'}>
          <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.accountText}>
            Verify your account
          </AppText>
          <AppText
            style={
              styles.msgText
            }>{`We've sent a verification code on your phone ${pageProps.mobileNo} to verify it's you.`}</AppText>
          <View style={styles.otpContaiiner}>
            {/* <AppTextInput isCenter={true} textRef={this.pass1} secureTextEntry={true} maxLength={1} keyboardType="number-pad" removeLeftSpace={true} style={[styles.otpInput, {marginLeft: 0}]} value={this.state.pass1} onChangeText={text => this.onChange(1, text)} autoFocus = {true}/>
                        <AppTextInput isCenter={true} textRef={this.pass2} secureTextEntry={true} maxLength={1} keyboardType="number-pad" removeLeftSpace={true} style={styles.otpInput} value={this.state.pass2} onChangeText={text => this.onChange(2, text)}/>
                        <AppTextInput isCenter={true} textRef={this.pass3} secureTextEntry={true} maxLength={1} keyboardType="number-pad" removeLeftSpace={true} style={styles.otpInput} value={this.state.pass3} onChangeText={text => this.onChange(3, text)}/>
                        <AppTextInput isCenter={true} textRef={this.pass4} secureTextEntry={true} maxLength={1} keyboardType="number-pad" removeLeftSpace={true} style={styles.otpInput} value={this.state.pass4} onChangeText={text => this.onChange(4, text)}/>
                        <AppTextInput isCenter={true} textRef={this.pass5} secureTextEntry={true} maxLength={1} keyboardType="number-pad" removeLeftSpace={true} style={styles.otpInput} value={this.state.pass5} onChangeText={text => this.onChange(5, text)}/>
                        <AppTextInput isCenter={true} textRef={this.pass6} secureTextEntry={true} maxLength={1} keyboardType="number-pad" removeLeftSpace={true} style={styles.otpInput} value={this.state.pass6} onChangeText={text => this.onChange(6, text)} onKeyPress={({ nativeEvent }) => {this.onKeyPress(nativeEvent, 6) }}/> */}
            <OTPInputView
              style={{width: '100%', height: 45}}
              pinCount={6}
              code={this.state.code} //You can supply this prop or not. The component will be used as a controlled / uncontrolled component respectively.
              onCodeChanged={(code) => {
                this.onCodeChange(code);
              }}
              autoFocusOnLoad
              codeInputFieldStyle={styles.underlineStyleBase}
              codeInputHighlightStyle={styles.underlineStyleHighLighted}
              onCodeFilled={(code) => {
                if (code.length > 5) {
                  this.setState({code, isVerify: true});
                }
              }}
            />
          </View>

          {this.state.isGetCode ? (
            <TouchableOpacity
              onPress={() => {
                this.resendOtp();
              }}>
              <AppText
                fontType={SF_PRO_DISPLAY_SEMIBOLD}
                style={styles.btnNewCode}>
                Get a new code
              </AppText>
            </TouchableOpacity>
          ) : (
            <AppText
              adjustSpacing={true}
              style={
                styles.validText
              }>{`The verification code is valid \nfor ${this.state.time} minutes`}</AppText>
          )}
          <View style={styles.bottom}>
            <AppButton
              onPress={this.verifyOtpClick}
              style={[
                styles.btnVerify,
                {backgroundColor: this.state.isVerify ? '#4CAD90' : '#a5d6c7'},
              ]}
              fontWeight="500"
              text="Verify"
              isLoading={this.state.isVerfing}
            />
          </View>
        </ScrollView>
        <AppProgressModal isShow={this.state.isLoading} />
      </MasterView>
    );
  }
}
