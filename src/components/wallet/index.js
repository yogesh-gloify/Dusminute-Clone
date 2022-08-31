import React, {Component} from 'react';
import {
  Image,
  TouchableOpacity,
  View,
  Alert,
  ScrollView,
  Platform,
} from 'react-native';
import Popover from 'react-native-popover-view';
import {
  MasterView,
  AppText,
  Header,
  AppTextInput,
  AppButton,
  AppAlertDialog,
  logEvent,
  ANALYTICS,
  AppProgressModal,
  Progressbar,
} from '../../components/shared';
import {
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY,
  SF_PRO_DISPLAY_SEMIBOLD,
  HORIZONTALMARGIN,
  SF_PRO_DISPLAY_MEDIUM,
  SECONDRY_COLOR,
  PRODUC_COLOR,
  PRIMARY_COLOR,
  TOUCHABLE_ACTIVE_OPACITY,
  POSITIVE_COLOR,
  NEGATIVE_COLOR,
  DARK_COLOR,
  DIVIDER_COLOR,
} from '../shared/AppTheme';
import Rupee from '../../images/icons/rupee.svg';
import WalletIcon from '../../images/icons/wallet.svg';
import LoyaltyIcon from '../../images/icons/loyalty.svg';
import IIcon from '../../images/icons/ibutton.svg';

import styles from './style';
import Service from '../../utilities/Service';
import {RecentTransaction} from './recents';

import RecentTransactionView from './RecentTransactionView';
import LoyalityTrans from './LoyalityTrans';

import {
  getUser,
  setBanner,
  setCart,
  setDeliverable,
} from '../../utilities/AppStorage';

var pageProps = {};

var redirectToCart;
var directCheckoutRegularOrder;
export default class Wallet extends Component {
  constructor(props) {
    super(props);
    pageProps = props.route.params;

    this.state = {
      rechargeAmount: pageProps.rechargeAmount || 0,
      walletBalance: pageProps.walletBalance || 0,
      loyalityCash: 0,
      loyaltyActive: false,
      user: {},
      isLoading: true,
      transactionsType: 1,
      page: 1,
      loyalityTransactions: [],
      directCheckoutRegularOrder: false,
      redirectToCart: false,
    };
    this.onRechargeAmount = this.onRechargeAmount.bind(this);
    console.log('WALLETCARTTT', pageProps);

    // pageProps.redirectToCart == false ||
    //             (pageProps.directCheckoutRegularOrder
  }

  componentDidMount() {
    logEvent(ANALYTICS.Wallet, ANALYTICS.Wallet);
    this.getUserWallet();
    getUser().then((dbuser) => {
      if (dbuser != null) {
        var user = JSON.parse(dbuser);
        this.setState({
          user: user,
        });
      }
    });
    this.focustPageListner = this.props.navigation.addListener('focus', () => {
      this.setState({rechargeAmount: pageProps.rechargeAmount || 0});
      this.getUserWallet();
      this.getUserLoyalityCash();
      this.getLoyalityTransacations();
    });

    if (pageProps.redirectToCart == false) {
      redirectToCart = false;
    } else if (pageProps.redirectToCart == true) {
      redirectToCart = true;
    } else {
      redirectToCart = false;
    }

    if (pageProps.directCheckoutRegularOrder == false) {
      directCheckoutRegularOrder = false;
    } else if (pageProps.directCheckoutRegularOrder == true) {
      directCheckoutRegularOrder = true;
    } else {
      directCheckoutRegularOrder = false;
    }

    this.setState({directCheckoutRegularOrder, redirectToCart});
  }

  onChangeText(text, field) {
    this.setState({[field]: text});
  }

  onOrderPlaceSuccess() {
    this.setState({rechargeAmount: 0});
  }

  onRechargeAmount() {
    if (this.state.rechargeAmount > 0) {
      this.setState({isLoading: false}, () => {
        this.props.navigation.push('Payment', {
          user: this.state.user,
          orderSuccess: this.onOrderPlaceSuccess.bind(this),
          amountTotal: this.state.rechargeAmount,
          isNiflr: true,
          isSubscribe: pageProps.redirectToCart || false,
          isDirectCheckout: pageProps.directCheckoutRegularOrder || false,
          orderDetail: pageProps.orderDetail || [],
        });
      });
    } else {
      Alert.alert('Invalid Amount', `Please enter a number greater than 0`, [
        {text: 'Close', onPress: () => this.setState({rechargeAmount: 0})},
      ]);
    }
  }
  getUserWallet() {
    Service.getUserWallet().then((response) => {
      if (response.success) {
        this.setState({walletBalance: response.data, isLoading: false});
      }
    });
  }

  getUserLoyalityCash() {
    Service.getUserLoyalityCash().then((response) => {
      console.log('loyltycashhh', response);
      if (response.success) {
        this.setState({
          loyalityCash: response.data.loyalty_cash,
          loyaltyActive: response.data.loyaltyActive,
          isLoading: false,
        });
      }
    });
  }

  getLoyalityTransacations() {
    this.setState({isLoading: true});
    Service.listLoyaltyPoints().then((response) => {
      console.log('responsetrannsssloyyy', response);
      if (response.success) {
        this.setState({loyalityTransactions: response.data, isLoading: false});
      }
    });
  }

  getColorByValue(value) {
    let color;

    if (value > 0) color = '#4CAD90';
    else if (value < 0) color = NEGATIVE_COLOR;
    else if (value === 0) color = DARK_COLOR;

    return color;
  }

  render() {
    let amountTags = [
      {id: 1, amount: 500},
      {id: 2, amount: 1000},
      {id: 3, amount: 2000},
      {id: 4, amount: 2500},
    ];

    const amountTagsList = amountTags.map((item) => {
      return (
        <TouchableOpacity
          style={styles.amountTagContainer}
          onPress={() => this.setState({rechargeAmount: item.amount})}>
          <AppText fontType={SF_PRO_DISPLAY} style={[styles.amountTag]}>
            &#x20B9; {item.amount}
          </AppText>
        </TouchableOpacity>
      );
    });

    const amountColor = this.getColorByValue(this.state.walletBalance);

    {
      console.log(this.state.rechargeAmount);
    }
    if (this.state.isLoading) {
      return (
        <MasterView>
          <View style={[styles.progrssBar, {marginTop: '100%'}]}>
            <Progressbar color={PRIMARY_COLOR} size="small" />
          </View>
        </MasterView>
      );
    }

    return (
      <MasterView>
        <Header
          title="My Wallet"
          headerTitle={[styles.headerTitle]}
          navigation={this.props.navigation}
          val={'wallet'}
        />
        <ScrollView
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}>
          <View>
            <View style={[styles.container]}></View>
            <View style={{flexDirection: 'row'}}>
              <View style={[styles.container2, {width: '49%'}]}>
                <View style={{flexDirection: 'row'}}>
                  <AppText fontType={SF_PRO_DISPLAY} style={[styles.fontTitle]}>
                    Wallet Balance{' '}
                  </AppText>
                  <View style={{top: 3, marginLeft: 15}}>
                    <WalletIcon />
                  </View>
                </View>
                <AppText
                  fontType={SF_PRO_DISPLAY_BOLD}
                  style={[styles.fontMain, {color: amountColor}]}>
                  &#x20B9; {this.state.walletBalance}
                </AppText>
              </View>
              <View
                style={[styles.container, {paddingHorizontal: '2%'}]}></View>
              <View style={[styles.container2, {width: '49%'}]}>
                <View style={{flexDirection: 'row'}}>
                  <AppText fontType={SF_PRO_DISPLAY} style={[styles.fontTitle]}>
                    Loyalty Cash{' '}
                  </AppText>
                  <View style={{top: -5, marginLeft: 15}}>
                    <LoyaltyIcon width={25} />
                  </View>
                </View>

                {this.state.loyaltyActive && (
                  <View style={{flexDirection: 'row'}}>
                    <AppText
                      fontType={SF_PRO_DISPLAY_BOLD}
                      style={[
                        styles.fontMain,
                        {color: amountColor, marginTop: -5},
                      ]}>
                      &#x20B9; {this.state.loyalityCash.toFixed(2)}
                    </AppText>
                    <Popover
                      backgroundStyle={{opacity: 0}}
                      popoverStyle={{
                        backgroundColor: '#4b5c6b',
                        padding: 10,
                        borderRadius: 10,
                      }}
                      from={
                        <TouchableOpacity>
                          <IIcon
                            width={18}
                            style={{
                              marginTop: Platform.OS === 'ios' ? -15 : -13,
                              marginLeft: 5,
                            }}
                          />
                        </TouchableOpacity>
                      }>
                      <AppText style={{color: 'white', fontSize: 15}}>
                        Earn loyalty cash with every rupees spent on Dusminute
                        store & app purchases
                      </AppText>
                    </Popover>
                  </View>
                )}

                {this.state.loyaltyActive & (this.state.loyalityCash <= 0) ? (
                  <TouchableOpacity
                    onPress={() =>
                      this.props.navigation.navigate('ClaimLoyalty', {
                        user: this.state.user,
                        screen: 'wallet',
                      })
                    }>
                    <AppText
                      fontType={SF_PRO_DISPLAY}
                      style={[
                        styles.message,
                        {textDecorationLine: 'underline'},
                      ]}>
                      Can’t see your points ?{' '}
                      <AppText
                        fontType={SF_PRO_DISPLAY}
                        style={[
                          styles.message,
                          {textDecorationLine: 'underline'},
                        ]}>
                        Claim here{' '}
                      </AppText>
                    </AppText>
                  </TouchableOpacity>
                ) : null}
                {!this.state.loyaltyActive && (
                  <AppText
                    fontType={SF_PRO_DISPLAY}
                    style={[styles.message, {fontSize: 17, marginTop: -3}]}>
                    Coming soon{' '}
                  </AppText>
                )}
              </View>
            </View>

            <View style={styles.container}></View>
            <View style={[styles.container2, {marginTop: 10}]}>
              <AppText
                fontType={SF_PRO_DISPLAY}
                style={[styles.addAmountTitle]}>
                Add Amount{' '}
              </AppText>

              <AppTextInput
                editable={
                  this.state.directCheckoutRegularOrder == false &&
                  this.state.redirectToCart == false
                }
                selectTextOnFocus={
                  this.state.directCheckoutRegularOrder == false &&
                  this.state.redirectToCart == false
                }
                style={[
                  styles.input,
                  styles.firstInput,
                  {
                    backgroundColor:
                      this.state.directCheckoutRegularOrder == true ||
                      this.state.redirectToCart == true
                        ? DIVIDER_COLOR
                        : 'white',
                  },
                ]}
                fontSize={20}
                leftIconUri={<Rupee height={12} width={12} />}
                // placeholder={this.state.rechargeAmount.toString() || '0'}
                value={this.state.rechargeAmount.toString() || 0}
                keyboardType="number-pad"
                onChangeText={(text) =>
                  this.onChangeText(text, 'rechargeAmount')
                }
              />
              {/* <AppText
            fontType={SF_PRO_DISPLAY}
            style={[styles.fontSub, styles.headSub]}>
            Keep a minimum balance of ₹ 300 for uninterrupted experience
          </AppText> */}
              {console.log(
                'statusss',
                this.state.directCheckoutRegularOrder,
                this.state.redirectToCart,
              )}
              {this.state.directCheckoutRegularOrder == false &&
              this.state.redirectToCart == false ? (
                <>
                  <AppText
                    fontType={SF_PRO_DISPLAY}
                    style={[
                      styles.addAmountTitle,
                      {marginTop: 20, marginBottom: 10, fontWeight: 'normal'},
                    ]}>
                    Quick amount
                  </AppText>
                  <View
                    style={{
                      marginTop: 5,
                      flexDirection: 'row',
                      marginBottom: 5,
                    }}>
                    {amountTagsList}
                  </View>
                </>
              ) : null}
              <AppButton
                style={styles.button}
                text="Add Money"
                textStyle={styles.createAccount}
                onPress={this.onRechargeAmount}
              />
            </View>
          </View>
          <View style={{flexDirection: 'row', width: '100%'}}>
            <View
              style={[
                styles.container,
                {
                  height: 50,
                  justifyContent: 'center',
                  borderBottomColor:
                    this.state.transactionsType == 1 ? SECONDRY_COLOR : null,
                  borderBottomWidth: this.state.transactionsType == 1 ? 3 : 0,
                  width: '50%',
                },
              ]}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-around',
                }}>
                <AppText
                  onPress={() =>
                    this.setState({
                      transactionsType: 1,
                    })
                  }
                  fontType={SF_PRO_DISPLAY_SEMIBOLD}
                  style={styles.fontSub}>
                  Wallet Log
                </AppText>
              </View>
            </View>
            <View
              style={[
                styles.container,
                {
                  height: 50,
                  justifyContent: 'center',
                  borderBottomColor:
                    this.state.transactionsType == 2 ? SECONDRY_COLOR : null,
                  borderBottomWidth: this.state.transactionsType == 2 ? 3 : 0,
                  width: '50%',
                },
              ]}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-around',
                  marginTop: 10,
                }}>
                <AppText
                  onPress={() =>
                    this.setState({
                      transactionsType: 2,
                    })
                  }
                  fontType={SF_PRO_DISPLAY_SEMIBOLD}
                  style={styles.fontSub}>
                  Loyalty Cash Log
                </AppText>
                <Popover
                  backgroundStyle={{opacity: 0}}
                  popoverStyle={{
                    backgroundColor: '#4b5c6b',
                    padding: 10,
                    borderRadius: 10,
                  }}
                  from={
                    <TouchableOpacity>
                      <IIcon
                        width={18}
                        style={{
                          marginTop: Platform.OS === 'ios' ? -14 : -13,
                          marginLeft: 2,
                        }}
                      />
                    </TouchableOpacity>
                  }>
                  <AppText style={{color: 'white', fontSize: 15}}>
                    Points may take upto 24 hrs to reflect. 100 points= Rs.25
                    loyalty cash
                  </AppText>
                </Popover>
              </View>
            </View>
          </View>
          <View style={{flex: 1}}>
            {this.state.transactionsType == 1 ? (
              <RecentTransactionView />
            ) : (
              <LoyalityTrans />
            )}
          </View>
        </ScrollView>
      </MasterView>
    );
  }
}
