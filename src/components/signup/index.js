import React, { Component } from 'react';
import { View, Image, TouchableOpacity, Keyboard } from 'react-native';
import { MasterView, Header, AppText, AppTextInput, AppButton, AppAlertDialog } from '../shared';
import styles from './style';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { SF_PRO_DISPLAY, PRODUC_COLOR, SF_PRO_DISPLAY_MEDIUM } from '../shared/AppTheme';
import Toast from 'react-native-easy-toast';
import Service from '../../utilities/Service';
import { setToken, setUser } from '../../utilities/AppStorage';

export default class SignUp extends Component {
    constructor(props){
        super(props);
        this.state = { selectedIndex: 1, mobile: "", signInNo: '', signInPass: '', deviceToken: '', isLoading: false }
        this.changeText = this.changeText.bind(this);
        this.onProceedClick = this.onProceedClick.bind(this);
        this.onForgotPass = this.onForgotPass.bind(this);
        this.onLoginPress = this.onLoginPress.bind(this);
    }

    changeText(filed, text){
        this.setState({ [filed]: text });
    }

    renderSelectedView(){
        switch(this.state.selectedIndex){
            case 1:
                return this.signUpView();
            case 2: 
                return this.sigInView();
        }
    }

    onLoginPress(){
        var mobile = this.state.signInNo.trim();
        var password = this.state.signInPass.trim();
        var deviceToken = this.state.deviceToken;
        var mobileVerify =  (/^\d{10}$/.test(mobile));
        Keyboard.dismiss();
        if(mobile == '' || mobile == null || !mobileVerify){
            AppAlertDialog.show("Mobile No.","Kindly enter a valid 10 digit mobile number");
        }else if(password == '' || password == null){
            AppAlertDialog.show("","Please enter the password");
        } else if(password.length < 6){
            AppAlertDialog.show("","Please enter the minimum 6 character password");
        }else{
            this.setState({ isLoading: true },()=>{
                Service.userLogin({ mobile, password, deviceToken }).then((response)=>{
                    if(response.success){
                        var user = response.data
                        this.setState({ isLoading: false });
                        setToken(user.token);
                        setUser(user.user);
                        this.props.navigation.reset({
                            routes: [{ name: "Home" }]
                        });
                    }else{
                        this.setState({ isLoading: false });
                        AppAlertDialog.show("", response.message);
                    }
                });
            })
        }
    }

    onForgotPass(){
        this.props.navigation.push("ForgotPassword");
    }

    onProceedClick(){
        Keyboard.dismiss();
        var mobile =  this.state.mobile.trim();
        var result =  (/^\d{10}$/.test(mobile))
        if(mobile == '' || mobile == null || !result){
            AppAlertDialog.show("Mobile No.","Kindly enter a valid 10 digit mobile number")
        }else{
            this.setState({ isLoading: true },()=>{
                Service.mobileExist({ mobile }).then((response)=>{
                    if(response.success){
                        this.setState({ isLoading: false },()=>{
                            AppAlertDialog.show("", response.message); 
                        });
                    }else{
                        this.setState({ isLoading: false })
                        this.props.navigation.push("SignUp", { mobileNo: this.state.mobile});
                    }
                });
            });
        }
    }

    signUpView(){
        return(<View style={styles.viewInnerContainer}>
            <AppTextInput 
                style={styles.input} 
                maxLength={10} 
                fontSize={14} 
                placeholderTextColor="#454545" 
                placeholder="Mobile number" 
                keyboardType="number-pad" 
                value={this.state.value}
                removeLeftSpace={true}
                onChangeText={(text) => this.changeText("mobile", text)} />
            <AppButton style={[styles.btn]} textStyle={styles.btnText} text="Proceed" onPress={this.onProceedClick} isLoading={this.state.isLoading}/> 
        </View>)
    }

    sigInView(){
        return(<View style={styles.viewInnerContainer}>
            <AppTextInput 
                style={styles.input} 
                maxLength={10} 
                fontSize={14} 
                placeholderTextColor="#454545" 
                placeholder="Mobile number" 
                keyboardType="number-pad" 
                removeLeftSpace={true}
                value={this.state.signInNo}
                onChangeText={(text) => this.changeText("signInNo", text)} />
            <AppTextInput 
                style={styles.input} 
                maxLength={10} 
                fontSize={14} 
                placeholderTextColor="#454545" 
                placeholder="Password" 
                secureTextEntry={true}
                removeLeftSpace={true}
                value={this.state.signInPass}
                onChangeText={(text) => this.changeText("signInPass", text)} />
            <AppButton style={[styles.btn]} textStyle={styles.btnText} text="Log In" onPress={this.onLoginPress} isLoading={this.state.isLoading}/>
            <TouchableOpacity onPress={this.onForgotPass}>
                <AppText style={styles.forgotPass}>Forgot password?</AppText>
            </TouchableOpacity>
        </View>)
    }

    render() {
        return (
            <MasterView style={styles.mainContainer}>
                <KeyboardAwareScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
                    <View style={styles.container}>
                        <Image style={styles.logo} source={require('../../images/launchlogo.png')} resizeMode="contain" />
                        <View style={styles.tabContainer}>
                            <TouchableOpacity onPress={() => { this.setState({ selectedIndex : 1 }) }} style={[styles.tabView, {backgroundColor:(this.state.selectedIndex == 1) ? '#00D0C0' : 'white'}]} disabled={this.state.isLoading}>
                                <AppText fontType={SF_PRO_DISPLAY} style={[ styles.tabLabel, { color: (this.state.selectedIndex == 1) ? 'white' : '#00D0C0' }]}>Sign Up</AppText>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => { this.setState({ selectedIndex : 2 }) }} style={[styles.tabView, styles.tabViewRight, {backgroundColor: (this.state.selectedIndex == 2) ? '#00D0C0' : 'white' }]} disabled={this.state.isLoading}>
                                <AppText fontType={SF_PRO_DISPLAY} style={[styles.tabLabel, { color: (this.state.selectedIndex == 2) ? 'white' : '#00D0C0' }]}>Login</AppText>
                            </TouchableOpacity>
                        </View>
                        <View style={{ width: '90%'}}>
                            {this.renderSelectedView()}
                        </View>
                        <Toast ref={(toast) => this.toast = toast} 
                            style={{backgroundColor:'green'}}
                            textStyle={{color:'white', fontFamily: SF_PRO_DISPLAY}}
                            positionValue={60}
                            fadeInDuration={750}
                            fadeOutDuration={1000}
                        />
                    </View>
                </KeyboardAwareScrollView>
            </MasterView>
        );
    }
}
