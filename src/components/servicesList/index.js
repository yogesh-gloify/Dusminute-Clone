import React, {Component, createRef} from 'react';
import {
  AppState,
  DeviceEventEmitter,
  FlatList,
  Image,
  Platform,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import Collapsible from 'react-native-collapsible';
import Toast from 'react-native-easy-toast';
import {
  clearCart,
  getCart,
  getDeliverable,
  getUser,
  setBanner,
  setCart,
} from '../../utilities/AppStorage';
import Service from '../../utilities/Service';
import {
  ANALYTICS,
  AppActionSheet,
  AppButton,
  AppIcon,
  AppSlider,
  AppText,
  CART_CHANGE,
  CardView,
  CustomAlert,
  CustomInfoPopup,
  Header,
  IconType,
  LeftActionType,
  MasterView,
  Progressbar,
  RightActionType,
  ServicePopularInSocity,
  calculateDicount,
  logEvent,
} from '../shared';
import {
  HORIZONTALMARGIN,
  PRIMARY_COLOR,
  SF_PRO_DISPLAY,
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY_MEDIUM,
  SF_PRO_DISPLAY_SEMIBOLD,
  TOUCHABLE_ACTIVE_OPACITY,
} from '../shared/AppTheme';
import CardSnakbar from '../shared/components/cardSnakbar';
import styles from './style';
const serviceItem = [
  {
    id: 1,
    serviceName: 'House Audit',
    subItem: [{id: 1, name: 'Aata, flours and sooji'}],
  },
  {
    id: 2,
    serviceName: 'Plumber',
    subItem: [{id: 1, name: 'Rice and Rice products'}],
  },
  {
    id: 3,
    serviceName: 'Electrician',
    subItem: [{id: 1, name: 'Dals/Pulses'}],
  },
  {id: 4, name: 'Fruits', subItem: [{id: 1, name: 'Vegetables'}]},
  {id: 5, serviceName: 'Carpenter', subItem: [{id: 1, name: 'Vegetables'}]},
];

var pageProps = {};
export default class ServiceList extends Component {
  constructor(props) {
    super(props);
    pageProps = props.route.params;
    this.state = {
      sliderImages: [],
      serviceItemMain: [],
      serviceItem: [],
      countTotal: 0,
      amountTotal: 0,
      isLoading: true,
      options: [],
      selectedItem: {},
      cartItem: {},
      alertVisible: false,
      replaceItem: {},
      currentStoreId: '',
      outOfDeliverable: false,
      user: {},
      isExpanLoding: false,
      baseSelect: true,
      currentSelectedId: null,
      infoVisible: false,
      currentInfoId: null,
      popularData: [],
    };
    this.actionSheetRef = createRef();
    this.actionSheetRef2 = createRef();
    this.closeSheet = this.closeSheet.bind(this);
    this.priceSelct = this.priceSelct.bind(this);
    this.onDropDownPress = this.onDropDownPress.bind(this);
    this.goCart = this.goCart.bind(this);
    this.handleAppStateChange = this.handleAppStateChange.bind(this);
  }

  componentDidMount() {
    logEvent(ANALYTICS.ServiceList, ANALYTICS.Services);
    this.initPage();
    this.changeCartEvent = DeviceEventEmitter.addListener(
      CART_CHANGE,
      this.onCartChange.bind(this),
    );
    AppState.addEventListener('change', this.handleAppStateChange);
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

  async initPage() {
    this.getUser();
    this.getCartValue();
    this.getbannerList();
    await this.getServiceList();
    await this.getPopularData(pageProps.name);
  }

  onCartChange() {
    this.getCartValue();
  }

  getUser() {
    getUser().then((dbUser) => {
      if (dbUser != null) {
        var user = JSON.parse(dbUser);
        this.setState({user, currentStoreId: user.communityId._id});
        getDeliverable().then((response) => {
          console.log('response is', response);
          var outDelivery = JSON.parse(response);
          this.setState({outOfDeliverable: true});
        });
      }
    });
  }

  getCartValue() {
    getCart().then((dbCart) => {
      if (dbCart != null) {
        var cartItem = JSON.parse(dbCart);
        this.setState({cartItem});
      } else {
        this.setState({cartItem: {}});
      }
    });
  }

  getbannerList() {
    let params = {
      screenType: 'services' + '-' + pageProps.service._id,
    };
    Service.publishBannerList(params).then((response) => {
      if (response.success) {
        setBanner(response.data);
        // sliderImage.map((x) => {

        //   if (x.screenType) {
        //     for (let index = 0; index < x.screenType.length; index++) {
        //       const element = x.screenType[index];
        //       var splitedImage = element.split('-');
        //       if (
        //         splitedImage.length > 1 &&
        //         splitedImage[0] === bannerType.services &&
        //         splitedImage[1] === pageProps.service._id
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

  async getPopularData(route) {
    this.setState({
      isLoading: true,
    });

    let param = {
      page: route,
    };
    Service.getPopularListServices(param)
      .then((response) => {
        console.log('popppservvv', response);
        // Alert.alert('Call');
        this.setState({popularData: response.data, isLoading: false});
      })
      .catch((err) => {
        console.log('popular Data', err);
        this.setState({
          isLoading: false,
        });
      });
  }

  async getServiceList() {
    this.setState({isLoading: true}, () => {
      Service.getServiceCategoryListByParent(pageProps.service._id).then(
        (response) => {
          if (response.success) {
            var serviceList = response.data;

            var serviceItemMain = response.data;

            this.setState({
              serviceItemMain,
            });
          } else {
            this.setState({
              serviceItemMain: [],
            });
          }
        },
      );
    });
  }

  goCart() {
    this.props.navigation.push('Cart');
  }

  priceSelct(index) {
    var serviceItem = this.state.serviceItem;
    var cartItem = this.state.cartItem;

    if (
      cartItem.items &&
      cartItem?.items[this.state?.selectedItem?.service._id]
    ) {
      delete cartItem?.items[this.state?.selectedItem.service._id];
    }

    var itemIndex = serviceItem.findIndex(
      (s) => s.service._id == this.state.selectedItem.service._id,
    );
    serviceItem[itemIndex].selectedSizeIndex = index;
    this.changeType(serviceItem[itemIndex], index);
    setCart(cartItem);
    this.setState(
      {
        serviceItem,
        cartItem,
        baseSelect: false,
      },
      () => {
        this.cartChange();
        this.closeSheet();
      },
    );
  }

  closeSheet() {
    this.setState({selectedItem: {}});
    this.actionSheetRef.current.hide();
  }

  onDropDownPress(item, index) {
    console.log('service##', this.state.cartItem);
    this.setState({
      currentSelectedId: null,
    });

    var serviceItem = this.state.serviceItem;

    var options = [];
    var type = this.getCurrrentStorePrice(item.price);
    type.map((t, index) => {
      options.push({
        type: t.variance,
        price: t.maxPrice,
        priceDiscounted: t.discountedPrice,
      });
    });
    this.setState({options, selectedItem: item, serviceItem}, () => {
      this.actionSheetRef.current.setModalVisible();
    });
  }

  expandList(item, index) {
    Service.getServicesListPublishedByCategory(item._id).then((response) => {
      if (response.success) {
        var serviceList = response.data;
        // var serviceItem = serviceList;

        var serviceItem = [];
        serviceList.map((ser) => {
          serviceItem.push(ser);
        });

        if (this.state.cartItem.items) {
          serviceItem = serviceItem.map((service, index) => {
            service.selectedSizeIndex = this.state.cartItem.items[service._id]
              ? this.state.cartItem.items[service._id].service.selectedSizeIndex
              : 0;
            return service;
          });
        }
        this.setState({serviceItem, isExpanLoding: false});
        var serviceItemMain = this.state.serviceItemMain;
        var isTrue = item.isExpand;
        serviceItemMain.map((x) => (x.isExpand = false));
        item.isExpand = isTrue ? false : true;
        serviceItemMain[index] = item;
        this.setState({serviceItemMain});

        // this.setState({ serviceItem });
      } else {
        this.setState({serviceItem: [], isExpanLoding: false});
      }
    });

    // var serviceItem = this.state.serviceItem;
  }

  okButtonClick() {
    clearCart();
    this.setState({alertVisible: false, cartItem: {}}, () => {
      this.addToCart(this.state.replaceItem);
    });
  }

  okInfoButtonClick() {
    this.setState({infoVisible: false});
  }

  cancelInfoButtonClick() {
    this.setState({infoVisible: false});
  }

  cancelButtonClick() {
    this.setState({alertVisible: false});
  }

  cartChange() {
    this.changeCartEvent = DeviceEventEmitter.emit(CART_CHANGE);
  }

  alreadyBook(item) {
    // this.toast.show('Service already Added', 2000);
    var cartItem = this.state.cartItem;

    if (cartItem.items[item?.service._id]) {
      delete cartItem?.items[item?.service._id];
    }
    setCart(cartItem);
    this.setState({cartItem}, () => {
      this.cartChange();
    });
  }

  addToCart(item) {
    var count = 1;
    console.log('Serviceitem', item);
    var priceDetail = this.getCurrrentStorePrice(item.price);
    var type = Object.keys(priceDetail)[item.selectedSizeIndex || 0];
    var isBhkService =
      item.service.type.toLowerCase() == 'bhk' ||
      item.service.type.toLowerCase() == 'exact';

    var newCartItem = {
      service: {
        ...item.service,
        price: item.price,
        totalAmount:
          (isBhkService
            ? priceDetail[type].discountedPrice
            : priceDetail[0].discountedPrice) * count,
      },
      count: count,
      selectSizeType: type,
    };

    var cartValue = {
      amountTotal:
        (isBhkService
          ? priceDetail[type].priceDiscounted
          : priceDetail[0].discountedPrice) * count,
      deliveryCharges: 0,
      couponDiscount: 0,
      couponName: null,
    };
    var cart = {
      ...cartValue,
      items: {
        [item.service._id]: newCartItem,
      },
    };

    var cartItem = this.state.cartItem;
    if (cartItem.items && Object.keys(cartItem.items).length > 0) {
      var cartEntries = Object.entries(cartItem.items);
      console.log('====================================');
      console.log('cartEntriesWWW', cartEntries[0]);
      console.log('====================================');
      if (cartEntries[0][1].product) {
        //replace product to cart // check cart value [isProduct/isSevices]
        this.setState({alertVisible: true, replaceItem: item});
      }
      if (
        cartEntries[0][1].product?.vendorId !== item?.vendorId &&
        this.props.pageProps !== undefined
      ) {
        //replace product to cart // check cart value [isProduct/isSevices]
        this.setState({alertVisible: true, replaceItem: item});
      } else {
        cartItem.items[item.service._id] = newCartItem;
        console.log('CARTTTTTTT1111www', cartItem);
        setCart(cartItem);
        this.setState({cartItem}, () => {
          this.cartChange();
        });
      }
    } else {
      var cart = {
        ...cartValue,
        items: {
          [item.service._id]: newCartItem,
        },
      };
      console.log('CARTTTTTTT22222', cart);
      setCart(cart);
      this.setState({cartItem: cart}, () => {
        this.cartChange();
      });
    }
  }

  addSubItem(item, cartItem, isAdd) {
    var count = cartItem.count;
    var priceDetail = this.getCurrrentStorePrice(item.price);
    var type = Object.keys(priceDetail)[item.selectedSizeIndex || 0];
    var isBhkService =
      item.service.type.toLowerCase() == 'bhk' ||
      item.service.type.toLowerCase() == 'exact';
    if (isAdd) {
      count += 1;
    } else {
      count -= 1;
    }
    var cartItem = this.state.cartItem;
    if (count > 0) {
      cartItem.items[item.service._id].count = count;
      cartItem.items[item.service._id].selectSizeType = type;
      cartItem.items[item.service._id].service.selectedSizeIndex =
        item.service.selectedSizeIndex || 0;
      cartItem.items[item.service._id].service.totalAmount =
        (isBhkService
          ? priceDetail[type].priceDiscounted
          : priceDetail[0].discountedPrice) * count;
    } else {
      delete cartItem.items[item.service._id];
    }
    setCart(cartItem);
    this.setState({cartItem}, () => {
      this.cartChange();
    });
  }

  changeType(item, selectedSlotIndex) {
    var cartItem = this.state.cartItem;
    if (cartItem && cartItem.items) {
      var item = cartItem.items[item._id];
      if (item) {
        var priceDetail = this.getCurrrentStorePrice(item.service[0].price);
        var type = Object.keys(priceDetail)[selectedSlotIndex];
        var isBhkService =
          item.service.serviceType.toLowerCase() == 'bhk' ||
          item.service.serviceType.toLowerCase() == 'exact';
        item.service.selectedSizeIndex = selectedSlotIndex;
        item.selectSizeType = type;
        item.service.totalAmount =
          (isBhkService
            ? priceDetail[type].priceDiscounted
            : priceDetail.priceDiscounted) * item.count;
        setCart(cartItem);
        this.setState({cartItem}, () => {
          this.cartChange();
        });
      }
    }
  }

  getCurrrentStorePrice(prices) {
    return prices;
  }

  serviceSubSecondItem(item) {
    return (
      <View style={styles.subItemContainer}>
        <View style={styles.prdContainer}>
          <View>
            <Image
              style={styles.prdImage}
              source={require('../../images/serviceprd.png')}
            />
          </View>
          <View style={{flex: 1}}>
            <View style={styles.prdNameContainer}>
              <AppText fontType={SF_PRO_DISPLAY} style={styles.subItem}>
                Tap
              </AppText>
              <View>
                <AppText
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={styles.offerText}>
                  5% OFF
                </AppText>
              </View>
            </View>
            <View style={styles.subItemBottomContainer}>
              <AppText
                fontType={SF_PRO_DISPLAY_SEMIBOLD}
                style={styles.offerPrice}>
                ₹ 190
              </AppText>
              <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.price}>
                ₹ 200
              </AppText>
              <View style={styles.addButtonContainer}>
                {/* <AppButton text="Add" style={styles.btnAdd} textStyle={styles.btnBook} /> */}
                <AppButton
                  style={[styles.btnText, styles.leftButton]}
                  text="-"
                />
                <AppText
                  fontType={SF_PRO_DISPLAY_BOLD}
                  style={[styles.btnText, styles.qty]}>
                  1
                </AppText>
                <AppButton
                  style={[styles.btnText, styles.rightButton]}
                  text="+"
                />
              </View>
            </View>
          </View>
        </View>
      </View>
    );
  }

  serviceSubItemRenderItem(item, index) {
    var price = this.getCurrrentStorePrice(item.price);
    var cartItem = this.state.cartItem.items
      ? this.state.cartItem.items[item.service._id]
      : null;

    var type =
      item.service.type.toLowerCase() == 'bhk' ||
      item.service.type.toLowerCase() == 'exact'
        ? Object.keys(item.price)[item.selectedSizeIndex || 0]
        : 0; //cartItem ? cartItem.service.selectedSizeIndex || 0 :

    return (
      <View style={[styles.subItemContainer]}>
        <View style={[styles.prdContainer]}>
          <View style={styles.imageCard}>
            <Image
              style={styles.prdImage}
              source={{uri: `${item.service.image}`}}
            />
          </View>
          <View style={{flex: 1}}>
            <View style={[styles.prdNameContainer, {}]}>
              <View
                fontType={SF_PRO_DISPLAY}
                style={[styles.subItem2]}
                numberOfLines={2}>
                <AppText fontType={SF_PRO_DISPLAY} style={[styles.subItem]}>
                  {item.service.serviceName}
                </AppText>

                {item.service.type.toLowerCase() == 'bhk' ||
                item.service.type.toLowerCase() == 'exact' ? (
                  <AppText
                    fontType={SF_PRO_DISPLAY_MEDIUM}
                    style={styles.offerText}>
                    {calculateDicount(
                      price[type].maxPrice,
                      price[type].discountedPrice,
                    )}
                    % OFF
                  </AppText>
                ) : calculateDicount(
                    price[0].maxPrice,
                    price[0].discountedPrice,
                  ) !== 0 ? (
                  <AppText
                    fontType={SF_PRO_DISPLAY_MEDIUM}
                    style={styles.offerText}>
                    {calculateDicount(
                      price[0].maxPrice,
                      price[0].discountedPrice,
                    )}
                    % OFF
                  </AppText>
                ) : null}
              </View>
            </View>
            {item.service.type.toLowerCase() == 'bhk' ||
            item.service.type.toLowerCase() == 'exact' ? (
              <View style={styles.subItemBottomContainer}>
                <AppText fontType={SF_PRO_DISPLAY} style={styles.sizelbl}>
                  Select size
                </AppText>
                <TouchableOpacity
                  activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
                  style={[
                    styles.dropdowContainer,
                    {
                      width:
                        item.price[type].variance.length >= 25
                          ? '60%'
                          : undefined,
                    },
                  ]}
                  onPress={() => this.onDropDownPress(item, index)}>
                  <AppText
                    fontType={SF_PRO_DISPLAY_MEDIUM}
                    style={styles.drdTitle}>
                    {
                      // this.state.baseSelect
                      //   ? 'Select'
                      //   :
                      item.price[type].variance.toLowerCase()
                    }{' '}
                  </AppText>
                  <AppIcon
                    iconType={IconType.materialIcons}
                    name="keyboard-arrow-down"
                    color={PRIMARY_COLOR}
                    size={16}
                  />
                </TouchableOpacity>
              </View>
            ) : (
              <View style={[styles.bookContainer]}>
                <AppText
                  fontType={SF_PRO_DISPLAY_SEMIBOLD}
                  style={styles.offerPrice}>
                  ₹ {price[0].discountedPrice}{' '}
                </AppText>
                {price[0].maxPrice !== price[0].discountedPrice ? (
                  <AppText
                    fontType={SF_PRO_DISPLAY_MEDIUM}
                    style={styles.price}>
                    ₹ {price[0].maxPrice}
                  </AppText>
                ) : null}
                {!cartItem ? (
                  <AppButton
                    text={'Add'}
                    style={
                      !this.state.outOfDeliverable
                        ? item.service.type.toLowerCase() == 'bhk' ||
                          item.service.type.toLowerCase() == 'exact'
                          ? styles.bookNowButtonDisable
                          : styles.addNowButtonDisable
                        : item.service.type.toLowerCase() == 'bhk' ||
                          item.service.type.toLowerCase() == 'exact'
                        ? styles.bookNowButton
                        : styles.addNowButton
                    }
                    textStyle={
                      !this.state.outOfDeliverable
                        ? styles.btnBookDisable
                        : styles.btnBook
                    }
                    onPress={() => {
                      if (this.state.outOfDeliverable) {
                        this.addToCart(item);
                      }
                    }}
                  />
                ) : item.service.type.toLowerCase() == 'bhk' ||
                  item.service.type.toLowerCase() == 'exact' ? (
                  <AppButton
                    text="Added"
                    style={
                      item.service.type.toLowerCase() == 'bhk' ||
                      item.service.type.toLowerCase() == 'exact'
                        ? styles.bookNowButtonDisable
                        : styles.addNowButtonDisable
                    }
                    textStyle={
                      !this.state.outOfDeliverable
                        ? styles.btnBookDisable
                        : styles.btnBook
                    }
                    onPress={() => {
                      if (this.state.outOfDeliverable) {
                        this.alreadyBook(item);
                      }
                    }}
                  />
                ) : (
                  <View style={styles.addButtonContainer}>
                    <AppButton
                      style={[styles.btnText, styles.leftButton]}
                      text="-"
                      onPress={() => {
                        this.addSubItem(item, cartItem, false);
                      }}
                    />
                    <AppText
                      fontType={SF_PRO_DISPLAY_BOLD}
                      style={[styles.btnText, styles.qty]}>
                      {cartItem.count}
                    </AppText>
                    <AppButton
                      style={[styles.btnText, styles.rightButton]}
                      text="+"
                      onPress={() => {
                        this.addSubItem(item, cartItem, true);
                      }}
                    />
                  </View>
                )}
              </View>
            )}
          </View>
        </View>

        <View style={[styles.prdDetail]}>
          {item.service.serviceDescription ? (
            <>
              <AppText
                style={styles.descriptionHeadingName}
                fontType={SF_PRO_DISPLAY_BOLD}>
                Services provided
              </AppText>
              <AppText
                fontType={SF_PRO_DISPLAY}
                style={[styles.provider, {paddingTop: 10}]}>
                {/* {item.service.serviceDescription.length} */}
                {/* {item.description} */}•{' '}
                {Platform.OS === 'ios'
                  ? item.service.serviceDescription.replace(/[\n]/g, `\r\n• `)
                  : item.service.serviceDescription.replace(
                      /[\n]/g,
                      `\r\n\n• `,
                    )}
              </AppText>
            </>
          ) : null}

          {item.service.additionalDescription.length !== 0 ? (
            <>
              {/* <CustomInfoPopup
                title="Additional Info"
                actionSheetRef={this.actionSheetRef2}
                closeSheet={() => {
                  this.actionSheetRef2.current.hide();
                }}
                description={`${item.service.additionalDescription}`}
              /> */}
              {this.state.currentInfoId === item.service._id ? (
                <CustomInfoPopup
                  isShow={this.state.infoVisible}
                  title="Additional Info"
                  description={`${JSON.stringify(
                    item.service.additionalDescription,
                  )}`}
                  okButtonClick={this.okInfoButtonClick.bind(this)}
                  cancelButtonClick={this.cancelInfoButtonClick.bind(this)}
                />
              ) : (
                <></>
              )}
              <TouchableOpacity
                style={{
                  borderRadius: 50 / 2,
                  height: 20,
                  width: 20,
                  position: 'absolute',
                  right: 10,
                  bottom: '90%',
                  borderWidth: 2,
                  borderStyle: 'solid',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                onPress={() => {
                  this.setState({
                    infoVisible: true,
                    currentInfoId: item.service._id,
                  });
                }}>
                <AppText style={{fontSize: 10, fontWeight: 'bold'}}>i</AppText>
              </TouchableOpacity>
            </>
          ) : (
            <></>
          )}
          {/* <AppText fontType={SF_PRO_DISPLAY} style={styles.desc}>• Complete inspection and servicing for all major/ minor repairs</AppText>
                <AppText fontType={SF_PRO_DISPLAY} style={[styles.desc, styles.des2]}>• Plumber | Electrician | Carpenter</AppText> */}
          {item.service.type.toLowerCase() == 'bhk' ||
          item.service.type.toLowerCase() == 'exact' ? (
            <View style={[styles.bookContainer, {paddingBottom: '2%'}]}>
              {item.service.type.toLowerCase() == 'bhk' ||
              item.service.type.toLowerCase() == 'exact' ? (
                <AppText
                  fontType={SF_PRO_DISPLAY_SEMIBOLD}
                  style={styles.offerPrice}>
                  ₹ {item.price[type].discountedPrice}{' '}
                </AppText>
              ) : (
                // <AppText
                //   fontType={SF_PRO_DISPLAY_SEMIBOLD}
                //   style={styles.offerPrice}>
                //   ₹ {price.priceDiscounted}{' '}
                // </AppText>
                <></>
              )}
              {item.service.type.toLowerCase() == 'bhk' ||
              item.service.type.toLowerCase() == 'exact' ? (
                item.price[type].discountedPrice ? (
                  <AppText
                    fontType={SF_PRO_DISPLAY_MEDIUM}
                    style={styles.price}>
                    ₹ {item.price[type].maxPrice}
                  </AppText>
                ) : null
              ) : (
                <></>
              )}

              {!cartItem ? (
                <AppButton
                  text={
                    item.service.type.toLowerCase() == 'bhk' ||
                    item.service.type.toLowerCase() == 'exact'
                      ? 'Add'
                      : 'Add'
                  }
                  style={
                    !this.state.outOfDeliverable
                      ? [
                          item.service.type.toLowerCase() == 'bhk' ||
                          item.service.type.toLowerCase() == 'exact'
                            ? styles.bookNowButtonDisable
                            : styles.addNowButtonDisable,
                        ]
                      : [
                          item.service.type.toLowerCase() == 'bhk' ||
                          item.service.type.toLowerCase() == 'exact'
                            ? styles.bookNowButton
                            : styles.addNowButton,
                        ]
                  }
                  textStyle={
                    !this.state.outOfDeliverable
                      ? [styles.btnBookDisable]
                      : [styles.btnBook]
                  }
                  onPress={() => {
                    if (this.state.outOfDeliverable) {
                      this.addToCart(item);
                    }
                  }}
                />
              ) : item.service.type.toLowerCase() == 'bhk' ||
                item.service.type.toLowerCase() == 'exact' ? (
                <AppButton
                  text="Added"
                  style={
                    item.service.type.toLowerCase() == 'bhk' ||
                    item.service.type.toLowerCase() == 'exact'
                      ? styles.bookNowButtonDisable
                      : styles.addNowButtonDisable
                  }
                  textStyle={
                    !this.state.outOfDeliverable
                      ? styles.btnBookDisable
                      : styles.btnBook
                  }
                  onPress={() => {
                    if (this.state.outOfDeliverable) {
                      this.alreadyBook(item);
                    }
                  }}
                />
              ) : (
                <View style={styles.addButtonContainer}>
                  <AppButton
                    style={[styles.btnText, styles.leftButton]}
                    text="-"
                    onPress={() => {
                      this.addSubItem(item, cartItem, false);
                    }}
                  />
                  <AppText
                    fontType={SF_PRO_DISPLAY_BOLD}
                    style={[styles.btnText, styles.qty]}>
                    {cartItem.count}
                  </AppText>
                  <AppButton
                    style={[styles.btnText, styles.rightButton]}
                    text="+"
                    onPress={() => {
                      this.addSubItem(item, cartItem, true);
                    }}
                  />
                </View>
              )}
            </View>
          ) : null}
        </View>
        <View style={styles.divider} />
      </View>
    );
  }

  serviceRenderItem(item, parentIndex) {
    return (
      <View style={styles.serviceCollapseTitle}>
        <TouchableOpacity
          activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
          onPress={() => {
            this.expandList(item, parentIndex);
          }}>
          <View style={styles.serviceItem}>
            <AppText style={styles.serviceName} fontType={SF_PRO_DISPLAY_BOLD}>
              {item.name}
            </AppText>
            {item.isExpand ? (
              <AppIcon
                style={styles.drowdowArrow}
                iconType={IconType.materialIcons}
                name="keyboard-arrow-up"
                size={20}
              />
            ) : (
              <AppIcon
                style={styles.drowdowArrow}
                iconType={IconType.materialIcons}
                name="keyboard-arrow-down"
                size={20}
              />
            )}
          </View>
        </TouchableOpacity>

        <Collapsible collapsed={!item.isExpand}>
          {/* <View style={[styles.subItemContainer, { paddingBottom: 10 }]}>
            {item.description ? (
              <AppText
                fontType={SF_PRO_DISPLAY}
                style={[styles.provider, { paddingTop: 5 }]}
              >
                {item.description}
              </AppText>
            ) : null}
          </View> */}
          {this.state.serviceItem.length > 0 ? (
            <View>
              {this.state.serviceItem.map((item, index) =>
                this.serviceSubItemRenderItem(item, parentIndex),
              )}
            </View>
          ) : (
            <View style={[styles.subItemContainer, {paddingBottom: 10}]}>
              {/* {this.state.isExpanLoding? */}
              {/* <Progressbar color={PRIMARY_COLOR} size="small" /> */}
              {/* : */}
              <AppText
                style={styles.serviceName}
                fontType={SF_PRO_DISPLAY_BOLD}>
                No Service Found
              </AppText>
              {/* } */}
            </View>
          )}
        </Collapsible>
      </View>
    );
  }

  // renderServicePop(){
  //   return(

  //   )
  // }

  render() {
    let rightActions = [
      {
        type: RightActionType.search,
      },
    ];
    return (
      <MasterView>
        <Header
          title={pageProps.service.name}
          headerTitle={styles.headerTitle}
          leftAction={LeftActionType.back}
          navigation={this.props.navigation}
          rightActions={rightActions}
        />
        {console.log('serviceItem', this.state.cartItem)}
        {this.state.isLoading ? (
          <View style={styles.progrssBar}>
            <Progressbar color={PRIMARY_COLOR} size="small" />
          </View>
        ) : (
          <View style={styles.container}>
            <ScrollView
              contentContainerStyle={{
                marginTop: HORIZONTALMARGIN,
                paddingBottom: HORIZONTALMARGIN,
              }}>
              <View>
                <AppSlider
                  images={this.state.sliderImages}
                  navigation={this.props.navigation}
                />
                {this.state.serviceItemMain.length > 0 ? (
                  <View style={styles.serviceListContainer}>
                    <FlatList
                      data={this.state.serviceItemMain}
                      renderItem={({item, index}) =>
                        this.serviceRenderItem(item, index)
                      }
                      keyExtractor={(item) => item._id.toString()}
                    />
                  </View>
                ) : (
                  <View style={styles.noItemContainer}>
                    <AppText fontType={SF_PRO_DISPLAY}>
                      No service available
                    </AppText>
                  </View>
                )}
                <CardView style={styles.cardView}>
                  <AppText
                    style={styles.whyusTitle}
                    fontType={SF_PRO_DISPLAY_MEDIUM}>
                    Why us?
                  </AppText>
                  <View style={styles.whyItem}>
                    <Image size={18} source={require('../../images/why.png')} />
                    <AppText
                      style={styles.whyusText}
                      fontType={SF_PRO_DISPLAY_MEDIUM}>
                      Trusted and skilled professionals
                    </AppText>
                  </View>

                  <View style={styles.whyItem}>
                    <Image
                      style={{height: 65, width: 65}}
                      source={require('../../images/days_service.png')}
                    />
                    <AppText
                      style={styles.whyusText}
                      fontType={SF_PRO_DISPLAY_MEDIUM}>
                      30 days service warranty
                    </AppText>
                  </View>
                  <View style={styles.whyItem}>
                    <Image
                      style={{height: 65, width: 65}}
                      source={require('../../images/transparent_up.png')}
                    />
                    <AppText
                      style={styles.whyusText}
                      fontType={SF_PRO_DISPLAY_MEDIUM}>
                      Transparent and upfront prices
                    </AppText>
                  </View>
                  <View style={[styles.whyItem, styles.whyBottomItem]}>
                    <Image
                      style={{height: 65, width: 65}}
                      source={require('../../images/quick_around.png')}
                    />
                    <AppText
                      style={styles.whyusText}
                      fontType={SF_PRO_DISPLAY_MEDIUM}>
                      Quick turnaround time
                    </AppText>
                  </View>
                </CardView>
                {/* popular in socity */}

                <ServicePopularInSocity
                  navigation={this.props.navigation}
                  user={this.state.user}
                  data={this.state.popularData}
                />
                {/* {this.renderServicePop()} */}
              </View>
            </ScrollView>
            {/* <View style={styles.snakbarContainer}>
                        <TouchableOpacity activeOpacity={TOUCHABLE_ACTIVE_OPACITY} style={styles.snakbarView} onPress={this.goCart}>
                            <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.scankText}>2 items | ₹ 200</AppText>
                            <AppText fontType={SF_PRO_DISPLAY} style={styles.processPayText}>Proceed to pay</AppText>
                            <AppIcon iconType={IconType.materialCommunityIcons} name="cart-outline" size={24} color="white" />
                        </TouchableOpacity>
                    </View> */}
            <CardSnakbar
              navigation={this.props.navigation}
              message="Proceed to pay"
              icon="cart-outline"
              onPress={this.goCart}
              isCart={true}
            />
            <AppActionSheet
              title="Select type"
              options={this.state.options}
              actionSheetRef={this.actionSheetRef}
              closeSheet={this.closeSheet}
              active={this.state.selectedItem.selectedSizeIndex || 0}
              onSelect={this.priceSelct}
            />
          </View>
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
        <Toast
          ref={(toast) => (this.toast = toast)}
          style={{backgroundColor: 'green'}}
          textStyle={{color: 'white', fontFamily: SF_PRO_DISPLAY}}
          positionValue={140}
          fadeInDuration={750}
          fadeOutDuration={1000}
        />
      </MasterView>
    );
  }
}
