import React, { Component } from 'react';
import { View, Keyboard } from 'react-native';
import { MasterView, Header, AppTextInput, LeftActionType, AppButton, AppText, AppAlertDialog } from '../shared';
import styles from './style';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { SF_PRO_DISPLAY } from '../shared/AppTheme';
import Service from '../../utilities/Service';

export default class ForgotPassword extends Component {
    constructor(props){
        super(props);
        this.state = {
            mobileEmail: "", otp: "", password: "", isLoading: false, isSubmit: false, OtpView: false
        }
        this.onGetOtp = this.onGetOtp.bind(this);
        this.onSubmit  = this.onSubmit.bind(this);
    }

    emailValidate(email){
        var re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(email);
    }


    onGetOtp(){
        var emailOrMobile  =  this.state.mobileEmail.trim();
        var emailValid = this.emailValidate(emailOrMobile)
        var mobileCheck =  (/^\d{10}$/.test(emailOrMobile))
        Keyboard.dismiss()
        if(mobileCheck){
            this.setState({ isLoading: true },()=>{
                Service.userForgotEmail({ emailOrMobile }).then((response)=>{
                    console.log("ResponseEmailMob",response)
                    if(response.success){
                     
                        this.setState({ isLoading: false, OtpView: true });
                    }else{
                      
                        this.setState({ isLoading: false });
                        AppAlertDialog.show("", response.message)
                    }
                })
            })
        } else {
            if(!emailValid){
              
                AppAlertDialog.show("","Please enter valid email address or mobile number")
            }else{
             
                this.setState({ isLoading: true },()=>{
                    Service.userForgotEmail({ emailOrMobile }).then((response)=>{
                        console.log("ResponseEmail",response)
                        if(response.success){
                            this.setState({ isLoading: false });
                        }else{
                            this.setState({ isLoading: false });
                            AppAlertDialog.show("", response.message)
                        }
                    })
                })
            }
        }
    }

    onSubmit(){
        var emailOrMobile  =  this.state.mobileEmail.trim();
        var otp =  this.state.otp.trim();
        var password = this.state.password.trim();
        Keyboard.dismiss();
        if(otp == '' || otp == null){
            AppAlertDialog.show("", "Please enter your otp");
        }else if(password == '' || password == null){
            AppAlertDialog.show("", "Please enter your password");
        }else if(password.length < 6){
            AppAlertDialog.show("", "Password must be minimum 6 character");
        }else{
            this.setState({ isSubmit: true}, ()=>{
                Service.userResetPassword({ emailOrMobile, otp, password }).then((response)=>{
                    if(response.success){
                        this.setState({ isSubmit: false });
                        this.props.navigation.goBack();
                    }else{
                        this.setState({ isSubmit: false });
                        AppAlertDialog.show("", response.message);
                    }
                });
            })
        }
    }

    changeText(field, text){
        this.setState({ [field]: text });
    }

    render() {
        return (
            <MasterView>
                <Header title="" headerTitle={styles.headerTitle} leftAction={LeftActionType.back} navigation={this.props.navigation} />
                <KeyboardAwareScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
                    <View style={styles.container}>
                        <AppText fontType={SF_PRO_DISPLAY} style={styles.forgotPass}>Forgot Password</AppText>
                        <AppTextInput 
                            style={styles.input}
                            editable={!this.state.isLoading || !this.state.isSubmit} 
                            fontSize={14} 
                            placeholderTextColor="#454545" 
                            placeholder="Enter Mobile No or Email ID" 
                            removeLeftSpace={true}
                            value={this.state.mobileEmail}
                            onChangeText={(text) => this.changeText("mobileEmail", text)} />
                            <AppButton style={[styles.btn]} textStyle={styles.btnText} text="GET OTP" onPress={this.onGetOtp} isLoading={this.state.isLoading} disable={this.state.isLoading || this.state.isSubmit}/>

                        {this.state.OtpView && <View style={styles.otpViewContainer}>
                            <AppTextInput 
                                style={styles.input}
                                editable={!this.state.isLoading || !this.state.isSubmit} 
                                fontSize={14} 
                                placeholderTextColor="#454545" 
                                placeholder="OTP" 
                                removeLeftSpace={true}
                                value={this.state.otp}
                                onChangeText={(text) => this.changeText("otp", text)} />
                            <AppTextInput 
                                style={styles.input} 
                                maxLength={10} 
                                fontSize={14} 
                                editable={!this.state.isLoading || !this.state.isSubmit} 
                                placeholderTextColor="#454545" 
                                placeholder="New password" 
                                secureTextEntry={true}
                                removeLeftSpace={true}
                                value={this.state.password}
                                onChangeText={(text) => this.changeText("password", text)} />
                            <AppButton style={[styles.btn]} textStyle={styles.btnText} text="Submit" onPress={this.onSubmit} isLoading={this.state.isSubmit} disable={this.state.isLoading || this.state.isSubmit}/>
                        </View>} 
                    </View>
                </KeyboardAwareScrollView>
            </MasterView>
        );
    }
}
