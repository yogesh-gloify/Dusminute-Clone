import React, { Component } from 'react';
import { View , Animated, Dimensions, Easing, Alert, Linking} from 'react-native';
import { MasterView, Header, AppText, Progressbar, AppProgressModal } from '../shared';
import { LeftActionType, logEvent, ANALYTICS } from '../shared/SharedType';
import styles from './style';
import { SF_PRO_DISPLAY_BOLD, SF_PRO_DISPLAY_MEDIUM, SF_PRO_DISPLAY, PRIMARY_COLOR } from '../shared/AppTheme';
import { RNCamera } from 'react-native-camera';
import Permissions, { RESULTS } from 'react-native-permissions';
import Service from '../../utilities/Service';
import { getUser } from '../../utilities/AppStorage';
const { width, height } = Dimensions.get('screen');
const RectHeight = 300;

export default class Qr extends Component {
    constructor(props){
        super(props);
        this.state = {
            animatedValue: new Animated.Value(0), isPermissionGranted: false, showBlockedMessage : false, isResult: false, user: {}, isActive: false
        }
    }

    componentDidMount() { 
        // this.getAllowedInfo(); 
        logEvent(ANALYTICS.QRCode, ANALYTICS.QRCode);
        this.getUser();
        this.qrCodeTimeOut();
        
        
        this.props.navigation.addListener('focus', () => {
           this.setState({ isActive: true });
           let cameraPermission = Platform.select({ android: Permissions.PERMISSIONS.ANDROID.CAMERA, ios: Permissions.PERMISSIONS.IOS.CAMERA });
        Permissions.request(cameraPermission).then((status) => {

            console.log("Status is",status);
           
            this.setState({ isPermissionGranted: status === RESULTS.GRANTED, showBlockedMessage: status === RESULTS.BLOCKED, isLoading: false }, () => {
                if (this.state.isPermissionGranted)
                    this.scannerLineMove();
                else if(!this.state.isPermissionGranted){
                    Alert.alert("", "Camera Permission not granted. Please go to App settings click on permission and Allow Camera Permissions(either all the time or only while using the app).", [
                        { text: "Settings", onPress: () => {
                            this.props.navigation.navigate("Services");
                            Linking.openSettings()}  }
                    ]);
                }
            });
        });
       
           
        });
        this.props.navigation.addListener('blur', () => {
            this.setState({  isActive: false });
           
        });
    }

    componentWillMount(){
        // this.getAllowedInfo();
        // this.props.navigation.addListener('focus', () => {
           
        //         this.getAllowedInfo();
           
            
           
        //    });
         
    }

    componentWillUnmount(){
      
        this.setState({  isActive: false });
        clearTimeout(this.timerHandler);
    }

    profile(){
        this.props.navigation.navigate("Profile");
    }

    retry(){
        this.setState({  isActive: true });
        this.qrCodeTimeOut();
    }

    qrCodeTimeOut(){
        this.timerHandler = setTimeout(()=>{
            if(this.state.isActive){
                Alert.alert("", "Please try again.", [
                    { text: "Retry", onPress: () => this.retry() }
                ]);
            }
            this.setState({  isActive: false });
        },20000)
    }

    getUser(){
        getUser().then((dbUser) => {
            if(dbUser != null){
                var user = JSON.parse(dbUser);
                this.setState({ user });
            }
        })
    }

    getAllowedInfo(){
       
    }
   
    scannerLineMove(isReverse = false) {
        let toValue = RectHeight;
        if (isReverse)
            toValue = 0;
        else
            this.state.animatedValue.setValue(0);

        Animated.timing(this.state.animatedValue, {
            toValue: toValue,
            duration: 1500,
            easing: Easing.linear,
            sInteraction: false,
            useNativeDriver: true 
        }).start(() => this.scannerLineMove(!isReverse));
    }


    onBarCodeRead(result){
        if(this.state.user.communityId.niflr){
        Service.getAllowedInfo().then(response => {
            // console.log("responseallowed#",response);
            if(!response.success){
                
                if(response.data === "Wallet level"){
                    this.setState({  isActive: false });
                     Alert.alert("Wallet Insufficient", "Looks like your wallet balance is insufficient. Kindly recharge before proceeding.", [
                        { text: "Cancel", onPress: () => this.props.navigation.navigate("Services"), style : "cancel" },
                        { text: "Wallet", onPress: () => this.props.navigation.navigate("Wallet"), style : "ok" },
                        
                    ],
                    {cancelable: true,
                    onDismiss: () => this.props.navigation.navigate("Services")
                    }
                    );
                }
                else if(response.data === "Profile level"){
                    this.setState({  isActive: false });
                     Alert.alert("Profile Incomplete", "Looks like your profile is incomplete. Kindly fill up the required details before proceeding", [
                        { text: "Cancel", onPress: () => this.props.navigation.navigate("Services"), style : "cancel" },
                        { text: "Profile", onPress: () => this.props.navigation.navigate("EditUser",{user : this.state.user}), style : "ok" }
                    ],
                    {cancelable: true,
                    onDismiss: () => this.props.navigation.navigate("Services")
                    
                    }
                    );
                }
                else{
                    this.setState({  isActive: false });
                    Alert.alert("Profile Incomplete", "Looks like your profile is incomplete & wallet has insufficient balance. Kindly complete before proceeding", [
                        { text: "Cancel", onPress: () => this.props.navigation.navigate("Services"), style : "cancel" },
                        { text: "Profile", onPress: () => this.props.navigation.navigate("EditUser",{user : this.state.user}), style : "ok" },
                        
                    ],
                    {cancelable: true,
                        onDismiss: () => this.props.navigation.navigate("Services")
                    }
                    );
                }

            }
            else{
                this.setState({
                    isResult: true
                },()=>{
                //   console.log("User is",this.state.user);
                  
        
                    // console.log("Result is",result);
                    let data = result.data;

                   
                        Service.niflrUnlockMachine({qrCode : data}).then(response => {
                            // console.log("response is",response);
                            if(!response.success){
                                
                                Alert.alert("", "Something went wrong", [
                                    { text: "Close", onPress: () => {this.setState({isResult : false})} , style: "cancel"}
                                ]);
                                // this.state({isLoading : false});
                                // this.setState({ isResult: false });
                            }
                            else{
                                this.setState({ isResult: false });
                                Alert.alert("Scan successful", "Redirecting to live cart", [
                                    { text: "Close", onPress: () => {} , style: "cancel"}
                                ]);
                                this.props.navigation.push("LiveCart");
                                this.setState({ isResult: false });
                            }
                        })
                        
                    
                   
                    
        
        
                  
                   
                })
                
            }
        })
    }else{
        var responseData = JSON.parse(result.data);
        var productId = responseData.id;//result.data.id; //500027
        Service.getProductDetail({ productId }).then((response)=>{
            if(response.success){
               
                var product = response.data ? [response.data]  : [];
                this.props.navigation.push("SearchProductList",{ prdList: product , user: this.state.user, searchText: "", filter: "" });
                this.setState({ isResult: false });
            }else{
                this.setState({ isResult: false });
            }
        });
      }
      
        
    }

    renderScanBar() {
        // if (!this.props.isShowScanBar) return;
        return <View style={styles.scanBar} />
    }

    render() {
        const animatedStyle = {
            transform: [
                { translateY: this.state.animatedValue }
            ]
        };
        return (
            <MasterView>
                <Header style={styles.header} headerTitle={styles.headerTitle} leftAction={LeftActionType.back} navigation={this.props.navigation}/>
                <View style={styles.container}>
                    
                    <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.msg}>Welcome to DM 24/7 Store.</AppText>
                    <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.msg}>Scan the QR code to open</AppText>
                    <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.msg}>vending machines</AppText>
                    
                    <View style={styles.cameraContainer}>
                        {this.state.isPermissionGranted && !this.state.isResult && this.state.isActive ? 
                         <RNCamera onBarCodeRead={this.onBarCodeRead.bind(this)} style={styles.camera}
                                type={RNCamera.Constants.Type.back}
                                barCodeTypes={[RNCamera.Constants.BarCodeType.qr]}
                                permissionDialogTitle={null}
                                captureAudio={false}
                                permissionDialogMessage={null}>
                                    <View style={styles.rectangleContainer}>
                                        <View style={styles.rectangle}>
                                            <View style={[styles.corderBorder, styles.topLeftCorner]} />
                                            <View style={[styles.corderBorder, styles.topRightCorner]} />
                                            <View style={[styles.corderBorder, styles.bottomRightCorner]} />
                                            <View style={[styles.corderBorder, styles.bottomLeftCorner]} />
                                                <Animated.View
                                                    style={[animatedStyle]}>
                                                    {this.renderScanBar()} 
                                                </Animated.View> 
                                        </View>
                                </View>
                            </RNCamera> : <View style={styles.camera}></View> }
                            <View>
                                <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.scanningText}>Scanning the code....</AppText>
                            </View>
                    </View>
                    <AppProgressModal isShow={this.state.isResult} />
                </View>
            </MasterView>
        );
    }
}
