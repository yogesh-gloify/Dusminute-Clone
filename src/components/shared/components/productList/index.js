import React, {Component, createRef} from 'react';
import {
  View,
  FlatList,
  Image,
  TouchableOpacity,
  DeviceEventEmitter,
  Modal,
} from 'react-native';
import {AppText, AppButton, AppActionSheet, convertKg} from '../../../shared';
import styles from './style';
import {
  SF_PRO_DISPLAY,
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY_MEDIUM,
  SF_PRO_DISPLAY_SEMIBOLD,
  TOUCHABLE_ACTIVE_OPACITY,
  PRIMARY_COLOR,
  SECONDRY_COLOR,
} from '../../AppTheme';
import {AppIcon} from '../../AppIcon';

import CalendarIcon from './../../../../images/icons/calendar2.svg';
import {
  IconType,
  CART_CHANGE,
  calculateDicount,
  convertGKG,
  priceFormat,
} from '../../SharedType';
import moment from 'moment';
import {
  getCart,
  setCart,
  clearCart,
  getUser,
  getDeliverable,
} from '../../../../utilities/AppStorage';
import Service from '../../../../utilities/Service';
import {CustomAlert} from '../../CustomAlert';
import {OutOfStockAlert} from '../../OutOfStockAlert';

var pageProps = {};
class ProductListView extends Component {
  constructor(props) {
    super(props);

    pageProps = props || {};
    console.log('pagePropsssss', this.props);

    this.actionSheetRef = createRef();
    this.state = {
      productList: this.props.data,
      cartItem: {},
      alertVisible: false,
      outOfDeliverable: true,
      replaceItem: {},
      options: [],
      dropOpen: false,
      dropValue: null,
      selectedPrd: {},
      OutOfStock: false,
      quantityCheckModal: false,
      isCheckingAvailable: false,
      user: {},
    };
    this.closeSheet = this.closeSheet.bind(this);
    this.onDropDownPress = this.onDropDownPress.bind(this);
    this.qtySelected = this.qtySelected.bind(this);
  }

  componentDidMount() {
    this.getUserData();
    console.log('prop', this.state.productList);
    this.getCartItem();
    this.changeCartEvent = DeviceEventEmitter.addListener(
      CART_CHANGE,
      this.getCartItem.bind(this),
    );
  }

  componentWillUnmount() {
    if (this.changeCartEvent) this.changeCartEvent.remove();
  }

  getUserData() {
    getUser().then((dbUser) => {
      if (dbUser != null) {
        var user = JSON.parse(dbUser);
        this.setState({user});
        getDeliverable().then((response) => {
          var outDelivery = JSON.parse(response);
          this.setState({outOfDeliverable: outDelivery});
        });
      }
    });
  }

  okButtonClick() {
    clearCart();
    this.setState({alertVisible: false, cartItem: {}}, () => {
      this.addToCart(this.state.replaceItem);
    });
  }

  cancelButtonClick() {
    this.setState({alertVisible: false});
  }

  async getCartItem() {
    getCart().then((dbCart) => {
      if (dbCart != null) {
        var cartItem = JSON.parse(dbCart);
        console.log('prdlistviewww', cartItem);
        this.setState({cartItem});
      } else {
        this.setState({cartItem: {}});
      }
    });
  }

  async addToCart(item) {
    console.log('item###%%%', item);
    console.log('CARTTTTITTMM', item);
    this.setState({isCheckingAvailable: true});
    var available = await this.checkAvailability(item);
    if (available) {
      var count = 1;
      var isArray = Array.isArray(item.unitSellQuantity);
      var selectedQty = item.selectedQtyIndex || 0;
      var checkGKG = item.isFraction
        ? item.unit.replace(/\d+/g, '').trim().toLocaleLowerCase()
        : '';

      var isGKG = checkGKG == 'g' || checkGKG == 'kg';
      var cartItem = {
        product: {
          ...item,
          totalAmount: !item.isFraction
            ? (item.priceDiscounted || item.price) * count
            : isArray
            ? priceFormat(
                item.unitSellQuantity[selectedQty] * item.priceDiscounted,
              )
            : priceFormat(item.unitSellQuantity * item.priceDiscounted),
          isMarketPlace: this.props.pageProps !== undefined ? true : undefined,
        },
        selectedQtyIndex: selectedQty,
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
        countTotal: count,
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
            if (cartEntries[0][1].product) {
              //    cartEntries[0][1].product.isMarketPlace === undefined
              //replace product to cart // check cart value [isProduct/isSevices]
              if (
                cartEntries[0][1].product.vendorId !== item.vendorId &&
                this.props.pageProps !== undefined
              ) {
                this.setState({
                  alertVisible: true,
                  replaceItem: item,
                  isCheckingAvailable: false,
                });
              } else {
                if (
                  this.props.pageProps === undefined &&
                  cartEntries[0][1].product.isMarketPlace !== undefined
                ) {
                  this.setState({
                    alertVisible: true,
                    replaceItem: item,
                    isCheckingAvailable: false,
                  });
                } else {
                  cart.items[item._id] = cartItem;
                  console.log('CARTTTTT', cart);
                  setCart(cart);
                  this.setState(
                    {cartItem: cart, isCheckingAvailable: false},
                    () => {
                      this.cartChange();
                    },
                  );
                }
              }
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
  closeModal(name) {
    this.setState({[name]: false});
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
          parseFloat(parseFloat(unitSell).toFixed(2)) >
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
        var checkGKG = item.unit.replace(/\d+/g, '').trim().toLocaleLowerCase();
        var isGKG = checkGKG == 'g' || checkGKG == 'kg';
        cartItem.items[item._id].count = count;
        cartItem.items[item._id].product.totalAmount = !item.isFraction
          ? (item.priceDiscounted || item.price) * count
          : (isArray
              ? priceFormat(
                  item.unitSellQuantity[selectedQty] * item.priceDiscounted,
                )
              : priceFormat(item.unitSellQuantity * item.priceDiscounted)) *
            count;
        cartItem.items[item._id].purchasedQuantity = isGKG
          ? item.isFraction
            ? convertKg(item.unit) * count
            : (isArray
                ? item.unitSellQuantity[selectedQty]
                : item.unitSellQuantity) * count
          : count;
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
    var storeId = this.state.user.communityId._id;
    var type = this.props.pageProps !== undefined ? 'marketPlace' : '';
    if (item.procurement) {
      dc_productIds.push(item._id);
    } else {
      productIds.push(item._id);
    }
    return await Service.getProductAvailability({
      storeId,
      productIds,
      dc_productIds,
      type,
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
    this.changeCartEvent = DeviceEventEmitter.emit(CART_CHANGE);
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

  qtySelected(index) {
    var cartItem = this.state.cartItem;
    var productList = this.state.productList;
    var selectedPrd = this.state.selectedPrd;
    var prdIndex = productList.findIndex((s) => s._id == selectedPrd._id);

    let purchasedQty = this.state.options[index].type.split(' ');
    if (purchasedQty[1] === 'G') {
      purchasedQty[0] = parseFloat(purchasedQty[0]) / 1000;
    }
    if (cartItem && cartItem.items) {
      if (cartItem.items[selectedPrd._id]) {
        cartItem.items[selectedPrd._id].selectedQtyIndex = index;
        cartItem.items[selectedPrd._id].product.selectedQtyIndex = index;
        cartItem.items[selectedPrd._id].purchasedQuantity =
          purchasedQty[0].toString();

        setCart(cartItem);
      }
    }

    productList[prdIndex].selectedQtyIndex = index;

    this.setState({productList, cartItem}, () => {
      this.cartChange();
    });
    this.closeSheet();
  }

  closeSheet() {
    this.actionSheetRef.current.hide();
  }

  popularSocRenderItem(item, index) {
    const {navigation} = this.props;

    var trueProduct = item?.trueProduct ? true : false;
    var trueFlagDC = item?.productDetail[0]?.storeId === 1024 ? true : false;
    var isArray = Array.isArray(item.unitSellQuantity);
    var cartItem = this.state.cartItem.items
      ? this.state.cartItem.items[item._id]
      : null;
    var selectedQty =
      cartItem && cartItem.selectedQtyIndex
        ? cartItem.selectedQtyIndex
        : item.selectedQtyIndex || 0;
    return (
      <View style={styles.popSocItemView}>
        <View style={styles.leftpanel}>
          <Image
            style={[styles.popPImage]}
            source={{uri: item.image}}
            resizeMode="contain"
          />
          {item.priceDiscount > 0 ? (
            <>
              <AppText style={styles.offerText} fontType={SF_PRO_DISPLAY}>
                {calculateDicount(item.price, item.priceDiscounted)}% OFF
              </AppText>
            </>
          ) : null}
        </View>
        <View style={styles.rightPanel}>
          <View style={styles.headName}>
            <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.PopPName}>
              {item.brand}
            </AppText>

            {trueFlagDC ? (
              <View style={styles.trueDC}>
                <Image
                  style={[styles.truckImage]}
                  source={{
                    uri: 'https://dusminutefilestore.s3.ap-south-1.amazonaws.com/generals/truck_open.png',
                  }}
                  resizeMode="contain"
                />
                <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.Eta}>
                  24 Hrs
                </AppText>
              </View>
            ) : trueProduct ? (
              <View style={styles.trueDC}>
                <Image
                  style={[styles.truckImage]}
                  source={{
                    uri: 'https://dusminutefilestore.s3.ap-south-1.amazonaws.com/generals/truck_open.png',
                  }}
                  resizeMode="contain"
                />
                <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.Eta}>
                  2-3 days
                </AppText>
              </View>
            ) : null}
          </View>

          <AppText fontType={SF_PRO_DISPLAY} style={styles.PopPDec}>
            {item.name}
          </AppText>

          {/* dropdown */}
          {item.isFraction && isArray && item.unitSellQuantity.length > 1 ? (
            <TouchableOpacity
              style={styles.dropdownContainer}
              onPress={() => {
                this.onDropDownPress(item, cartItem);
              }}>
              <AppText style={styles.drdText} fontType={SF_PRO_DISPLAY_MEDIUM}>
                {isArray
                  ? convertGKG(item.unitSellQuantity[selectedQty])
                  : item.unit}
              </AppText>
              <AppIcon
                iconType={IconType.materialIcons}
                name="keyboard-arrow-down"
                size={16}
                color={PRIMARY_COLOR}
              />
            </TouchableOpacity>
          ) : (
            <AppText
              fontType={SF_PRO_DISPLAY_MEDIUM}
              style={[styles.PopPName, styles.unit]}>
              {item.unit}
            </AppText>
          )}
          <View style={styles.rightFotter}>
            <View style={styles.rightFotterText}>
              {item.isFraction ? (
                <AppText
                  fontType={SF_PRO_DISPLAY_SEMIBOLD}
                  style={styles.offerPrice}>
                  ₹{' '}
                  {item.priceDiscount > 0
                    ? isArray
                      ? priceFormat(
                          item.unitSellQuantity[selectedQty] *
                            item.priceDiscounted,
                        )
                      : priceFormat(
                          item.unitSellQuantity * item.priceDiscounted,
                        )
                    : isArray
                    ? priceFormat(
                        item.unitSellQuantity[selectedQty] * item.price,
                      )
                    : priceFormat(item.unitSellQuantity * item.price)}
                </AppText>
              ) : (
                <AppText
                  fontType={SF_PRO_DISPLAY_SEMIBOLD}
                  style={styles.offerPrice}>
                  ₹{' '}
                  {item.priceDiscount > 0
                    ? priceFormat(item.priceDiscounted)
                    : priceFormat(item.price)}
                </AppText>
              )}
              {item.priceDiscount > 0 ? (
                <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.price}>
                  ₹{' '}
                  {isArray
                    ? priceFormat(
                        item.unitSellQuantity[selectedQty] * item.price,
                      )
                    : priceFormat(item.unitSellQuantity * item.price)}
                </AppText>
              ) : null}
            </View>
            {!cartItem ? (
              <>
                {item.canSubscribe && (
                  <TouchableOpacity
                    onPress={() =>
                      this.props.navigation.navigate('CreateSubscription', {
                        productDetails: item,
                      })
                    }
                    style={{position: 'absolute', right: 85}}>
                    <AppIcon
                      iconType={IconType.materialCommunityIcons}
                      name="calendar-check"
                      size={30}
                      color={SECONDRY_COLOR}
                    />
                  </TouchableOpacity>
                )}

                <AppButton
                  style={styles.btnAdd}
                  textStyle={styles.addText}
                  text="Add"
                  removeDisableStyle={true}
                  onPress={() => {
                    if (this.state.outOfDeliverable) {
                      this.addToCart(item);
                    }
                  }}
                  disable={this.state.isCheckingAvailable}
                />
              </>
            ) : (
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
            )}
          </View>
        </View>
      </View>
    );
  }

  render() {
    return (
      <View style={[!this.state.outOfDeliverable ? {opacity: 0.5} : null]}>
        <FlatList
          {...this.props}
          keyboardShouldPersistTaps={'handled'}
          contentContainerStyle={[this.props.contentContainerStyle]}
          data={this.state.productList}
          showsHorizontalScrollIndicator={false}
          renderItem={({item, index}) => this.popularSocRenderItem(item, index)}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          keyExtractor={(item) => item._id.toString()}
          onScroll={this.props.onScroll || null}
          onScrollBeginDrag={this.props.onScrollBeginDrag || null}
          renderScrollComponent={this.props.renderScrollComponent || null}
        />
        <AppActionSheet
          options={this.state.options}
          title="Select category"
          actionSheetRef={this.actionSheetRef}
          closeSheet={this.closeSheet}
          active={this.state.selectedPrd.selectedQtyIndex || 0}
          onSelect={this.qtySelected}
        />
        <CustomAlert
          isShow={this.state.alertVisible}
          title="Replace cart items?"
          description={`Your cart already contains products. Do you want to discard the selection & add new category?`}
          cancelButton="No"
          okButton="Yes"
          okButtonClick={this.okButtonClick.bind(this)}
          cancelButtonClick={this.cancelButtonClick.bind(this)}
        />
        <Modal
          animationType={'fade'}
          transparent={true}
          visible={this.state.quantityCheckModal}
          onRequestClose={() => {}}>
          <View style={styles.outStockOuterContainer}>
            <View style={styles.outStockModalInContainer}>
              <TouchableOpacity
                style={styles.close}
                onPress={() => {
                  this.closeModal('quantityCheckModal');
                }}>
                <AppIcon
                  iconType={IconType.materialCommunityIcons}
                  name="close"
                  size={20}
                  color={PRIMARY_COLOR}
                />
              </TouchableOpacity>
              <AppText
                fontType={SF_PRO_DISPLAY_SEMIBOLD}
                style={styles.outStockTitlt}>
                Item out of Stock
              </AppText>
              <AppText fontType={SF_PRO_DISPLAY} style={styles.outStockMsg}>
                Additional quantities for this product is not availabale
              </AppText>
            </View>
          </View>
        </Modal>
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

export {ProductListView};
