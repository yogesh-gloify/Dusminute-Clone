import moment from 'moment';
import React, {Component, createRef} from 'react';
import {
  DeviceEventEmitter,
  FlatList,
  Image,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  getCart,
  getDeliverable,
  getUser,
  setCart,
} from '../../../../utilities/AppStorage';
import Service from '../../../../utilities/Service';
import {AppButton, AppText, CardView} from '../../../shared';
import {AppActionSheet} from '../../AppActionSheet';
import {
  HORIZONTALMARGIN,
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY_MEDIUM,
} from '../../AppTheme';
import {OutOfStockAlert} from '../../OutOfStockAlert';
import {
  CART_CHANGE,
  convertGKG,
  convertKg,
  fromatDiscount,
  priceFormat,
} from '../../SharedType';
import styles from './style';

var pageProps = {};
var propss;
class GroceryRecommended extends Component {
  constructor(props) {
    super(props);
    this.state = {
      options: [],
      selectedPrd: {},
      cartItem: {},
      user: {},
      reRender: false,
      countTotal: 0,
      currentStoreId: {},
      outOfDeliverable: true,
      OutOfStock: false,
      isCheckingAvailable: false,
    };
    pageProps = props.cartItem;
    propss = props;
    this.actionSheetRef = createRef();
    this.closeSheet = this.closeSheet.bind(this);
    this.qtySelected = this.qtySelected.bind(this);
  }

  componentDidMount() {
    this.getUserData();
    this.getCartItem();
    this.changeCartEvent = DeviceEventEmitter.addListener(
      CART_CHANGE,
      this.onCartChange.bind(this),
    );
  }

  // componentWillUnmount() {
  //   if (this.changeCartEvent) this.changeCartEvent.remove();
  // }

  getUserData() {
    getUser().then((dbUser) => {
      if (dbUser != null) {
        var user = JSON.parse(dbUser);
        this.setState({user, currentStoreId: user.communityId._id});
        getDeliverable().then((response) => {
          var outDelivery = JSON.parse(response);
          this.setState({outOfDeliverable: true});
        });
      }
    });
  }

  onCartChange() {
    this.getCartItem();
  }

  getCartItem() {
    getCart().then((dbCart) => {
      if (dbCart != null) {
        var cartItem = JSON.parse(dbCart);
        this.setState({cartItem});
      } else {
        this.setState({cartItem: {}});
      }
    });
  }

  onDropDownPress(item, cartItem) {
    var options = [];
    if (Array.isArray(item.unitSellQuantity)) {
      item.unitSellQuantity.map((qty) => {
        options.push({
          type: convertGKG(qty),
          price: item.price * qty,
          priceDiscounted:
            item.priceDiscount > 0 ? item.priceDiscounted * qty : 0,
        });
      });
    } else {
      var qty = item.unitSellQuantity;
      options.push({
        type: convertGKG(qty),
        price: item.price * qty,
        priceDiscounted:
          item.priceDiscount > 0 ? item.priceDiscounted * qty : 0,
      });
    }

    if (cartItem) item.selectedQtyIndex = cartItem.selectedQtyIndex;

    this.setState({options, selectedPrd: item}, () => {
      this.actionSheetRef.current.setModalVisible();
    });
  }

  closeSheet() {
    this.actionSheetRef.current.hide();
  }

  qtySelected(index) {
    var cartItem = this.state.cartItem;
    var productList = this.state.productList;
    var selectedPrd = this.state.selectedPrd;
    var prdIndex = productList.findIndex((s) => s._id == selectedPrd._id);

    if (cartItem && cartItem.items) {
      if (cartItem.items[selectedPrd._id]) {
        cartItem.items[selectedPrd._id].selectedQtyIndex = index;
        setCart(cartItem);
      }
    }
    productList[prdIndex].selectedQtyIndex = index;
    this.setState({productList, cartItem});
    this.closeSheet();
  }

  async addToCart(item) {
    this.setState({isCheckingAvailable: true});
    var available = await this.checkAvailability(item);
    if (available) {
      var isArray = Array.isArray(item.unitSellQuantity);
      var selectedQty = item.selectedQtyIndex || 0;
      const count = 1;
      var countTotal = this.state.countTotal;
      countTotal += 1;
      var checkGKG = item.unit.replace(/\d+/g, '').trim().toLocaleLowerCase();
      var isGKG = checkGKG == 'g' || checkGKG == 'kg';
      var cartItem = {
        product: {
          ...item,
          totalAmount: !item.isFraction
            ? (item.priceDiscounted || item.price) * count
            : (isArray
                ? priceFormat(
                    item.unitSellQuantity[selectedQty] * item.priceDiscounted,
                  )
                : priceFormat(item.unitSellQuantity * item.priceDiscounted)) *
              count,
        },
        purchasedQuantity: !item.isFraction
          ? (isArray
              ? item.unitSellQuantity[item.selectedQtyIndex || 0]
              : item.unitSellQuantity) * count
          : count,
        count: count,
        frequency: 'daily',
        frequencyDays: [moment().format('dddd').toLocaleLowerCase()],
      };
      var cartValue = {
        orderType: 'oneTime',
        countTotal: countTotal,

        amountTotal: !item.isFraction
          ? (item.priceDiscounted || item.price) * count
          : (isArray
              ? priceFormat(
                  item.unitSellQuantity[selectedQty] * item.priceDiscounted,
                )
              : priceFormat(item.unitSellQuantity * item.priceDiscounted)) *
            count,
        amountTotalWeekly: 0,
        deliveries: 0,
        deliveryDates: [],
        deliveryCharges: 0,
        couponDiscount: 0,
        couponName: null,
      };
      getCart().then((dbCart) => {
        if (dbCart != null) {
          var cart = JSON.parse(dbCart);
          if (cart.items && Object.keys(cart.items).length > 0) {
            var cartEntries = Object.entries(cart.items);
            if (
              cartEntries[0][1].product
              //   &&
              //   cartEntries[0][1].product.isMarketPlace === undefined
            ) {
              //replace product to cart // check cart value [isProduct/isSevices]
              cart.items[item._id] = cartItem;

              this.setState(
                {cartItem: cart, isCheckingAvailable: false, countTotal},
                () => {
                  setCart(cart);
                  this.cartChange();
                },
              );
            } else {
              this.setState({
                alertVisible: true,
                replaceItem: item,
                isCheckingAvailable: false,
              });
            }
          } else {
            var cart = {
              ...cartValue,
              items: {
                [item._id]: cartItem,
              },
            };

            setCart(cart);
            this.setState({cartItem: cart, isCheckingAvailable: false}, () => {
              this.cartChange();
            });
          }
        } else {
          var cart = {
            ...cartValue,
            items: {
              [item._id]: cartItem,
            },
          };

          setCart(cart);

          this.setState({cartItem: cart, isCheckingAvailable: false}, () => {
            this.cartChange();
          });
        }
      });
    } else {
      this.setState({OutOfStock: true, isCheckingAvailable: false});
    }
  }

  async addSubItem(item, cartItem, isAdd) {
    var quantityAvailable = parseFloat(cartItem.product.quantity);
    var selectQty = item?.selectedQtyIndex || 0;
    var unitSell = item.unitSellQuantity[selectQty] || item.unitSellQuantity;
    if (!item.isFraction) {
      if (isAdd && cartItem.purchasedQuantity + 1 > quantityAvailable) {
        this.setState({quantityCheckModal: true});
        return;
      }
    } else {
      if (
        isAdd &&
        cartItem.purchasedQuantity +
          parseFloat(parseFloat(unitSell).toFixed(1)) >
          quantityAvailable
      ) {
        this.setState({quantityCheckModal: true});
        return;
      }
    }
    this.setState({isCheckingAvailable: true});

    var available = await this.checkAvailability(item);

    if (available) {
      var isArray = Array.isArray(item.unitSellQuantity);
      var selectedQty = item.selectedQtyIndex || 0;
      var count = cartItem.count;

      if (isAdd) {
        count += 1;
      } else {
        count -= 1;
      }

      var cartItem = this.state.cartItem;

      if (count > 0) {
        var checkGKG = item.unit.split(' ')[1].toLocaleLowerCase();
        var isGKG = checkGKG == 'g' || checkGKG == 'kg';
        cartItem.items[item._id].count = count;
        cartItem.items[item._id].purchasedQuantity = isGKG
          ? item.isFraction
            ? convertKg(item.unit) * count
            : (isArray
                ? item.unitSellQuantity[selectedQty]
                : item.unitSellQuantity) * count
          : count;
        cartItem.items[item._id].product.totalAmount = !item.isFraction
          ? (item.priceDiscounted || item.price) * count
          : (isArray
              ? priceFormat(
                  item.unitSellQuantity[selectedQty] * item.priceDiscounted,
                )
              : priceFormat(item.unitSellQuantity * item.priceDiscounted)) *
            count;
      } else {
        delete cartItem.items[item._id];
      }

      setCart(cartItem);

      this.setState({cartItem, isCheckingAvailable: false}, () => {
        this.cartChange();
      });
    } else {
      this.setState({OutOfStock: true, isCheckingAvailable: false});
    }
  }

  async checkAvailability(item) {
    var productIds = [];
    var dc_productIds = [];
    var storeId = this.state.currentStoreId;
    if (item.procurement) {
      dc_productIds.push(item._id);
    } else {
      productIds.push(item._id);
    }
    return await Service.getProductAvailability({
      storeId,
      productIds,
      dc_productIds,
    }).then((response) => {
      if (response.success) {
        var outOfStockProduct = response.data.out_of_stock_products;
        if (outOfStockProduct.length > 0) {
          return false;
        }
        return true;
      } else {
        return false;
      }
    });
  }

  cartChange() {
    DeviceEventEmitter.emit(CART_CHANGE);
  }

  recommandRenderItem(item) {
    var isArray = Array.isArray(item.unitSellQuantity);
    var cartItem =
      this.state.cartItem && this.state.cartItem.items
        ? this.state.cartItem.items[item._id]
        : null;
    var selectedQty =
      cartItem && cartItem.selectedQtyIndex
        ? cartItem.selectedQtyIndex
        : item.selectedQtyIndex || 0;
    return (
      <View style={{flex: 1, marginHorizontal: 8}}>
        <CardView style={styles.recItemCon}>
          <View style={styles.prodImgContainer}>
            {!cartItem ? (
              <>
                <TouchableOpacity
                  onPress={() => {
                    propss?.onPressTargetScroll
                      ? propss?.onPressTargetScroll()
                      : null;
                    this.addToCart(item);
                  }}
                  style={styles.addWrapper}>
                  <Image
                    style={styles.addIcon}
                    source={require('./../../../../images/addplus.png')}
                  />
                </TouchableOpacity>
              </>
            ) : (
              <>
                <View style={styles.addButtonContainer}>
                  <AppButton
                    style={[styles.leftButton]}
                    textStyle={styles.btnAddSub}
                    text="-"
                    onPress={() => {
                      if (this.state.outOfDeliverable) {
                        this.addSubItem(item, cartItem, false);
                      }
                    }}
                    disable={this.state.isCheckingAvailable}
                    removeDisableStyle={true}
                  />
                  <AppText
                    fontType={SF_PRO_DISPLAY_BOLD}
                    style={[styles.btnText, styles.qty]}>
                    {cartItem.count}
                  </AppText>
                  <AppButton
                    style={[styles.rightButton]}
                    textStyle={styles.btnAddSub}
                    text="+"
                    onPress={() => {
                      if (this.state.outOfDeliverable) {
                        this.addSubItem(item, cartItem, true);
                      }
                    }}
                    disable={this.state.isCheckingAvailable}
                    removeDisableStyle={true}
                  />
                </View>
              </>
            )}

            <View style={styles.addBorder}>
              <Image
                style={styles.productImg}
                resizeMode="center"
                source={{
                  uri: item.image,
                }}
              />
            </View>
          </View>

          <View>
            <View
              style={{
                marginHorizontal: HORIZONTALMARGIN,
                marginTop: 4,
              }}>
              <AppText
                numberOfLines={1}
                adjustSpacing={true}
                fontType={SF_PRO_DISPLAY_MEDIUM}
                style={[styles.productName]}>
                {item.brand}
              </AppText>
              <AppText
                adjustSpacing={true}
                fontType={SF_PRO_DISPLAY_MEDIUM}
                style={[styles.productDec, {textTransform: 'capitalize'}]}
                numberOfLines={2}>
                {item.name}
              </AppText>
              <AppText
                adjustSpacing={true}
                fontType={SF_PRO_DISPLAY_MEDIUM}
                style={styles.productName}
                numberOfLines={2}>
                {item.unit}
              </AppText>

              {item.priceDiscount > 0 ? (
                <AppText
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={[styles.offerText, styles.itemOffer]}>
                  {fromatDiscount((item.priceDiscount / item.price) * 100)}% OFF
                </AppText>
              ) : null}
              <View style={styles.addContainer}>
                <AppText
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={styles.offerPriceRec}>
                  ₹
                  {!item.isFraction
                    ? item.priceDiscounted
                    : isArray
                    ? priceFormat(
                        item.unitSellQuantity[selectedQty] *
                          item.priceDiscounted,
                      )
                    : priceFormat(item.unitSellQuantity * item.priceDiscounted)}
                </AppText>
                {item.priceDiscount > 0 ? (
                  <AppText
                    fontType={SF_PRO_DISPLAY_MEDIUM}
                    style={styles.price}>
                    ₹
                    {!item.isFraction
                      ? item.price
                      : isArray
                      ? priceFormat(
                          item.unitSellQuantity[selectedQty] * item.price,
                        )
                      : priceFormat(item.unitSellQuantity * item.price)}
                  </AppText>
                ) : null}
              </View>
            </View>
          </View>
        </CardView>
      </View>
    );
  }

  render() {
    return (
      <View>
        {!this.props.hideTitle && (
          <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.recommanText}>
            Recommended for you
          </AppText>
        )}
        <View style={[styles.recomandListContainer]}>
          <FlatList
            contentContainerStyle={
              !this.state.outOfDeliverable
                ? {paddingLeft: HORIZONTALMARGIN, opacity: 0.5}
                : {paddingLeft: HORIZONTALMARGIN}
            }
            horizontal={true}
            data={this.props.data}
            showsHorizontalScrollIndicator={false}
            renderItem={({item}) => this.recommandRenderItem(item)}
            keyExtractor={(item) => item._id.toString()}
          />
        </View>
        <AppActionSheet
          options={this.state.options}
          title="Select category"
          actionSheetRef={this.actionSheetRef}
          closeSheet={this.closeSheet}
          active={this.state.selectedPrd.selectedQtyIndex || 0}
          onSelect={this.qtySelected}
        />
        <OutOfStockAlert
          isShow={this.state.OutOfStock}
          onClose={() => {
            this.setState({OutOfStock: false});
          }}
        />
      </View>
    );
  }
}

export {GroceryRecommended};
