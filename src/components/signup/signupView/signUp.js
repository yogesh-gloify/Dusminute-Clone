import React, { Component } from 'react';
import { Image, TouchableOpacity, View, Keyboard, Modal } from 'react-native';
import { MasterView, AppText, AppTextInput, AppButton, AppDropDown, validateEmail, AppAlertDialog, Progressbar, logEvent, ANALYTICS, OtherCommumity } from '../../shared';
import styles from './style';
import { SF_PRO_DISPLAY_BOLD, SF_PRO_DISPLAY_SEMIBOLD, SF_PRO_DISPLAY, PRODUC_COLOR } from '../../shared/AppTheme';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import User from '../../../images/icons/user.svg';
import Email from '../../../images/icons/email.svg';
import Phone from '../../../images/icons/phone.svg';
import Unlock from '../../../images/icons/unlock.svg';
import Lock from '../../../images/icons/lock.svg';
import Location from '../../../images/icons/location.svg';
import Home from '../../../images/icons/home.svg';
import Chart from '../../../images/icons/chat.svg';
import { getUser, setUser, setToken } from '../../../utilities/AppStorage';
import Service from '../../../utilities/Service';
import Toast, { DURATION } from 'react-native-easy-toast'
import messaging from '@react-native-firebase/messaging';
var pageProps = {};
export default class SignUp extends Component {
    constructor(props) {
        super(props);
        pageProps = props.route.params || {};
        this.state = {
            name: '', email: '', mobileNo: pageProps.mobileNo || '', password: '', confirmPassword: '', selectedTower: {}, selectedFlat: {},
            userData: {}, selectedCommunity: pageProps.selectedCommunity || {}, isLoading: false, isFlatDetailAvailable: true, flat: "", tower: "",
            deviceToken: ""
        }
        this.onCreateAccountCliick = this.onCreateAccountCliick.bind(this);
        this.loginClick = this.loginClick.bind(this);
        this.onSelectCommunity = this.onSelectCommunity.bind(this);
        this.onChangeText = this.onChangeText.bind(this);
        this.openTower = this.openTower.bind(this);
        this.onTowerSelect = this.onTowerSelect.bind(this);
        this.openFlat = this.openFlat.bind(this);
        this.onFlatSelect = this.onFlatSelect.bind(this);
        this.checkToken = this.checkToken.bind(this)
    }

    componentDidMount() {
        logEvent(ANALYTICS.SignUp, ANALYTICS.SignUp);
        getUser().then((dbUser) => {
            if (dbUser != null) {
                var user = JSON.parse(dbUser);

                if (user.user)
                    this.setState({ mobileNo: user.user.mobile, userData: user })
            }
        })
        this.checkToken();

    }
    async checkToken() {
        const fcmToken = await messaging().getToken();
        if (fcmToken) {
            console.log("fcm##", fcmToken)
            this.setState({
                deviceToken: fcmToken
            })
        }
    }
    onSelectCommunity(selectedCommunity) {
        this.setState({ selectedCommunity: selectedCommunity, selectedTower: {}, selectedFlat: {}, isFlatDetailAvailable: selectedCommunity.isFlatDetailAvailable });
    }

    selectCommunity() {
        this.props.navigation.push("SelectCommunity", { onSelectCommunity: this.onSelectCommunity });
    }

    onChangeText(text, field) {
        var inputText = text;
        if (field == "mobileNo") {
            inputText = inputText.replace(/[^0-9]/g, '')
        }
        this.setState({ [field]: inputText })
    }

    onCreateAccountCliick() {
        Keyboard.dismiss();
        if (this.state.name == '' || this.state.email == '' || this.state.mobileNo == '' || this.state.password == '' ||
            this.state.confirmPassword == '' || !this.state.selectedTower.tower || !this.state.selectedFlat.flat) { //(this.state.selectedCommunity.name != OtherCommumity ? (!this.state.selectedTower.tower || !this.state.selectedFlat.flat) : false )){
            this.toast.show('Kindly complete your profile', 2000);
        } else if (!validateEmail(this.state.email)) {
            this.toast.show('Please enter valid email', 2000);
        } else if (this.state.mobileNo.length != 10) {
            this.toast.show('Kindly enter a valid 10 digit mobile number', 2000);
        } else if (this.state.password.length < 6) {
            this.toast.show('Password must be minimum 6 character', 2000);
        }
        else if (this.state.password != this.state.confirmPassword) {
            this.toast.show('Password do not match', 2000);
        } else {
            var param = {
                "operation": "signupUser",//"userProfileUpdate", // signupUser
                "params": {
                    "name": this.state.name,
                    "email": this.state.email,
                    "mobile": this.state.mobileNo,
                    "password": this.state.password,
                    "communityId": this.state.selectedCommunity._id,
                    "address": '',
                    "addressFlat": this.state.selectedFlat.flat,
                    "addressWing": this.state.selectedTower.tower,
                    "deviceToken": this.state.deviceToken
                }
            }
            this.setState({ isLoading: true }, () => {
                Service.postData(param).then((response) => {
                    if (response.success) {
                        global.community = this.state.selectedCommunity.name;
                        global.isNonRetail = this.state.selectedCommunity.nonRetail;
                        setToken(response.data.token);
                        setUser(response.data.user)
                        // this.props.navigation.replace("Home");

                        this.setState({ isLoading: false })
                    } else {
                        this.setState({ isLoading: false }, () => {
                            AppAlertDialog.show("Signup fail", response.message);
                        })
                    }
                })
            })
        }
    }

    loginClick() {
        this.props.navigation.replace("SignIn");
    }

    openTower() {
        if (this.state.selectedCommunity)
            this.props.navigation.push("TowerFlatSelection", { title: "Select tower", communityId: this.state.selectedCommunity._id, onSelectOption: this.onTowerSelect });
    }

    openFlat() {
        this.props.navigation.push("TowerFlatSelection", { title: "Select flat", towerId: this.state.selectedTower._id, onSelectOption: this.onFlatSelect });
    }

    onTowerSelect(towerSelect) {
        this.setState({ selectedTower: towerSelect });
    }

    onFlatSelect(flatSelect) {
        this.setState({ selectedFlat: flatSelect });
    }

    render() {
        return (
            <MasterView >
                <KeyboardAwareScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
                    <View style={styles.container}>
                        <Image style={styles.logo} source={require('../../../images/launchlogo.png')} resizeMode="contain" />
                        <AppText style={styles.signInText} fontType={SF_PRO_DISPLAY_SEMIBOLD}>Sign up</AppText>
                        <AppText style={styles.registerText} fontType={SF_PRO_DISPLAY}>Please register yourself on the app.</AppText>

                        <AppTextInput style={[styles.input, styles.firstInput]} fontSize={12} leftIconUri={<User height={12} width={12} />} placeholder="Name" value={this.state.name} onChangeText={(text) => this.onChangeText(text, "name")} />
                        <AppTextInput style={styles.input} fontSize={12} leftIconUri={<Email height={12} width={12} />} keyboardType="email-address" autoCapitalize="none" placeholder="Email" value={this.state.email} onChangeText={(text) => this.onChangeText(text, "email")} />
                        <AppTextInput style={styles.input} maxLength={10} fontSize={12} leftIconUri={<Phone height={12} width={12} />} leftIconSize={10} keyboardType="number-pad" placeholder="Mobile number" value={this.state.mobileNo} onChangeText={(text) => this.onChangeText(text, "mobileNo")} editable={!pageProps.mobileNo} color={pageProps.mobileNo ? "gray" : 'black'} />
                        <AppTextInput style={styles.input} secureTextEntry={true} fontSize={12} leftIconUri={<Unlock height={12} width={12} />} placeholder="Password" value={this.state.password} onChangeText={(text) => this.onChangeText(text, "password")} />
                        <AppTextInput style={styles.input} secureTextEntry={true} fontSize={12} leftIconUri={<Lock height={12} width={12} />} placeholder="Confirm password" value={this.state.confirmPassword} onChangeText={(text) => this.onChangeText(text, "confirmPassword")} />
                        <TouchableOpacity style={{ alignSelf: 'stretch' }} onPress={() => this.selectCommunity()}>
                            <AppTextInput pointerEvents="none" style={styles.input} fontSize={12} leftIconUri={<Location height={12} width={12} />} placeholder="Chose community pre-filled" value={this.state.selectedCommunity ? this.state.selectedCommunity.name : ""} editable={false} />
                        </TouchableOpacity>
                        <View style={{ flexDirection: 'row' }}>
                            {this.state.isFlatDetailAvailable ?
                                <AppDropDown style={[styles.input, styles.dropDown]} fontSize={12} leftIconUri={<Chart height={12} width={12} />} title={this.state.selectedTower.tower || "Tower/Block"} onPress={this.openTower} />
                                :
                                <AppTextInput style={[styles.input, styles.firstInput, { flex: 1 }]} fontSize={12} leftIconUri={<Chart height={12} width={12} />} placeholder="Tower/Block" value={this.state.selectedTower.tower} onChangeText={(text) => this.setState({ selectedTower: { tower: text } })} />
                            }
                            <View style={{ padding: 8 }} />
                            {this.state.isFlatDetailAvailable ?
                                <AppDropDown style={[styles.input, styles.dropDown]} fontSize={12} leftIconUri={<Home height={12} width={12} />} title={this.state.selectedFlat.flat || "Flat/House no."} onPress={this.openFlat} />
                                :
                                <AppTextInput style={[styles.input, styles.firstInput, { flex: 1 }]} fontSize={12} leftIconUri={<Home height={12} width={12} />} placeholder="Flat/House no." value={this.state.selectedFlat.flat} onChangeText={(text) => this.setState({ selectedFlat: { flat: text } })} />
                            }
                        </View>
                        <AppButton style={styles.button} text="Create account" textStyle={styles.createAccount} onPress={this.onCreateAccountCliick} />
                        <AppText style={styles.registerText}>Already have an account ?</AppText>
                        <TouchableOpacity onPress={this.loginClick} disabled={this.state.isLoading}>
                            <AppText style={styles.LoginText}>Log in</AppText>
                        </TouchableOpacity>
                    </View>
                </KeyboardAwareScrollView>
                <Toast ref={(toast) => this.toast = toast}
                    style={{ backgroundColor: 'red' }}
                    textStyle={{ color: 'white', fontFamily: SF_PRO_DISPLAY }}
                    positionValue={60}
                    fadeInDuration={750}
                    fadeOutDuration={1000}
                />
                <Modal animationType={"fade"} transparent={true} visible={this.state.isLoading}>
                    <View style={styles.outerContainer}>
                        <View style={styles.progressContainer}>
                            <Progressbar color={PRODUC_COLOR} />
                        </View>
                    </View>
                </Modal>
            </MasterView>
        );
    }
}
