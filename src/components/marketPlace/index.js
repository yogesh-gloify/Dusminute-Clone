import React, {Component, createRef} from 'react';
import {
  View,
  TouchableOpacity,
  FlatList,
  Image,
  ScrollView,
  DeviceEventEmitter,
  Dimensions,
  AppState,
} from 'react-native';
import {
  MasterView,
  AppText,
  Header,
  LeftActionType,
  RightActionType,
  AppButton,
  AppSlider,
  fromatDiscount,
  CART_CHANGE,
  Progressbar,
  convertKg,
  logEvent,
  ANALYTICS,
  CustomAlert,
  AppIcon,
  convertGKG,
  IconType,
  priceFormat,
  AppActionSheet,
  OutOfStockAlert,
  bannerType,
  CardView,
} from '../shared';
import styles from './style';
import {
  HORIZONTALMARGIN,
  SF_PRO_DISPLAY,
  TOUCHABLE_ACTIVE_OPACITY,
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY_MEDIUM,
  SF_PRO_DISPLAY_SEMIBOLD,
  PRIMARY_COLOR,
} from '../shared/AppTheme';
// import LinearGradient from 'react-native-linear-gradient';
import Service from '../../utilities/Service';
import {
  getUser,
  setBanner,
  getCart,
  setCart,
  clearCart,
  getDeliverable,
} from '../../utilities/AppStorage';
import {VENDORPRODUCTS} from '../shared/SharedType';
import defaultImage from '../../images/launchlogo.png';
const dafaultImageUri = Image.resolveAssetSource(defaultImage).uri;
import moment from 'moment';
import CardSnakbar from '../shared/components/cardSnakbar';
const {width} = Dimensions.get('window');

const fruitsVeg = [
  {id: 1, name: 'Fruits'},
  {id: 2, name: 'Vegetables'},
  {id: 3, name: 'Herbs and flowers'},
  {id: 4, name: 'Herbs and flowers'},
];

var pageProps = {};
export default class MarketPlace extends Component {
  constructor(props) {
    super(props);
    pageProps = props.route.params || {};
    this.state = {
      sliderImages: [],
      productList: [],
      categoryList: [],
      user: {},
      cartItem: {},
      isLoading: true,
      isActive: true,
      alertVisible: false,
      replaceItem: {},
      options: [],
      selectedPrd: {},
      vendorList: [],
      outOfDeliverable: false,
      searchCategory:
        typeof pageProps.fruitsVegetables == 'object' &&
        pageProps.fruitsVegetables.categories
          ? pageProps.fruitsVegetables.categories[0]
          : '',
      OutOfStock: false,
      isCheckingAvailable: false,
      isNotVendorSame: false,
    };
    this.actionSheetRef = createRef();
    this.closeSheet = this.closeSheet.bind(this);
    this.qtySelected = this.qtySelected.bind(this);
    this.goCart = this.goCart.bind(this);
    this.handleAppStateChange = this.handleAppStateChange.bind(this);
  }

  componentDidMount() {
    logEvent(ANALYTICS.FruitsVegetables, ANALYTICS.Home);
    this.initPage();
    this.changeCartEvent = DeviceEventEmitter.addListener(
      CART_CHANGE,
      this.getCartItem.bind(this),
    );
    this.props.navigation.addListener('focus', () => {
      this.setState({isActive: true});
      this.initPage();
    });
    this.props.navigation.addListener('blur', () => {
      this.setState({isActive: false});
    });
    AppState.addEventListener('change', this.handleAppStateChange);
  }
  componentWillMount() {
    this._subscribe = this.props.navigation.addListener('focus', () => {
      this.setState({isLoading: true}, () => {
        this.initPage();
      });
    });
  }
  componentWillUnmount() {
    if (this.changeCartEvent) this.changeCartEvent.remove();
    AppState.removeEventListener('change', this.handleAppStateChange);
  }

  handleAppStateChange(nextAppState) {
    if (nextAppState === 'active') {
      this.initPage();
    }
  }

  initPage() {
    this.getCartItem();
    this.getbannerList();
    // this.getMastertCat();
    this.getVendorSuggesstions();
    getUser().then((dbUser) => {
      if (dbUser != null) {
        var user = JSON.parse(dbUser);
        getDeliverable().then((response) => {
          var outDelivery = JSON.parse(response);
          this.setState({outOfDeliverable: outDelivery});
        });
        this.setState({user: user}, () => {
          this.getPopular();
        });
      }
    });
  }

  getVendorSuggesstions() {
    Service.getVendorAndSuggestion().then((response) => {
      if (response.success) {
        var title = pageProps.fruitsVegetables.name
          ? pageProps.fruitsVegetables.name
          : pageProps.fruitsVegetables.title;

        var data = [];
        this.setState({
          vendorList: response.data.vendorList,
          categoryList: response.data.productSuggestion,
          //   subCatLength: response.data.productSuggestion.length,
          title,
          isLoading: false,
        });
      } else {
        this.setState({isLoading: false, isCancel: false});
      }
    });
  }

  cartChange() {
    this.changeCartEvent = DeviceEventEmitter.emit(CART_CHANGE);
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
        this.setState({cartItem});
      }
    });
  }

  async addToCart(item) {
    console.log('market', item);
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
          isMarketPlace: true,
        },
        purchasedQuantity: isGKG
          ? item.isFraction
            ? convertKg(item.unit)
            : (isArray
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
        // amountTotal: (item.priceDiscounted || item.price) * (count),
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
              cartEntries[0][1].product.isMarketPlace !== undefined
            ) {
              //replace product to cart // check cart value [isProduct/isSevices]
              if (cartEntries[0][1].product.vendorId !== item.vendorId) {
                this.setState({
                  alertVisible: true,
                  replaceItem: item,
                  isCheckingAvailable: false,
                });
              } else {
                cart.items[item._id] = cartItem;
                setCart(cart);
                this.setState(
                  {cartItem: cart, isCheckingAvailable: false},
                  () => {
                    this.cartChange();
                  },
                );
              }
            }
            // else if (cartEntries[0][1].product.isMarketPlace === undefined) {
            //   this.setState({
            //     alertVisible: true,
            //     replaceItem: item,
            //     isCheckingAvailable: false,
            //   });
            // }
            else {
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
    if (item.product) {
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
    }
    console.log('market2', item);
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
    var storeId = this.state.user.communityId._id;
    var type = 'marketPlace';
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
    return true;
  }

  getbannerList() {
    var masterCategoryId = pageProps.fromMasterCat
      ? pageProps.fruitsVegetables._id
      : '6049db3774195d3794281a11';
    let params = {
      screenType: 'marketplace',
    };
    Service.publishBannerList(params).then((response) => {
      if (response.success) {
        setBanner(response.data);
        // sliderImages.map((x) => {

        //   if (x.screenType) {
        //     for (let index = 0; index < x.screenType.length; index++) {
        //       const element = x.screenType[index];
        //       var splitedImage = element.split('-');
        //       if (
        //         splitedImage.length > 1 &&
        //         splitedImage[0] === bannerType.essentials &&
        //         splitedImage[1] === masterCategoryId
        //       ) {
        //         images.push(x);
        //       }
        //     }
        //   }
        // });

        this.setState({sliderImages: response.data});
      }
    });
  }

  getMastertCat() {
    var masterCategoryId = pageProps.fromMasterCat
      ? pageProps.fruitsVegetables._id
      : '6049db3774195d3794281a11';
    var title = pageProps.fruitsVegetables.name
      ? pageProps.fruitsVegetables.name
      : pageProps.fruitsVegetables.title;
    Service.getMasterCategory({masterCategoryId}).then((response) => {
      if (response.success) {
        var categoryList = response.data[0].subCategories; // .slice(1)
        this.setState({
          categoryList,
          isLoading: false,
          subCatLength: categoryList.length,
          title,
        });
      } else {
        this.setState({isLoading: false, title});
      }
    });
  }

  getPopular() {
    var category = pageProps.fruitsVegetables.categories || [
      'FRUITS & VEGETABLES',
    ]; //"FRESH VEGETABLES" //"NOODLES, PASTA & VERMICELLI"; // FRUITS & VEGETABLES, FRESH VEGETABLES, FRESH VEGETABLES
    var storeId = this.state.user.communityId._id;
    Service.getProdcuctByMasterCategory(category, storeId).then((response) => {
      if (response.success) {
        //getPopularProductsByCategory
        var productList = response.data;
        this.setState({productList});
      }
    });
  }

  fruitsVegetablesClick(item) {
    this.props.navigation.push('ProductList', {
      productDetail: item,
      title: item.name,
      user: this.state.user,
      subCategoriesList: [],
      hideTopTab: true,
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

  closeSheet() {
    this.actionSheetRef.current.hide();
  }

  goCart() {
    this.props.navigation.push('Cart');
  }

  getWidth(catLength) {
    switch (catLength) {
      case 1:
        return {width: (width - 2 * HORIZONTALMARGIN) / 1}; //null//styles.width100;
      case 2:
        return {width: (width - (2 * HORIZONTALMARGIN + 12)) / 2}; //null//styles.width50;
      default:
        return {width: (width - (2 * HORIZONTALMARGIN + 24)) / 3.1};
    }
  }

  popularSocRenderItem(item) {
    var isArray = Array.isArray(item.unitSellQuantity);
    var cartItem = this.state.cartItem.items
      ? this.state.cartItem.items[item._id]
      : null;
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
          numberOfLines={2}
          style={styles.productName}>
          {item.brand}
        </AppText>
        <AppText
          adjustSpacing={true}
          fontType={SF_PRO_DISPLAY_MEDIUM}
          style={[styles.productDec, {textTransform: 'capitalize'}]}
          numberOfLines={1}>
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

  viewAll(props, id, title) {
    props.navigation.push('ViewAll', {
      title: title,
      vendorId: id,
      market: true,
    });
  }

  renderVendor(VendorItem, vendorIndex) {
    console.log('vendor', VendorItem);
    if (this.state.categoryList[VendorItem._id] !== undefined) {
      return (
        <>
          {this.state.categoryList[VendorItem._id].length > 0 ? (
            <View
              style={
                !this.state.outOfDeliverable
                  ? [styles.popularSociContainer, {opacity: 0.5}]
                  : styles.popularSociContainer
              }>
              <View style={styles.AllContainer}>
                <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.title}>
                  Popular in {VendorItem.name}
                </AppText>
                {this.state.categoryList[VendorItem._id].length > 0 ? (
                  <TouchableOpacity
                    style={styles.viewAllContainer}
                    onPress={() =>
                      this.viewAll(this.props, VendorItem._id, VendorItem.name)
                    }>
                    <AppText
                      fontType={SF_PRO_DISPLAY_BOLD}
                      style={styles.viewAll}>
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
                ) : null}
              </View>
              <FlatList
                data={this.state.categoryList[VendorItem._id].slice(0, 10)}
                showsHorizontalScrollIndicator={false}
                renderItem={({item}) => this.popularSocRenderItem(item)}
                ItemSeparatorComponent={() => <View style={styles.separator} />}
                keyExtractor={(item) => item._id.toString()}
                horizontal={true}
              />
            </View>
          ) : null}
        </>
      );
    }
  }

  fruitsOrVegRenderItem(item) {
    let widthStyle = this.getWidth(this.state.subCatLength);
    return (
      <TouchableOpacity
        style={[widthStyle, {marginRight: 12, marginVertical: 12}]}
        activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
        onPress={() => this.fruitsVegetablesClick(item)}>
        <View
          colors={['#FFFFFF', '#FFFFFF', '#E2F3EF']}
          style={[styles.cardView]}>
          <Image
            style={styles.prdImage}
            source={{
              uri: item.image != 'default.jpg' ? item.image : dafaultImageUri,
            }}
            resizeMode="contain"
          />
          <AppText
            fontType={SF_PRO_DISPLAY_MEDIUM}
            style={styles.prdName}
            numberOfLines={2}>
            {item.slug}
          </AppText>
        </View>
      </TouchableOpacity>
    );
  }

  renderGridItem(item, index) {
    var reg = /^(http|https):/;
    return (
      <TouchableOpacity
        style={styles.GridViewBlockStyle}
        onPress={() => this.viewAll(this.props, item._id, item.name)}>
        <Image
          style={[styles.gridImage, {backgroundColor: 'white'}]}
          source={
            reg.test(item.image)
              ? {uri: item.image}
              : require('../../images/serviceprd.png')
          }
          resizeMode="cover"
        />
        <AppText style={styles.gridName} fontType={SF_PRO_DISPLAY_BOLD}>
          {item.name}
        </AppText>
      </TouchableOpacity>
    );
  }

  render() {
    let rightActions = [
      {
        type: RightActionType.search,
      },
    ];

    return (
      <MasterView>
        <Header
          title={this.state.title}
          headerTitle={styles.headerTitle}
          leftAction={LeftActionType.back}
          navigation={this.props.navigation}
          rightActions={rightActions}
        />
        {this.state.isLoading ? (
          <View style={styles.progrssBar}>
            <Progressbar color={PRIMARY_COLOR} size="small" />
          </View>
        ) : this.state.vendorList.length > 0 ? (
          <ScrollView
            keyboardShouldPersistTaps={'handled'}
            showsVerticalScrollIndicator={false}>
            <View style={[styles.container]}>
              <View style={{paddingTop: '0%'}} />
              <AppSlider
                images={this.state.sliderImages}
                navigation={this.props.navigation}
              />

              <CardView style={styles.essentialContainer}>
                <AppText
                  fontType={SF_PRO_DISPLAY_BOLD}
                  style={styles.essentialsText}>
                  {/* {tilesValue.sectionTitle} */}Vendor List
                </AppText>
                <View style={styles.gridMainContainer}>
                  <FlatList
                    data={this.state.vendorList}
                    renderItem={({item, index}) =>
                      this.renderGridItem(item, index)
                    }
                    numColumns={2} //2
                    keyExtractor={(item) => item._id}
                  />
                </View>
              </CardView>

              <FlatList
                contentContainerStyle={{
                  paddingLeft: HORIZONTALMARGIN,
                  paddingRight: 2,
                }}
                data={this.state.vendorList}
                renderItem={({item, index}) => this.renderVendor(item, index)}
                ItemSeparatorComponent={() => <View style={styles.separator} />}
                keyExtractor={(item) => item._id.toString()}
              />
            </View>

            {/* <View style={styles.fruitsVegCont}>
                                <FlatList
                                    contentContainerStyle={{ paddingStart: HORIZONTALMARGIN }}
                                    horizontal={true}
                                    data={this.state.categoryList}
                                    showsHorizontalScrollIndicator={false}
                                    renderItem={({ item }) => this.fruitsOrVegRenderItem(item)}
                                    keyExtractor={(item) => item._id}
                                />
                            </View> */}
          </ScrollView>
        ) : (
          <Image
            style={styles.event}
            source={require('../../../assets/comingsoon.png')}
          />
        )}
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
        <CardSnakbar
          navigation={this.props.navigation}
          message="Proceed to pay"
          icon="cart-outline"
          onPress={this.goCart}
          isCart={true}
        />
        <OutOfStockAlert
          isShow={this.state.OutOfStock}
          onClose={() => {
            this.setState({OutOfStock: false});
          }}
        />
      </MasterView>
    );
  }
}
