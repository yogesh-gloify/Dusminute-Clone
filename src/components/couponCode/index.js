import React, {Component} from 'react';
import {View, FlatList, Alert} from 'react-native';
import {
  MasterView,
  Header,
  AppText,
  LeftActionType,
  AppTextInput,
  AppButton,
  CardView,
  logEvent,
  ANALYTICS,
  Progressbar,
  AppProgressModal,
} from '../shared';
import styles from './style';
import {
  SF_PRO_DISPLAY_MEDIUM,
  HORIZONTALMARGIN,
  SF_PRO_DISPLAY,
  PRIMARY_COLOR,
} from '../shared/AppTheme';
import Service from '../../utilities/Service';
import Toast, {DURATION} from 'react-native-easy-toast';

var pageProps = {};
export default class CouponCode extends Component {
  constructor(props) {
    pageProps = props.route.params || {};
    super(props);
    this.state = {
      couponName: '',
      couponItem: [],
      isLoading: true,
      couponErrormessage: '',
      isProgress: false,
    };
    this.changeText = this.changeText.bind(this);
    this.onApply = this.onApply.bind(this);
    console.log('pagePropscoppp', pageProps);
  }

  componentDidMount() {
    logEvent(ANALYTICS.CouponCodeList, ANALYTICS.CouponCodeList);
    var cartItemList = Object.entries(pageProps.cartItem.items);

    console.log('cartItemList', cartItemList[0][1].subProduct);
    if (cartItemList[0][1].service) {
      var cartValue = 0;
      var serviceCartItem = null;
      serviceCartItem = this.state.cartItem;
      cartItemList.map((srv) => {
        cartValue += pageProps.cartValue;
      });
      this.getServiceCouponList();
    } else if (cartItemList[0][1].subProduct) {
      this.getSubScribeCoupons();
    } else {
      this.getCouponList();
    }
  }

  getSubScribeCoupons() {
    var cartValue = pageProps.cartValue;
    var cart = pageProps.cartItem;
    console.log('cartValuessss', cartValue, cart);
    var marketPlace = false;

    if (pageProps.place === 'market') {
      marketPlace = true;
    }
    console.log('mark#', this.state.marketPlace);
    Service.getSubscriptionCouponList({cartValue, cart}).then((response) => {
      console.log('coupnnnnsss', response);
      if (response.success) {
        var couponItem = response.data;
        this.setState({couponItem, isLoading: false});
      } else {
        this.setState({isLoading: false});
      }
    });
  }

  getCouponList() {
    var cartValue = pageProps.cartValue;
    var marketPlace = false;

    if (pageProps.place === 'market') {
      marketPlace = true;
    }
    console.log('mark#', this.state.marketPlace);
    Service.getCouponList({cartValue, marketPlace}).then((response) => {
      console.log('coupnnnnsss', response);
      if (response.success) {
        var couponItem = response.data;
        this.setState({couponItem, isLoading: false});
      } else {
        this.setState({isLoading: false});
      }
    });
  }

  getServiceCouponList() {
    var cartValue = pageProps.cartValue;
    var cart = pageProps.cartItem;
    Service.getServiceCouponList({cart, cartValue}).then((response) => {
      console.log('coupnnnnsssSERRR', response);
      if (response.success) {
        var couponItem = response.data;
        this.setState({couponItem, isLoading: false});
      } else {
        this.setState({isLoading: false});
      }
    });
  }

  changeText(text) {
    console.log('customcouponnnn', text);
    this.setState({couponName: text});
  }

  onApply(item) {
    if (item.minimumValue && pageProps.cartValue < item.minimumValue) {
      this.toast.show(
        `Add more items worth Rs ${item.minimumValue} to your cart to avail this coupon`,
        2000,
      );
      return;
    }

    // if (this.state.couponName) {
    //   console.log('adasdas', this.state.couponName);
    //   pageProps.onApplyCoupon(this.state.couponName, item);
    //   this.props.navigation.goBack();
    //   return;
    // }

    if (item.couponName && pageProps.onApplyCoupon) {
      console.log('enterediffff');
      pageProps.onApplyCoupon(item.couponName || this.state.couponName, item);
      this.props.navigation.goBack();
    } else if (pageProps.onApplyCoupon) {
      console.log('enteredelsee');
      var cartItemList = Object.entries(pageProps.cartItem.items);
      this.setState({couponErrormessage: ''}, () => {
        if (cartItemList[0][1].product) {
          this.productOrderCalculation(item);
        } else if (cartItemList[0][1].subProduct) {
          this.subProductOrderCalculation(item);
        } else {
          this.serviceOrdeCalculation(item);
        }
      });
    }
  }

  async serviceOrdeCalculation(item) {
    console.log('fireddddd', item);
    var cartItem = pageProps.cartItem;
    cartItem.couponName = this.state.couponName;

    var cart = {
      items: cartItem.items,
      amountTotal: cartItem.amountTotal.toString(),
      deliveryCharges: 0,
      couponDiscount: 0,
      couponName: this.state.couponName || null,
    };

    var items = {
      amountTotal: cartItem.amountTotal,
      serviceCouponName: this.state.couponName,
    };
    await Service.getCouponDiscountOfService(items).then(async (resCoupon) => {
      console.log('resCouponsss', resCoupon);
      if (resCoupon.success) {
        let couponIndex = this.state.couponItem.findIndex(
          (x) => x.couponName === this.state.couponName,
        );
        let isActiveCoupon = this.state.couponItem[couponIndex].isActive;
        if (isActiveCoupon) {
          this.setState({isProgress: false});
          pageProps.onApplyCoupon(this.state.couponName, item);
          this.props.navigation.goBack();
        } else {
          this.setState({isProgress: false});
          var couponErrormessage = 'Coupon is disabled';
          this.setState({couponErrormessage, isProgress: false});
        }
      } else {
        this.setState({isProgress: false});

        var couponErrormessage = resCoupon.message;
        this.setState({couponErrormessage, isProgress: false});
      }
    });
  }

  subProductOrderCalculation(item) {
    this.setState({isProgress: true});
    var cartItem = pageProps.cartItem;
    cartItem.couponName = this.state.couponName;
    var cart = cartItem;

    console.log('subProductOrderCalculation', cart);

    var params = {
      cart,
      cartValue: cartItem.amountTotal,
      couponName: this.state.couponName,
    };
    console.log('subscriptionCouponValidatePARAMS', params);
    Service.subscriptionCouponValidate({params}).then((response) => {
      console.log('subRresponsess', response);

      if (response.success) {
        this.setState({isProgress: false});
        pageProps.onApplyCoupon(this.state.couponName, item);
        this.props.navigation.goBack();
      } else {
        this.setState({isProgress: false});

        var couponErrormessage = response.message;
        this.setState({couponErrormessage, isProgress: false});
      }
    });
  }

  productOrderCalculation(item) {
    console.log('sdasdasd', this.state.couponName);
    var cartItem = pageProps.cartItem;
    cartItem.couponName = this.state.couponName;
    var cart = cartItem;
    Service.getOrderCalculation({cart}).then((response) => {
      if (response.success) {
        var couponMessage = response.data.couponMessage;
        if (couponMessage && couponMessage.success) {
          let couponIndex = this.state.couponItem.findIndex(
            (x) => x.couponName === this.state.couponName,
          );
          let isActiveCoupon = this.state.couponItem[couponIndex].isActive;
          if (isActiveCoupon) {
            this.setState({isProgress: false});
            pageProps.onApplyCoupon(this.state.couponName, item);
            this.props.navigation.goBack();
          } else {
            this.setState({isProgress: false});
            var couponErrormessage = 'Coupon is disabled';
            this.setState({couponErrormessage, isProgress: false});
          }
        } else {
          var couponErrormessage = couponMessage.message;
          this.setState({couponErrormessage, isProgress: false});
        }
      } else {
        this.setState({isProgress: false});
      }
    });
  }

  couponRenderItem(item, index) {
    var active = item.isActive;
    active = active
      ? item.userType == 'reffer' && item.usedLimit == 0
        ? false
        : true
      : false;
    return (
      <CardView style={styles.cardview}>
        <View style={[styles.itemContainer, {opacity: active ? 1 : 0.6}]}>
          <View style={styles.codeContainer}>
            <View>
              <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.codeTxt}>
                {item.couponName}
              </AppText>
            </View>
            <AppButton
              style={styles.btnListApply}
              text="APPLY"
              textStyle={styles.btnListApplyTxt}
              onPress={() => this.onApply(item)}
              disable={!active}
            />
          </View>
          <AppText fontType={SF_PRO_DISPLAY} style={styles.codeTitle}>
            {item.description}
          </AppText>
          {item.notes ? (
            <>
              <View style={styles.divider} />
              <AppText fontType={SF_PRO_DISPLAY} style={styles.codeDetail}>
                {item.notes}
              </AppText>
            </>
          ) : null}
        </View>
        <View style={styles.divider2} />
      </CardView>
    );
  }

  render() {
    return (
      <MasterView>
        <Header
          title="Apply Coupon"
          headerTitle={styles.headerTitle}
          leftAction={LeftActionType.back}
          navigation={this.props.navigation}
        />
        <View style={styles.container}>
          <View style={styles.inputContainer}>
            <AppTextInput
              removeLeftSpace={true}
              placeholderTextColor="#DEDEDE"
              placeholder="Enter Coupon Code"
              fontFamily={SF_PRO_DISPLAY_MEDIUM}
              fontSize={16}
              style={styles.input}
              onChangeText={this.changeText}
            />
            <AppButton
              text="Apply"
              style={styles.btnApply}
              textStyle={styles.btnText}
              // onPress={this.onApply}
              onPress={this.onApply}
            />
            <AppText style={styles.couponError} fontType={SF_PRO_DISPLAY}>
              {this.state.couponErrormessage}
            </AppText>
          </View>
          <View style={styles.couponItemContainer}>
            {this.state.isLoading ? (
              <View style={styles.progrssBar}>
                <Progressbar color={PRIMARY_COLOR} size="small" />
              </View>
            ) : (
              <FlatList
                contentContainerStyle={{paddingBottom: 24}}
                data={this.state.couponItem}
                showsHorizontalScrollIndicator={false}
                renderItem={({item, index}) =>
                  this.couponRenderItem(item, index)
                }
                keyExtractor={(item) => item._id.toString()}
              />
            )}
          </View>
        </View>
        <AppProgressModal isShow={this.state.isProgress} />
        <Toast
          ref={(toast) => (this.toast = toast)}
          style={{backgroundColor: 'green'}}
          textStyle={{color: 'white', fontFamily: SF_PRO_DISPLAY}}
          positionValue={60}
          fadeInDuration={750}
          fadeOutDuration={1000}
        />
      </MasterView>
    );
  }
}
