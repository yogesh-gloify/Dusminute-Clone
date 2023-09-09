import React, {Component} from 'react';
import {
  View,
  DeviceEventEmitter,
  ScrollView,
  TouchableOpacity,
  Image,
  Text,
  Dimensions,
} from 'react-native';
import {
  MasterView,
  Header,
  AppText,
  LeftActionType,
  AppButton,
  orderType,
  RAZORPAY_KEY,
  PaymentType,
  SIMEPL_MERCHANT_ID,
  CustomAlert,
  CART_CHANGE,
  DIRECT_CHECKOUT,
  logEvent,
  ANALYTICS,
  AppProgressModal,
  Progressbar,
  AppIcon,
  IconType,
} from '../shared';
import styles from './style';
import {
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY,
  PRIMARY_COLOR,
  PRODUC_COLOR,
} from '../shared/AppTheme';
import RazorpayCheckout from 'react-native-razorpay';

import {apiBaseUri} from '../../utilities/HttpUtility';
import Service from '../../utilities/Service';
import {
  clearCart,
  getUser,
  setUser,
  getAccessToken,
} from '../../utilities/AppStorage';
import Toast, {DURATION} from 'react-native-easy-toast';

var pageProps = {};
export default class Payment extends Component {
  constructor(props) {
    super(props);
    this.state = {
      user: {},
      showSimplLink: false,
      alertShow: false,
      isLoading: false,
      walletBalance: 0,
    };
    pageProps = props.route.params || {};
    this.makePaymentRazor = this.makePaymentRazor.bind(this);
    this.dmWallet = this.dmWallet.bind(this);
    // this.makeSimplPayment = this.makeSimplPayment.bind(this);

    console.log('pagePropspaymentscreen', pageProps);
  }

  componentDidMount() {
    logEvent(ANALYTICS.Payment, ANALYTICS.Payment);
    this.getUserWallet();
    this.getUser();
  }

  async getUserWallet() {
    this.setState({isLoading: true});
    await Service.getUserWallet().then((response) => {
      console.log('userwalletsss', response);
      if (response.success) {
        this.setState({walletBalance: response.data});
        this.setState({isLoading: false});
      } else {
        this.setState({isLoading: false});
      }
    });
  }

  getUser() {
    var userId = pageProps.user._id;

    Service.getUserDetail({userId}).then((response) => {
      if (response.success) {
        var user = response.data.user;
        this.setState({user});
        setUser(user);
        if (user.simpl) {
          this.checkEligibility();
        } else {
          // this.enableSimpl();
        }
      }
    });
  }

  checkEligibility() {
    console.log('Simple checkEligibility');
  }

  // enableSimpl() {
  //   // To check either user is approved or not
  //   SimplSdk.isUserApproved(
  //     {
  //       merchantId: SIMEPL_MERCHANT_ID,
  //       isSandbox: true,
  //       phone_number: pageProps.user.mobile,
  //       email: pageProps.user.email,
  //       params: {amount_in_paise: parseInt(1000) * 100},
  //     },
  //     (approved, isFirstTransaction, buttonText) => {
  //       if (approved) {
  //         this.setState({showSimplLink: true});
  //       }
  //     },
  //     (errorMessage) =>
  //       console.log('Simple enableSimpl error msg', errorMessage),
  //   );

  //   if (
  //     this.state.user.simpl &&
  //     this.state.user.simpl.isApproved &&
  //     this.state.user.simpl.token
  //   ) {
  //     this.setState({
  //       showSimplLink: true,
  //     });
  //   }
  // }

  // linkSimplePay() {
  //   // var token =  getAccessToken();
  //   //To generate zero-click token
  //   SimplSdk.generateZeroClickToken(
  //     (token) => {
  //       if (token) {
  //         Service.sendSimpleToken({token}).then((response) => {
  //           if (response.success) {
  //             var user = response.data.user;
  //             this.setState({user});
  //             setUser(user);
  //           }
  //         });
  //       }
  //     },
  //     (errorMessage) => console.log('linkSimplePay error', errorMessage),
  //   );
  // }

  // makeSimplPayment() {
  //   this.setState({
  //     alertShow: true,
  //     title: 'Confirm the payment?',
  //     cancelButton: 'No',
  //     okButton: 'Yes',
  //   });
  // }

  makePaymentRazor(method) {
    this.setState({isLoading: true});
    var deliveryCharges = 0;
    var amount = this.round(pageProps.amountTotal, 2);

    let addToDesc =
      '- Type : ' +
      'Wallet recharge' +
      ' City : ' +
      pageProps.user.communityId.address;
    if (pageProps.isNiflr) {
      var options = {
        description: `Wallet Recharge for user ${pageProps.user.name},${pageProps.user.email} ${addToDesc}`,
        image: `${apiBaseUri}images/common/logo-small.png`,
        currency: 'INR',
        // key: 'rzp_test_sYYWxykxO708HU',
        key: RAZORPAY_KEY,
        amount: amount * 100,
        name: 'DusMinute',

        prefill: {
          email: pageProps.user.email,
          contact: pageProps.user.mobile,
          name: pageProps.user.name,
          //   method: 'netbanking',
          method,
        },

        theme: {color: PRIMARY_COLOR},
      };
    } else {
      let addToDesc =
        '- Type : ' +
        pageProps.orderDetail.type +
        ' City : ' +
        pageProps.user.communityId.address;
      var options = {
        description: pageProps.orderDetail.id
          ? `Order ID - ${pageProps.orderDetail.id.toUpperCase()} - ${addToDesc}`
          : pageProps.orderDetail.refServiceOrderId + addToDesc,
        image: `${apiBaseUri}images/common/logo-small.png`,
        currency: 'INR',
        // key: 'rzp_test_sYYWxykxO708HU',
        key: RAZORPAY_KEY,
        amount: amount * 100,
        name: 'DusMinute',

        prefill: {
          email: pageProps.user.email,
          contact: pageProps.user.mobile,
          name: pageProps.user.name,
          //   method: 'netbanking',
          method,
        },

        theme: {color: PRIMARY_COLOR},
      };
    }

    console.log('optionspaymennn', options);
    RazorpayCheckout.open(options)
      .then((data) => {
        // handle success

        if (data.razorpay_payment_id) {
          if (pageProps.isNiflr === true) {
            this.NiflrRecharge(
              pageProps.amountTotal,
              options.prefill.method,
              data.razorpay_payment_id,
            );
          } else {
            if (pageProps.orderDetail.type !== 'services') {
              // product payment
              if (pageProps.isMarketPlace !== undefined) {
                this.MarketOrderPayment(
                  pageProps.orderDetail._id,
                  options.prefill.method,
                  data.razorpay_payment_id,
                );
              } else {
                this.makePayment(
                  pageProps.orderDetail._id,
                  data.razorpay_payment_id,
                );
              }
            } else {
              this.serviceMakePayment(
                pageProps.orderDetail.id,
                options.prefill.method,
                data.razorpay_payment_id,
              );
            }
          }
        }
      })
      .catch((error) => {
        // handle failure
        console.log(`razorpay Error : ${error} | ${error.description}`);
        console.log('razorpay Errors :', error);
        // this.toast.show(
        //   error.description ? error.description : 'Payment Error',
        //   2000,
        // );
        this.setState({isLoading: false});
        // this.props.navigation.push("PaymentFail");
      });
  }

  dmWallet() {
    var amount = this.round(pageProps.amountTotal, 2);
    console.log('dmwalletfired', amount, this.state.walletBalance);
    if (this.state.walletBalance < amount) {
      // alert('Add amount to wallet');
      let balanceToAdd = amount - this.state.walletBalance;
      this.props.navigation.push('Wallet', {
        walletBalance: this.state.walletbalance,
        rechargeAmount: Math.ceil(balanceToAdd),
        redirectToCart: false,
        directCheckoutRegularOrder: true,
        orderDetail: pageProps.orderDetail,
      });
    } else {
      if (pageProps.orderDetail.type === 'oneTime') {
        console.log('dmwalletfiredpage', pageProps);
        this.setState({isLoading: true});
        var orderId = pageProps.orderDetail._id;
        Service.makePaymentWallet({
          orderId,
          paymentType: 'wallet',
          couponDiscount: null,
          refId: null,
        }).then((response) => {
          console.log('DMWALLET', response);
          if (response.success) {
            console.log('I am really into the payment', response);
            this.toast.show(response.message, 2000);
            this.clearUpdateCart();
            this.props.navigation.push('OrderSuccess', {
              orderHistory: pageProps.orderDetail,
            });
            this.setState({isLoading: false});
          } else {
            console.log('I may be inside payment');
            // this.toast.show(response.message, 2000);
            this.setState({isLoading: false});
            this.props.navigation.push('PaymentFail');
          }
        });
      } else if (pageProps.orderDetail.type === 'services') {
        this.serviceMakePayment(pageProps.orderDetail.id, 'wallet', null);
      } else if (pageProps.orderDetail.type === 'marketPlace') {
        this.setState({isLoading: true});
        var orderId = pageProps.orderDetail._id;
        Service.marketPlaceWalletPayment({
          orderId,
          paymentType: 'wallet',
        }).then((response) => {
          console.log('DMWALLET', response);
          if (response.success) {
            console.log('I am really into the payment', response);
            this.toast.show(response.message, 2000);
            this.clearUpdateCart();
            this.props.navigation.push('OrderSuccess', {
              orderHistory: pageProps.orderDetail,
            });
            this.setState({isLoading: false});
          } else {
            console.log('I may be inside payment');
            // this.toast.show(response.message, 2000);
            this.setState({isLoading: false});
            this.props.navigation.push('PaymentFail');
          }
        });
      }
    }
  }

  async directWalletCheckout() {
    if (pageProps.orderDetail.type === 'oneTime') {
      console.log('dmwalletfiredpage', pageProps);
      this.setState({isLoading: true});
      var orderId = pageProps.orderDetail._id;
      Service.makePaymentWallet({
        orderId,
        paymentType: 'wallet',
        couponDiscount: null,
        refId: null,
      }).then((response) => {
        console.log('DMWALLET', response);
        if (response.success) {
          console.log('I am really into the payment', response);
          this.toast.show(response.message, 2000);
          this.clearUpdateCart();
          this.props.navigation.push('OrderSuccess', {
            orderHistory: pageProps.orderDetail,
          });
          this.setState({isLoading: false});
        } else {
          console.log('I may be inside payment');
          // this.toast.show(response.message, 2000);
          this.setState({isLoading: false});
          this.props.navigation.push('PaymentFail');
        }
      });
    } else if (pageProps.orderDetail.type === 'services') {
      this.serviceMakePayment(pageProps.orderDetail.id, 'wallet', null);
    } else if (pageProps.orderDetail.type === 'marketPlace') {
      this.setState({isLoading: true});
      var orderId = pageProps.orderDetail._id;
      Service.marketPlaceWalletPayment({
        orderId,
        paymentType: 'wallet',
      }).then((response) => {
        console.log('DMWALLET', response);
        if (response.success) {
          console.log('I am really into the payment', response);
          this.toast.show(response.message, 2000);
          this.clearUpdateCart();
          this.props.navigation.push('OrderSuccess', {
            orderHistory: pageProps.orderDetail,
          });
          this.setState({isLoading: false});
        } else {
          console.log('I may be inside payment');
          // this.toast.show(response.message, 2000);
          this.setState({isLoading: false});
          this.props.navigation.push('PaymentFail');
        }
      });
    }
  }

  // onPaymentSimple() {
  //   SimplSdk.generateFingerprint(
  //     SIMEPL_MERCHANT_ID,
  //     pageProps.user.mobile,
  //     pageProps.user.email,
  //     {
  //       sample_merchant_param1: '',
  //       sample_merchant_param2: '',
  //       sample_merchant_param3: '',
  //     },
  //     (fingerprint) => {
  //       var orderId = pageProps.orderDetail._id;
  //       Service.simplPayment({orderId, fingerprint}).then((response) => {
  //         if (response.success) {
  //           this.toast.show(response.message, 2000);
  //           this.clearUpdateCart();
  //           this.props.navigation.push('OrderSuccess', {
  //             orderHistory: pageProps.orderDetail,
  //           });
  //         } else {
  //           this.toast.show(response.message, 2000);
  //         }
  //       });
  //     },
  //   );
  // }

  cartChange() {
    DeviceEventEmitter.emit(CART_CHANGE);
  }

  async NiflrRecharge(amount, method, paymentId) {
    this.setState({isLoading: true});
    console.log('niflr recharge', amount, method, paymentId);

    await Service.createNiflrFund({amount, method, paymentId}).then(
      (response) => {
        if (response.success) {
          if (pageProps?.isSubscribe) {
            let cart = pageProps?.orderDetail;
            console.log('PREPAREDCARTPAYMENT', cart);
            Service.subProductCheckout({cart}).then((response) => {
              console.log('SUBPRODUCT CAALWWWWW', response);
              if (response.success) {
                this.props.navigation.push('SubribeOrderSuccess');
                clearCart();
                this.cartChange();
              } else {
                alert('Something went wrong');
              }
            });

            // this.props.navigation.navigate('Cart', {directCheckout: true});
            DeviceEventEmitter.emit(CART_CHANGE);
          } else if (pageProps?.isDirectCheckout) {
            console.log('directcheckoutfiredss', pageProps);
            // this.dmWallet(PaymentType.paylater);
            this.directWalletCheckout();
          } else {
            this.props.navigation.navigate('Wallet');
          }
        } else {
          this.setState({isLoading: false});
          this.props.navigation.push('PaymentFail');
        }
      },
    );
  }

  async makePayment(orderId, paymentId) {
    var orderId = orderId;
    var paymentType = PaymentType.online;
    var onlinePaymentId = paymentId;
    console.log('onlinePaymentId', onlinePaymentId, orderId);
    console.log('I am in payment');

    Service.makePayment({orderId, paymentType, onlinePaymentId})
      .then((response) => {
        console.log('I am really inside payment', response);
        if (response.success) {
          console.log('I am really into the payment', response);
          this.toast.show(response.message, 2000);
          this.clearUpdateCart();
          this.props.navigation.push('OrderSuccess', {
            orderHistory: pageProps.orderDetail,
            showConfetti: response.data?.hasCoupon,
          });
        } else {
          console.log('I may be inside payment');
          // this.toast.show(response.message, 2000);
          this.setState({isLoading: false});
          this.props.navigation.push('PaymentFail');
        }
      })
      .catch(function (e) {
        console.log('makepaymentERceer', e);
      });
    console.log('====================================');
    console.log('WKJHKJHKJH');
    console.log('====================================');
  }

  async MarketOrderPayment(orderId, method, paymentId) {
    var refServiceOrderId = refServiceOrderId;
    var paymentType = PaymentType.online;
    var onlinePaymentId = paymentId;

    Service.marketOrderMakePayment({
      orderId,
      paymentType,
      onlinePaymentId,
    }).then((response) => {
      console.log('resp1', response);

      if (response.success) {
        console.log('payment done', response);
        this.toast.show(response.message, 2000);
        this.clearUpdateCart();
        // this.setState({ isLoading: false });
        Service.serviceOtherAction(response.data).then((response) => {
          console.log('Market order Response', response);
        });

        this.props.navigation.push('OrderSuccess', {
          orderHistory: pageProps.orderDetail,
        });
      } else {
        // this.toast.show(response.message, 2000);

        this.setState({isLoading: false});
        this.props.navigation.push('PaymentFail');
      }
    });
  }

  serviceMakePayment(refServiceOrderId, method, paymentId) {
    console.log('serviceMakePaymentRQST', refServiceOrderId, method, paymentId);
    var refServiceOrderId = refServiceOrderId;
    var paymentType =
      method == 'wallet' ? PaymentType.wallet : PaymentType.online;
    var onlinePaymentId = paymentId;

    Service.serviceMakePayment({
      refServiceOrderId,
      paymentType,
      onlinePaymentId,
    }).then((response) => {
      if (response.success) {
        this.toast.show(response.message, 2000);
        this.clearUpdateCart();
        Service.serviceOtherAction(response.data).then((response) => {});

        this.props.navigation.replace('OrderSuccess', {
          orderHistory: pageProps.orderDetail,
          showConfetti: response.data?.hasCoupon,
        });
      } else {
        // this.toast.show(response.message, 2000);
        this.setState({isLoading: false});
        this.props.navigation.replace('PaymentFail');
      }
    });
  }

  okButtonClick() {
    this.setState({alertShow: false}, () => {
      // this.onPaymentSimple();
    });
  }

  cancelButtonClick() {
    this.setState({alertShow: false});
  }

  clearUpdateCart() {
    clearCart();
    DeviceEventEmitter.emit(CART_CHANGE);
    pageProps.orderSuccess();
  }

  round(value, decimals) {
    return Number(Math.round(value + 'e' + decimals) + 'e-' + decimals);
  }

  render() {
    var deliveryCharges =
      pageProps.settingData?.minimumOrder > pageProps.amountTotal
        ? pageProps.settingData.deliveryCharge
        : 0;
    return (
      <MasterView>
        <Header
          title="Complete Payment"
          headerTitle={styles.headerTitle}
          leftAction={LeftActionType.back}
          navigation={this.props.navigation}
        />
        {this.state.isLoading ? (
          <View
            style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <AppText
              style={{
                alignSelf: 'center',
                position: 'absolute',
                top: Dimensions.get('window').height * 0.5,
              }}>
              Working On Payment Process
            </AppText>
            <Progressbar color={PRIMARY_COLOR} size="small" />
          </View>
        ) : (
          <ScrollView style={styles.container}>
            <View style={styles.paymentContainer}>
              <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.header}>
                Order Summary:{' '}
              </AppText>

              {pageProps.isNiflr ? (
                <View style={styles.paymentInfo}>
                  <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.label}>
                    Mode :
                  </AppText>

                  <AppText fontType={SF_PRO_DISPLAY} style={styles.text}>
                    Recharge Wallet
                  </AppText>
                </View>
              ) : (
                <View style={styles.paymentInfo}>
                  <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.label}>
                    Order ID:
                  </AppText>
                  <AppText fontType={SF_PRO_DISPLAY} style={styles.text}>
                    {pageProps.orderDetail.id ||
                      pageProps.orderDetail.refServiceOrderId}
                  </AppText>
                </View>
              )}

              {/* {pageProps.orderDetail.type ? <View style={styles.paymentInfo}>
                            <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.label}>Type:</AppText>
                            <AppText fontType={SF_PRO_DISPLAY} style={styles.text}>{orderType[pageProps.orderDetail.type].title}</AppText>
                        </View> : null
                       }
                        <View style={styles.paymentInfo}>
                            <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.label}>Total Amount:</AppText>
                            <AppText fontType={SF_PRO_DISPLAY} style={styles.text}>₹ { Math.round(pageProps.amountTotal) }</AppText> 
                            {/* pageProps.orderDetail.amount || */}
              {/* </View> 
                         <View style={styles.paymentInfo}>
                            <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.label}>Delievery Charges:</AppText>
                            <AppText fontType={SF_PRO_DISPLAY} style={styles.text}>₹ {pageProps.orderDetail.cartrequest ? pageProps.orderDetail.cartrequest.deliveryCharges : 0}</AppText>
                        </View> */}
              <View style={styles.paymentInfo}>
                <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.label}>
                  Amount:
                </AppText>
                <AppText fontType={SF_PRO_DISPLAY} style={styles.text}>
                  {/* ₹ {Math.round(pageProps.amountTotal)} */}₹{' '}
                  {this.round(pageProps.amountTotal, 2)}
                </AppText>
                {/* pageProps.orderDetail.amountTotal || */}
              </View>
              <View style={styles.paymentInfo}>
                <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.label}>
                  Delivery Address:
                </AppText>
                <AppText
                  fontType={SF_PRO_DISPLAY}
                  style={[styles.text, {flex: 1}]}>
                  {this.state.user.addressWing}, {this.state.user.addressFlat},{' '}
                  {this.state.user.communityId
                    ? this.state.user.communityId.name
                    : ''}
                </AppText>
              </View>
              {/* <View style={styles.divider}/> */}
              {/* <AppText style={styles.secureText}>Safe and secure payments. 100% Authentic products.</AppText> */}
            </View>
            <View style={{marginHorizontal: 16}}>
              <AppText style={styles.secureText}>
                Safe and secure payments
              </AppText>
              <TouchableOpacity
                style={[styles.paymentBtn, {borderTopWidth: 1.5}]}
                onPress={() => this.makePaymentRazor(PaymentType.card)}>
                <View style={styles.imageContainer}>
                  <Image
                    source={require('../../../assets/credit-card.png')}
                    resizeMode={'contain'}
                    style={{width: 35, height: 35}}
                  />
                </View>
                <View style={styles.paymentBtnText}>
                  <Text style={styles.paymentText1}>Card</Text>
                  <Text style={styles.paymentText2}>
                    Visa, MasterCard, RuPay & more
                  </Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.paymentBtn}
                onPress={() => {
                  this.makePaymentRazor(PaymentType.netbanking);
                }}>
                <View style={styles.imageContainer}>
                  <Image
                    source={require('../../../assets/net-banking.png')}
                    resizeMode={'contain'}
                    style={{width: 35, height: 35}}
                  />
                </View>
                <View style={styles.paymentBtnText}>
                  <Text style={styles.paymentText1}>Netbanking</Text>
                  <Text style={styles.paymentText2}>All Indian Banks</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.paymentBtn}
                onPress={() => {
                  this.makePaymentRazor(PaymentType.upi);
                }}>
                <View style={styles.imageContainer}>
                  <Image
                    source={require('../../../assets/bhim-upi.png')}
                    resizeMode={'contain'}
                    style={{width: 35, height: 35}}
                  />
                </View>
                <View style={styles.paymentBtnText}>
                  <Text style={styles.paymentText1}>UPI</Text>
                  <Text style={styles.paymentText2}>
                    Instant payment using UPI App
                  </Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.paymentBtn}
                onPress={() => this.makePaymentRazor(PaymentType.wallet)}>
                <View style={styles.imageContainer}>
                  <Image
                    source={require('../../../assets/wallet.png')}
                    resizeMode={'contain'}
                    style={{width: 35, height: 35}}
                  />
                </View>
                <View style={styles.paymentBtnText}>
                  <Text style={styles.paymentText1}>WALLET</Text>
                  <Text style={styles.paymentText2}>PhonePe & More</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.paymentBtn}
                onPress={() => this.makePaymentRazor(PaymentType.paylater)}>
                <View style={styles.imageContainer}>
                  <Image
                    source={require('../../../assets/pay-later.png')}
                    resizeMode={'contain'}
                    style={{width: 35, height: 35}}
                  />
                </View>
                <View style={styles.paymentBtnText}>
                  <Text style={styles.paymentText1}>Pay Later</Text>
                  <Text style={styles.paymentText2}>
                    Pay using Simpl-Pay Later
                  </Text>
                </View>
              </TouchableOpacity>

              {pageProps.isNiflr !== true && (
                <TouchableOpacity
                  style={styles.paymentBtn}
                  onPress={() => this.dmWallet(PaymentType.paylater)}>
                  <View style={styles.imageContainer}>
                    <AppIcon
                      iconType={IconType.materialCommunityIcons}
                      name="wallet-outline"
                      color={'#4CAD90'}
                      size={35}
                    />
                  </View>
                  <View style={styles.paymentBtnText}>
                    <Text style={styles.paymentText1}>DM Wallet</Text>
                    <Text style={styles.paymentText2}>Pay using DM Wallet</Text>
                  </View>
                  {this.state.walletBalance <= 0 ? (
                    <Text style={styles.dmWalletRed}>
                      Rs {this.state.walletBalance}
                    </Text>
                  ) : (
                    <Text style={styles.dmWalletGreen}>
                      Rs {this.state.walletBalance}
                    </Text>
                  )}
                </TouchableOpacity>
              )}
            </View>
            {/* {
                    this.state.user.simpl && this.state.user.simpl.isApproved && this.state.user.simpl.token ? 
                    <AppButton text="Pay using Simpl- Pay Later" style={styles.btnOnlinePay} textStyle={styles.payOnline} onPress={this.makeSimplPayment} disable={this.state.isLoading}/> :
                    (!this.state.showSimplLink && 
                    <AppButton text="LINK SIMPL PAY LATER" style={styles.btnOnlinePay} textStyle={styles.payOnline} onPress={()=>this.linkSimplePay()} disable={this.state.isLoading}/>)
                    } */}

            {/* <AppButton text="PAY ONLINE" style={styles.btnOnlinePay} textStyle={styles.payOnline} onPress={this.makePaymentRazor}/> */}
            {/* <AppButton text="PAY USING CARD" style={styles.btnOnlinePay} textStyle={styles.payOnline} onPress={() => this.makePaymentRazor(PaymentType.card)} disable={this.state.isLoading}/>
                    <AppButton text="PAY USING NETBANKING" style={styles.btnOnlinePay} textStyle={styles.payOnline} onPress={() => this.makePaymentRazor(PaymentType.netbanking)} disable={this.state.isLoading}/>
                    <AppButton text="PAY USING UPI" style={styles.btnOnlinePay} textStyle={styles.payOnline} onPress={() => this.makePaymentRazor(PaymentType.upi)} disable={this.state.isLoading}/>
                    <AppButton text="PAY USING WALLET" style={styles.btnOnlinePay} textStyle={styles.payOnline} onPress={() => this.makePaymentRazor(PaymentType.wallet)} disable={this.state.isLoading}/> */}
          </ScrollView>
        )}
        <Toast
          ref={(toast) => (this.toast = toast)}
          style={{backgroundColor: 'green'}}
          textStyle={{color: 'white', fontFamily: SF_PRO_DISPLAY}}
          positionValue={60}
          fadeInDuration={750}
          fadeOutDuration={1000}
        />
        {/* <AppProgressModal isShow={this.state.isLoading} /> */}
        <CustomAlert
          isShow={this.state.alertShow}
          title="Confirm the payment"
          cancelButton="No"
          okButton="Yes"
          okButtonClick={this.okButtonClick.bind(this)}
          cancelButtonClick={this.cancelButtonClick.bind(this)}
        />
      </MasterView>
    );
  }
}
