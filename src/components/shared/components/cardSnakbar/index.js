import React, {Component} from 'react';
import {View, TouchableOpacity, DeviceEventEmitter} from 'react-native';
import styles from './style';
import {
  AppIcon,
  AppText,
  TOUCHABLE_ACTIVE_OPACITY,
  IconType,
  priceFormat,
} from '../../../shared';
import {SF_PRO_DISPLAY_MEDIUM, SF_PRO_DISPLAY} from '../../AppTheme';
import {getCart} from '../../../../utilities/AppStorage';
import {CART_CHANGE} from '../../SharedType';

var pageProps = {};
export default class CardSnakbar extends Component {
  constructor(props) {
    super(props);
    pageProps = props || {};
    console.log('pagePropssnackkkk', pageProps);
    this.state = {
      countTotal: 0,
      amountTotal: 0,
    };
  }

  componentDidMount() {
    this.getCartDetail();
    this.changeCartEvent = DeviceEventEmitter.addListener(
      CART_CHANGE,
      this.onCartChange.bind(this),
    );
  }

  componentWillUnmount() {
    if (this.changeCartEvent) this.changeCartEvent.remove();
  }

  onCartChange() {
    this.getCartDetail();
  }

  getCartDetail() {
    getCart().then((dbCard) => {
      if (dbCard != null) {
        var cartItem = JSON.parse(dbCard);
        if (Object.keys(cartItem.items).length > 0) {
          // product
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
          } else if (cartItemLIst[0][1].service) {
            cartItemLIst.map((srv) => {
              countTotal += srv[1].count;
              amountTotal += srv[1].service.totalAmount;
            });
          } else {
            cartItemLIst.map((sub) => {
              countTotal += sub[1].count;
              amountTotal += sub[1].subProduct.totalAmount;
            });
          }
          this.setState({countTotal, amountTotal});
        } else {
          // servie
          this.setState({countTotal: 0, amountTotal: 0});
          // var countTotal = cartItem.list.length;
          // var amountTotal = 0;
          // this.setState({ countTotal, amountTotal });
        }
      } else {
        this.setState({countTotal: 0, amountTotal: 0});
      }
    });
  }

  // goCart(){
  //     this.props.navigation.push("Cart");
  // }

  render() {
    return (
      <>
        {this.state.countTotal > 0 ? (
          <View style={styles.snakbarContainer}>
            <TouchableOpacity
              activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
              style={styles.snakbarView}
              onPress={pageProps.onPress}>
              <AppText
                fontType={SF_PRO_DISPLAY_MEDIUM}
                style={styles.scankText}>
                {this.state.countTotal} items | ₹{' '}
                {Math.round(this.state.amountTotal)}
              </AppText>
              <AppText fontType={SF_PRO_DISPLAY} style={styles.processPayText}>
                {pageProps.message}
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
      </>
    );
  }
}
