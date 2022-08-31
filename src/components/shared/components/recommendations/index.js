import React, {Component, createRef} from 'react';
import {
  View,
  FlatList,
  Image,
  Modal,
  DeviceEventEmitter,
  TouchableOpacity,
} from 'react-native';
import {
  MasterView,
  AppText,
  CardView,
  AppButton,
  AppIcon,
  IconType,
  convertKg,
  convertGKG,
  priceFormat,
} from '../../../shared';
import styles from './style';
import {
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY,
  SF_PRO_DISPLAY_MEDIUM,
  SF_PRO_DISPLAY_SEMIBOLD,
  PRIMARY_COLOR,
  HORIZONTALMARGIN,
} from '../../AppTheme';
import Service from '../../../../utilities/Service';
import {
  setCart,
  getCart,
  clearCart,
  getUser,
  getDeliverable,
} from '../../../../utilities/AppStorage';
import moment from 'moment';
import {calculateDicount, CART_CHANGE, RECOMMENDATIONS} from '../../SharedType';
import {CustomAlert} from '../../CustomAlert';
import {AppActionSheet} from '../../AppActionSheet';
import {OutOfStockAlert} from '../../OutOfStockAlert';

var pageProps = {};
class Recommendations extends Component {
  constructor(props) {
    super(props);
    this.state = {
      data: [],
      headerTitle: 'Recommended Products"',
      cartItem: {},
      alertVisible: false,
      replaceItem: {},
      options: [],
      selectedPrd: {},
      user: {},
      outOfDeliverable: false,
      isCheckingAvailable: false,
      OutOfStock: false,
      checkValueDelivery: '',
      quantityCheckModal: false,
    };
    pageProps = this.props;
    this.recommandRenderItem = this.recommandRenderItem.bind(this);
    this.actionSheetRef = createRef();
    this.closeSheet = this.closeSheet.bind(this);
    this.qtySelected = this.qtySelected.bind(this);
    this.viewAll = this.viewAll.bind(this);
    this.closeModal = this.closeModal.bind(this);
  }

  componentDidMount() {
    getUser().then((dbUser) => {
      if (dbUser != null) {
        var user = JSON.parse(dbUser);
        this.setState({user});
        getDeliverable().then((response) => {
          var outDelivery = JSON.parse(response);

          this.setState({outOfDeliverable: outDelivery});
        });
        this.getRecommendations(user.communityId._id);
      }
    });
    this.getCartItem();
    this.changeCartEvent = DeviceEventEmitter.addListener(
      CART_CHANGE,
      this.onCartChange.bind(this),
    );
  }

  // componentWillUnmount() {
  //   if (this.changeCartEvent) this.changeCartEvent.remove();
  // }

  viewAll() {
    this.props.navigation.push('ViewAll', {title: RECOMMENDATIONS});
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

  cartChange() {
    this.changeCartEvent = DeviceEventEmitter.emit(CART_CHANGE);
  }

  onCartChange() {
    this.getCartItem();
  }

  async getCartItem() {
    getCart().then((dbCart) => {
      if (dbCart != null) {
        var cartItem = JSON.parse(dbCart);
        this.setState({cartItem});
      } else {
        this.setState({cartItem: {}});
      }
    });
  }

  getRecommendations(storeId) {
    let param = {
      storeId: storeId,
      tag: ['rec'],
    };
    Service.recommendProdcutList(param).then((response) => {
      if (response.success) {
        console.log('PROMODATAAAA', response.data);
        this.setState({data: response.data});
      }
    });
  }

  async addToCart(item) {
    console.log('CARTTTITEMMMM', item);
    this.setState({isCheckingAvailable: true});
    var available = await this.checkAvailability(item);
    if (available) {
      var isArray = Array.isArray(item.unitSellQuantity);
      var selectedQty = item.selectedQtyIndex || 0;
      var count = 1;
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
        selectedQtyIndex: selectedQty,
        purchasedQuantity: item.isFraction
          ? (isArray
              ? item.unitSellQuantity[selectedQty]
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
            if (
              cartEntries[0][1].product &&
              cartEntries[0][1].product.isMarketPlace === undefined
            ) {
              //replace product to cart // check cart value [isProduct/isSevices]

              cart.items[item._id] = cartItem;
              setCart(cart);
              this.setState(
                {cartItem: cart, isCheckingAvailable: false},
                () => {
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
              items: {[item._id]: cartItem},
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
    console.log('QTTTTYYYY==', cartItem.product.quantity);
    var quantityAvailable = parseFloat(cartItem.product.quantity);
    var selectQty = item?.selectedQtyIndex || 0;
    var unitSell = item.unitSellQuantity[selectQty] || item.unitSellQuantity;
    if (!item.isFraction) {
      if (isAdd && cartItem.purchasedQuantity + 1 > quantityAvailable) {
        this.setState({quantityCheckModal: true});
        return;
      }
    } else {
      console.log(
        cartItem.purchasedQuantity +
          parseFloat(parseFloat(unitSell).toFixed(2)),
      );
      console.log(quantityAvailable);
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

    console.log('pp1', cartItem);
    var available = await this.checkAvailability(item);

    if (available) {
      var count = cartItem.count;
      var isArray = Array.isArray(item.unitSellQuantity);
      var selectedQty = item.selectedQtyIndex || 0;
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
    var data = this.state.data;
    var selectedPrd = this.state.selectedPrd;
    var prdIndex = data.findIndex((s) => s._id == selectedPrd._id);

    if (cartItem && cartItem.items) {
      if (cartItem.items[selectedPrd._id]) {
        cartItem.items[selectedPrd._id].selectedQtyIndex = index;
        setCart(cartItem);
      }
    }
    data[prdIndex].selectedQtyIndex = index;
    this.setState({data, cartItem});
    this.closeSheet();
  }

  closeSheet() {
    this.actionSheetRef.current.hide();
  }

  recommandRenderItem({item}) {
    var cartItem = this.state.cartItem.items
      ? this.state.cartItem.items[item._id]
      : null;
    var isArray = Array.isArray(item.unitSellQuantity);
    var selectedQty =
      cartItem && cartItem.selectedQtyIndex
        ? cartItem.selectedQtyIndex
        : item.selectedQtyIndex || 0;
    return (
      <CardView style={styles.recItemCon}>
        <View style={styles.prdImgContainer}>
          <Image style={styles.productImg} source={{uri: item.image}} />
          {item.priceDiscount > 0 ? (
            <View style={styles.offerTextContainer}>
              <AppText style={styles.offertext}>
                {calculateDicount(item.price, item.priceDiscounted)}% OFF
              </AppText>
            </View>
          ) : null}
        </View>
        <AppText
          adjustSpacing={true}
          fontType={SF_PRO_DISPLAY_MEDIUM}
          style={styles.productName}>
          {item.brand}
        </AppText>
        <AppText
          adjustSpacing={true}
          fontType={SF_PRO_DISPLAY_MEDIUM}
          style={[styles.productDec, {textTransform: 'capitalize'}]}
          numberOfLines={2}>
          {item.name}
        </AppText>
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
            adjustSpacing={true}
            fontType={SF_PRO_DISPLAY_MEDIUM}
            style={styles.qnty}>
            {item.unit}
          </AppText>
        )}
        <View style={styles.priceContainer}>
          <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.price}>
            {`₹ ${
              !item.isFraction
                ? priceFormat(item.priceDiscounted)
                : isArray
                ? priceFormat(
                    item.unitSellQuantity[selectedQty] * item.priceDiscounted,
                  )
                : priceFormat(item.unitSellQuantity * item.priceDiscounted)
            } `}
          </AppText>
          {item.priceDiscount > 0 ? (
            <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.offerPrice}>
              {`₹ ${
                !item.isFraction
                  ? item.price
                  : isArray
                  ? priceFormat(item.unitSellQuantity[selectedQty] * item.price)
                  : priceFormat(item.unitSellQuantity * item.price)
              }`}
            </AppText>
          ) : null}
        </View>

        {!cartItem ? (
          <AppButton
            style={styles.btn}
            textStyle={styles.btnAdd}
            text="Add"
            removeDisableStyle={true}
            onPress={() => {
              if (this.state.outOfDeliverable) {
                this.addToCart(item);
              }
            }}
            disable={this.state.isCheckingAvailable}></AppButton>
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
      </CardView>
    );
  }

  render() {
    return (
      <View style={styles.recommandContainer}>
        {this.state.data.data?.length > 0 ? (
          <View style={styles.titleContainer}>
            <AppText
              fontType={SF_PRO_DISPLAY_BOLD}
              style={styles.recommandTitle}>
              {this.state.data.headerTitle}
            </AppText>
            <TouchableOpacity
              style={styles.viewAllContainer}
              onPress={this.viewAll}>
              <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.viewAll}>
                View all
              </AppText>
              <AppIcon
                style={styles.drowdowArrow}
                iconType={IconType.materialIcons}
                name="keyboard-arrow-right"
                color="#61B9A1"
                size={19}
              />
            </TouchableOpacity>
          </View>
        ) : null}
        {console.log('OutOdDeliverable#', this.state.outOfDeliverable)}
        <View
          style={
            !this.state.outOfDeliverable
              ? [styles.recomandList, {opacity: 0.5}]
              : [styles.recomandList]
          }>
          <FlatList
            contentContainerStyle={{
              paddingLeft: HORIZONTALMARGIN,
              paddingRight: 2,
            }}
            horizontal={true}
            data={this.state.data.data}
            showsHorizontalScrollIndicator={false}
            renderItem={this.recommandRenderItem}
            keyExtractor={(item) => item._id.toString()}
          />
        </View>
        <CustomAlert
          isShow={this.state.alertVisible}
          title="Replace cart items?"
          description={`Your cart already contains products. Do you want to discard the selection & add new category?`}
          cancelButton="No"
          okButton="Yes"
          okButtonClick={this.okButtonClick.bind(this)}
          cancelButtonClick={this.cancelButtonClick.bind(this)}
        />
        <AppActionSheet
          options={this.state.options}
          title="Select category"
          actionSheetRef={this.actionSheetRef}
          closeSheet={this.closeSheet}
          active={this.state.selectedPrd.selectedQtyIndex || 0}
          onSelect={this.qtySelected}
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

export {Recommendations};
