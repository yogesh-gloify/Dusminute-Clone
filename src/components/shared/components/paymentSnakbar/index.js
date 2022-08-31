import React, {Component} from 'react';
import {View, TouchableOpacity, DeviceEventEmitter, Alert} from 'react-native';
import styles from './style';
import {AppIcon, AppText, IconType, priceFormat} from '../../../shared';
import {
  SF_PRO_DISPLAY_MEDIUM,
  SF_PRO_DISPLAY,
  TOUCHABLE_ACTIVE_OPACITY,
} from '../../AppTheme';
import {getCart} from '../../../../utilities/AppStorage';
import {CART_CHANGE} from '../../SharedType';
import Toast, {DURATION} from 'react-native-easy-toast';

var pageProps = {};
var disableOpacity = 0.5;
export default class PaymentSnakbar extends Component {
  constructor(props) {
    super(props);
    pageProps = props || {};
    console.log('paymentsnackk', pageProps);
    this.state = {
      outNo: pageProps.outNo || [],
      countTotal: 0,
      amountTotal: props.amountTotal || 0,
      outOfStockProductTotal: props.outOfStockProductTotal || 0,
      discountTotal: pageProps.discountTotal || 0,
      deliveryCharges: pageProps.deliveryCharges || 0,
      isPaying: true,
      isDisable: pageProps.isDisable,
      settingData: pageProps.settingData,
      isService: false,
    };
  }

  componentDidMount() {
    this.getCartDetail();
    this.changeCartEvent = DeviceEventEmitter.addListener(
      CART_CHANGE,
      this.onCartChange.bind(this),
    );
  }
  componentDidUpdate(prevProps) {
    if (this.props.outNo !== prevProps.outNo) {
      this.setState({
        outNo: this.props.outNo,
      });
    }
  }
  componentWillUnmount() {
    if (this.changeCartEvent) this.changeCartEvent.remove();
  }

  static getDerivedStateFromProps(props, state) {
    if (props.deliveryCharges != state.deliveryCharges) {
      return {deliveryCharges: props.deliveryCharges};
    } else if (props.discountTotal != state.discountTotal) {
      return {discountTotal: props.discountTotal};
    } else if (props.outOfStockProductTotal != state.outOfStockProductTotal) {
      return {outOfStockProductTotal: props.outOfStockProductTotal};
    } else if (props.isDisable != state.isDisable || props.isDisable == false) {
      return {isDisable: props.isDisable};
    } else if (props.settingData != state.settingData) {
      return {settingData: props.settingData};
    }
    return null;
  }

  onCartChange() {
    this.getCartDetail();
  }

  getCartDetail() {
    getCart().then((dbCard) => {
      if (dbCard != null) {
        var cartItem = JSON.parse(dbCard);
        if (cartItem.items && Object.keys(cartItem.items).length > 0) {
          var cartItemLIst = Object.entries(cartItem.items);
          var countTotal = 0;
          var amountTotal = 0;
          if (cartItemLIst[0][1].product) {
            cartItemLIst.map((prd) => {
              var isArray = Array.isArray(prd[1].product.unitSellQuantity);
              var selectedQty = prd[1].product.selectedQtyIndex || 0;
              countTotal += prd[1].count;
              // amountTotal += (prd[1].product.priceDiscounted || prd[1].product.price) * prd[1].count;
              amountTotal += !prd[1].product.isFraction
                ? (prd[1].product.priceDiscounted || prd[1].product.price) *
                  prd[1].count
                : isArray
                ? priceFormat(
                    prd[1].product.unitSellQuantity[selectedQty] *
                      prd[1].product.priceDiscounted,
                  ) * prd[1].count
                : priceFormat(
                    prd[1].product.unitSellQuantity *
                      prd[1].product.priceDiscounted,
                  ) * prd[1].count;
            });
            this.setState({countTotal, amountTotal});
          } else if (cartItemLIst[0][1].service) {
            cartItemLIst.map((srv) => {
              countTotal += srv[1].count;
              amountTotal += srv[1].service.totalAmount;
            });

            this.setState({countTotal, amountTotal, isService: true});
          }
          // else if (cartItemLIst[0][1].subProduct) {
          //   cartItemLIst.map((sub) => {
          //     countTotal += sub[1].count;
          //     amountTotal += sub[1].subProduct.totalAmount;
          //   });
          //   this.setState({countTotal, amountTotal, isService: false});
          // }
        } else {
          this.setState({countTotal: 0, amountTotal: 0});
        }
      } else {
        this.setState({countTotal: 0, amountTotal: 0});
      }
    });
  }

  // goCart(){
  //     this.props.navigation.push("Cart");
  // }

  onPayPress() {
    // var cartTotal = Math.round(
    //   this.state.amountTotal +
    //     this.state.deliveryCharges -
    //     this.state.discountTotal -
    //     this.state.outOfStockProductTotal,
    // );
    var cartTotal = Math.round(this.state.amountTotal);
    var isPaying;
    if (this.state.isService) {
      isPaying = false;
    } else {
      isPaying =
        this.state.settingData.minimumAmount >= 0 &&
        cartTotal < this.state.settingData.minimumAmount;
    }

    if (isPaying) {
      this.showMinimumAmountAler();
    } else {
      this.props.onPress();
    }
  }

  showMinimumAmountAler() {
    if (this.state.isService) {
      this.toast.show(`Minimum cart value should be Rs 149`, 2000);
    } else {
      console.log('sasdasdas');
      this.toast.show(
        `Minimum order should be Rs ${this.state.settingData.minimumAmount}`,
        2000,
      );
    }
  }

  render() {
    var cartTotal = Math.round(
      this.state.amountTotal +
        this.state.deliveryCharges -
        this.state.discountTotal -
        this.state.outOfStockProductTotal,
    );
    let totalOut = 0;
    console.log('COUNTTOTL', this.state.countTotal);

    this.state.outNo?.map((item) => (totalOut += item.count));
    return (
      <>
        {this.state.countTotal > 0 ? (
          <View
            style={[
              styles.snakbarContainer,
              {opacity: this.state.isDisable ? 0.65 : 1},
            ]}>
            <TouchableOpacity
              activeOpacity={1}
              style={[styles.snakbarView]}
              onPress={
                this.state.isDisable ? null : this.onPayPress.bind(this)
              }>
              <AppText
                fontType={SF_PRO_DISPLAY_MEDIUM}
                style={styles.scankText}>
                {this.state.countTotal - totalOut} items | ₹ {cartTotal}
              </AppText>
              <AppText fontType={SF_PRO_DISPLAY} style={styles.processPayText}>
                {cartTotal <= 0 ? 'Place order' : pageProps.message}
              </AppText>
              <AppIcon
                iconType={IconType.materialCommunityIcons}
                name={pageProps.icon}
                size={24}
                color="white"
              />
            </TouchableOpacity>
          </View>
        ) : null}
        <Toast
          ref={(toast) => (this.toast = toast)}
          style={{backgroundColor: 'green'}}
          textStyle={{color: 'white', fontFamily: SF_PRO_DISPLAY}}
          positionValue={60}
          fadeInDuration={750}
          fadeOutDuration={1000}
        />
      </>
    );
  }
}
