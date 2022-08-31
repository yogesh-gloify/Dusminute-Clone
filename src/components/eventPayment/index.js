import React, { Component } from 'react';
import { TouchableOpacity, View,Image,Text } from 'react-native';
import { MasterView, Header, AppText, LeftActionType, CardView, AppIcon, IconType, AppButton, logEvent, ANALYTICS, RAZORPAY_KEY, PaymentType, AppProgressModal, CustomAlert } from '../shared';
import styles from './style';
import { SF_PRO_DISPLAY_BOLD, SF_PRO_DISPLAY, PRIMARY_COLOR } from '../shared/AppTheme';
import moment from 'moment';
import Service from '../../utilities/Service';
import { apiBaseUri } from '../../utilities/HttpUtility';
import Toast, {DURATION} from 'react-native-easy-toast';
import RazorpayCheckout from 'react-native-razorpay';
import { ScrollView } from 'react-native-gesture-handler';

var pageProps = {};
export default class EventPayment extends Component {
    constructor(props){
        super(props);
        this.state = { isLoading: false,showSimplLink: false, alertShow: false, };
        pageProps = props.route.params || {};
        this.onPayNow = this.onPayNow.bind(this);
        this.makeSimplPayment = this.makeSimplPayment.bind(this)
    }

    componentDidMount(){
        logEvent(ANALYTICS.EventRegister, ANALYTICS.EventRegister);
    }

    onPayNow(method){
       if(pageProps.user.name == "" || pageProps.user.email == "" || pageProps.user.mobile == ""){
            this.toast.show('Please complete your profile',2000);
            return
        }

        var eventServiceId = pageProps.eventDetail._id;
        var amount = pageProps.eventTypeA ? pageProps.eventDetail.typeA.price : pageProps.selectedType.category_price - (pageProps.selectedType.category_discount_price ? pageProps.selectedType.category_discount_price : 0);
        var communityId = pageProps.user.communityId._id;

        this.setState({ isLoading: true }, ()=>{
            if(pageProps.eventTypeA){
                Service.eventAOrder({ eventServiceId, amount,  communityId }).then((response)=>{
                    if(response.success){
                        var eventOrder = response.data;
                        this.onRozarPay(eventOrder, method);
                    }else{
                        this.setState({ isLoading: false });
                        this.toast.show(response.message, 2000);
                    }
                });
            }else{
                var eventCategory = pageProps.selectedType;
                var time_slot = pageProps.selectedTimeSlot.map(x =>  x.time_period );
                Service.eventBOrder({ eventServiceId, amount, communityId, eventCategory, time_slot }).then((response)=>{
                    if(response.success){
                        var eventOrder = response.data;
                        this.onRozarPay(eventOrder, method);
                    }else{
                        this.setState({ isLoading: false });
                        this.toast.show(response.message, 2000);
                    }
                });
            }
        });
    }

    onRozarPay(eventOrder, method){
        var options = {
            description: `Order ID - ${eventOrder._id.toUpperCase()}`,
            image: `${apiBaseUri}images/common/logo-small.png`,
            currency: 'INR',
            key: RAZORPAY_KEY,
            amount: eventOrder.amount * 100,
            name: 'DusMinute',
            prefill: {
              email: pageProps.user.email,
              contact: pageProps.user.mobile,
              name: pageProps.user.name,
              method
            },
            theme: {color: PRIMARY_COLOR},
        }
        
        RazorpayCheckout.open(options).then((data) => {
            if(data.razorpay_payment_id){
                // this.eventPayment(eventOrder._id, PaymentType.online, data.razorpay_payment_id)
            }
        }).catch((error) => { 
            this.toast.show(error.description, 2000);
            this.setState({ isLoading: false });
            this.props.navigation.push("PaymentFail");
        });
    }

    eventPayment(orderId, paymentType, onlinePaymentId){
        Service.eventPayment({ orderId, paymentType, onlinePaymentId }).then((response)=>{
            if(response.success){
                this.setState({ isLoading: false });
                // order Success page...
                this.props.navigation.push("OrderSuccess", { fromEvent: true });
                this.toast.show(response.message, 2000);
            }else{
                this.props.navigation.push("PaymentFail");
            }
        })
    }    
    makeSimplPayment() {
        this.setState({
            alertShow: true,
            title: "Confirm the payment?",
            cancelButton: "No",
            okButton: "Yes",
        })
    }

    okButtonClick() {
        this.setState({ alertShow: false }, () => {
            this.onPaymentSimple();
        });
    }

    cancelButtonClick() {
        this.setState({ alertShow: false });
    }

    linkSimplePay() {
        SimplSdk.generateZeroClickToken((token) => {
            if (token) {
                Service.sendSimpleToken({ token }).then((response) => {
                    if (response.success) {
                        var user = response.data.user;
                        this.setState({ user });
                        setUser(user);
                    }
                });
            }
        },
            (errorMessage) => console.log("linkSimplePay error", errorMessage))
    }
    onPaymentSimple() {
        SimplSdk.generateFingerprint(SIMEPL_MERCHANT_ID, pageProps.user.mobile, pageProps.user.email,
            { sample_merchant_param1: '', sample_merchant_param2: '', sample_merchant_param3: '' },
            (fingerprint) => {
                var orderId = pageProps.orderDetail._id;
                Service.simplPayment({ orderId, fingerprint }).then((response) => {
                    if (response.success) {
                        this.toast.show(response.message, 2000);
                        this.clearUpdateCart();
                        this.props.navigation.push("OrderSuccess", { orderHistory: pageProps.orderDetail });
                    } else {
                        this.toast.show(response.message, 2000);
                    }
                });
            }
        )
    }
    render() {
        var eventSDate = moment(pageProps.eventDetail.start_date).isSame(pageProps.eventDetail.end_date, 'month') ? `${moment(pageProps.eventDetail.start_date).format('MMM DD')}-${moment(pageProps.eventDetail.end_date).format('DD')}` : `${moment(pageProps.eventDetail.start_date).format('MMM DD')}-${moment(pageProps.eventDetail.end_date).format('MMM DD')}`
        return (
            <MasterView>
                <Header title="Events Checkout" headerTitle={styles.headerTitle} leftAction={LeftActionType.back} navigation={this.props.navigation}/>
                <ScrollView>
                <View style={styles.container}>
                    <View style={styles.cardView}>
                    <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.header}>Order Summary:</AppText>

                        <View style={styles.paymentInfo}>
                            <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.title}>Name:</AppText>
                            <AppText fontType={SF_PRO_DISPLAY} style={styles.text}>{pageProps.eventDetail.name}</AppText>
                        </View>
                        <View style={styles.paymentInfo}>
                            <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.title}>Date:</AppText>
                            <AppText fontType={SF_PRO_DISPLAY} style={styles.text}>{eventSDate}</AppText>
                        </View>
                        <View style={styles.paymentInfo}>
                            <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.title}>Time:</AppText>
                            <AppText fontType={SF_PRO_DISPLAY} style={styles.text}>{pageProps.eventTypeA ? pageProps.startEndTime : pageProps.selectedTimeSlot.map(x =>  x.time_period ).toString()}</AppText>
                        </View>
                        <View style={styles.paymentInfo}>
                            <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.title}>Amount:</AppText>
                            <AppText fontType={SF_PRO_DISPLAY} style={styles.text}>Rs. {pageProps.eventTypeA ? pageProps.eventDetail.typeA.price : pageProps.selectedType.category_price - (pageProps.selectedType.category_discount_price ? pageProps.selectedType.category_discount_price : 0) }</AppText>
                        </View>
                        {pageProps.selectedType ? 
                            <View style={styles.paymentInfo}>
                                <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.title}>Type:</AppText>
                                <AppText fontType={SF_PRO_DISPLAY} style={styles.text}>{pageProps.selectedType.category_type}</AppText>
                            </View> : null }

                            <View style={styles.paymentInfo}>
                                <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.title}>Delivery Address:</AppText>
                                <AppText fontType={SF_PRO_DISPLAY} style={styles.text} numberOfLines={2}>{pageProps.user.addressWing}, {pageProps.user.addressFlat}, {pageProps.user.communityId.name}</AppText>
                            </View>
                    </View> 
                    <View style={styles.secureContainer}>
                        <AppText fontType={SF_PRO_DISPLAY} style={[styles.fotterText]}>* 100%  amount  would be  refunded if your booking  is cancelled.</AppText>
                    </View>
                    {/* <View style={styles.shippingAddressContainer}>
                        <AppIcon iconType={IconType.materialIcons} name="person-pin-circle" size={32} />
                        <View style={styles.shippingAddress}>
                            <AppText fontType={SF_PRO_DISPLAY} style={styles.fotterText}>Delivery To</AppText>
                            <AppText fontType={SF_PRO_DISPLAY} style={styles.fotterText}>#{pageProps.user.addressWing}, {pageProps.user.addressFlat}, {pageProps.user.communityId.name}</AppText>
                        </View>
                    </View> */}
                    <View style={{ marginHorizontal: 16 }}>
                            <AppText style={styles.secureText}>Safe and secure payments</AppText>
                            <TouchableOpacity style={[styles.paymentBtn, { borderTopWidth: 1.5 }]} onPress={() => this.onPayNow(PaymentType.card)}>
                                <View style={styles.imageContainer}>
                                    <Image source={require('../../../assets/credit-card.png')} resizeMode={'contain'} style={{ width: 35, height: 35 }} />
                                </View>
                                <View style={styles.paymentBtnText}>
                                    <Text style={styles.paymentText1}>Card</Text>
                                    <Text style={styles.paymentText2}>Visa, MasterCard, RuPay & more</Text>
                                </View>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.paymentBtn} onPress={() => { this.onPayNow(PaymentType.netbanking)}}>
                                <View style={styles.imageContainer}>
                                    <Image source={require('../../../assets/net-banking.png')} resizeMode={'contain'} style={{ width: 35, height: 35 }} />
                                </View>
                                <View style={styles.paymentBtnText}>
                                    <Text style={styles.paymentText1}>Netbanking</Text>
                                    <Text style={styles.paymentText2}>All Indian Banks</Text>
                                </View>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.paymentBtn} onPress={() => { this.onPayNow(PaymentType.upi) }}>
                                <View style={styles.imageContainer}>
                                    <Image source={require('../../../assets/bhim-upi.png')} resizeMode={'contain'} style={{ width: 35, height: 35 }} />
                                </View>
                                <View style={styles.paymentBtnText}>
                                    <Text style={styles.paymentText1}>UPI</Text>
                                    <Text style={styles.paymentText2}>Instant payment using UPI App</Text>
                                </View>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.paymentBtn} onPress={() => this.onPayNow(PaymentType.wallet)}>
                                <View style={styles.imageContainer}>
                                    <Image source={require('../../../assets/wallet.png')} resizeMode={'contain'} style={{ width: 35, height: 35 }} />
                                </View>
                                <View style={styles.paymentBtnText}>
                                    <Text style={styles.paymentText1}>WALLET</Text>
                                    <Text style={styles.paymentText2}>PhonePe & More</Text>
                                </View>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.paymentBtn} onPress={this.makeSimplPayment}>
                                <View style={styles.imageContainer}>
                                    <Image source={require('../../../assets/pay-later.png')} resizeMode={'contain'} style={{ width: 35, height: 35 }} />
                                </View>
                                <View style={styles.paymentBtnText}>
                                    <Text style={styles.paymentText1}>Pay Later</Text>
                                    <Text style={styles.paymentText2}>Pay using Simpl-Pay Later</Text>
                                </View>
                            </TouchableOpacity>
                        </View>
                    {/* <AppButton text="Pay now" style={styles.btnPayNow} textStyle={styles.payNow} onPress={this.onPayNow} isLoading={this.state.isLoading}/> */}
                    {/* <AppButton text="PAY USING CARD" style={styles.btnPayNow} textStyle={styles.payNow} onPress={() => this.onPayNow(PaymentType.card)}/> */}
                    {/* <AppButton text="PAY USING NETBANKING" style={styles.btnPayNow} textStyle={styles.payNow} onPress={() => this.onPayNow(PaymentType.netbanking)}/> */}
                    {/* <AppButton text="PAY USING UPI" style={styles.btnPayNow} textStyle={styles.payNow} onPress={() => this.onPayNow(PaymentType.upi)}/> */}
                    {/* <AppButton text="PAY USING WALLET" style={styles.btnPayNow} textStyle={styles.payNow} onPress={() => this.onPayNow(PaymentType.wallet)}/> */}
                </View>
                </ScrollView>
                <Toast ref={(toast) => this.toast = toast} 
                    style={{backgroundColor:'green'}}
                    textStyle={{color:'white', fontFamily: SF_PRO_DISPLAY}}
                    positionValue={60}
                    fadeInDuration={750}
                    fadeOutDuration={1000}
                />
                {/* <AppProgressModal isShow={this.state.isLoading} /> */}
                <CustomAlert isShow={this.state.alertShow} title="Confirm the payment" cancelButton="No" okButton="Yes" okButtonClick={this.okButtonClick.bind(this)} cancelButtonClick={this.cancelButtonClick.bind(this)} />

            </MasterView>
        );
    }
}
