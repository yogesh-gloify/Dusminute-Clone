import React, {Component, createRef} from 'react';
import {
  View,
  ScrollView,
  FlatList,
  TouchableOpacity,
  Image,
  DeviceEventEmitter,
  AppState,
  Text,
  Platform,
  Alert,
} from 'react-native';
import {
  MasterView,
  Header,
  AppText,
  LeftActionType,
  RightActionType,
  AppSlider,
  IconType,
  AppIcon,
  AppButton,
  CardView,
  ServicePopularInSocity,
  AppActionSheet,
  logEvent,
  ANALYTICS,
  Progressbar,
  calculateDicount,
  CustomAlert,
  CART_CHANGE,
  bannerType,
  CustomInfoPopup,
} from '../shared';
import styles from './style';
import Collapsible from 'react-native-collapsible';
import {
  TOUCHABLE_ACTIVE_OPACITY,
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY,
  SF_PRO_DISPLAY_MEDIUM,
  PRIMARY_COLOR,
  SF_PRO_DISPLAY_SEMIBOLD,
  HORIZONTALMARGIN,
  PRODUC_COLOR,
} from '../shared/AppTheme';
import Service from '../../utilities/Service';
import {
  setBanner,
  getCart,
  setCart,
  clearCart,
  getUser,
  getDeliverable,
} from '../../utilities/AppStorage';
import CardSnakbar from '../shared/components/cardSnakbar';
import Toast, {DURATION} from 'react-native-easy-toast';
import normalize from '../shared/Normalize';

var pageProps = {};
export default class ServiceSearchList extends Component{

    constructor(props) {
        super(props);
        pageProps = props.route.params;
        this.state = {
          serviceData : [],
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
        this.okButtonClick=this.okButtonClick.bind(this)
        this.cancelButtonClick=this.cancelButtonClick.bind(this)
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
    
      initPage() {
        this.getUser();
        this.getCartValue();
       
        this.getServiceSearchList();
        // this.getPopularData(pageProps.name);
      }
    
  onCartChange() {
    this.getCartValue();
  }

  getServiceSearchList(){
   
      Service.serviceById(pageProps.serviceId).then( response => {
        console.log("Hello",response)            
      
         
         this.setState({serviceData : response})
      })
  }

  getUser() {
    getUser().then((dbUser) => {
      if (dbUser != null) {
        var user = JSON.parse(dbUser);
        this.setState({user, currentStoreId: user.communityId._id});
        getDeliverable().then( (response) => {
       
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

  alreadyBook(item) {
    this.toast.show('Service already Added', 2000);
  }

    addToCart(item) {
        var count = 1;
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
          if (cartEntries[0][1].product) {
            //replace product to cart // check cart value [isProduct/isSevices]
            this.setState({alertVisible: true, replaceItem: item});
          } else {
            cartItem.items[item.service._id] = newCartItem;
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
          setCart(cart);
          this.setState({cartItem: cart}, () => {
            this.cartChange();
          });
        }
      }
    
      goCart() {
        this.props.navigation.push('Cart');
      }
      getCurrrentStorePrice(prices) {
        
        return prices;
      }
      priceSelct(index) {
        var serviceItem = this.state.serviceData;
     
    
        var itemIndex = serviceItem.findIndex(
          (s) => s.service._id == this.state.selectedItem.service._id,
        );
        serviceItem[itemIndex].selectedSizeIndex = index;
        this.changeType(serviceItem[itemIndex], index);
        this.setState(
          {
            serviceItem,
            baseSelect: false,
          },
          () => {
            this.closeSheet();
          },
        );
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
    
    
      closeSheet() {
        this.setState({selectedItem: {}});
        this.actionSheetRef.current.hide();
      }
    
      onDropDownPress(item, index) {
       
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
    
        this.setState({cartItem}, () => {
          this.cartChange();
        });
        setCart(cartItem);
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
                <AppText
                  numberOfLines={1}
                  fontType={SF_PRO_DISPLAY}
                  style={[styles.subItem]}>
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
                    disabled={true}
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

          {item.service.additionalDescription !== '' ? (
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
                  description={`${JSON.stringify(item.service.additionalDescription)}`}
                  okButtonClick={this.okInfoButtonClick.bind(this)}
                  cancelButtonClick={this.cancelInfoButtonClick.bind(this)}
                />
              ) : (
                <></>
              )}
              <TouchableOpacity
                style={{
                  borderRadius: 40 / 2,
                  height: 20,
                  width: 20,
                  position: 'absolute',
                  right: 10,
                  bottom: '90%',
                  borderWidth: 3,
                  borderStyle : 'solid',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                onPress={() => {
                  this.setState({
                    infoVisible: true,
                    currentInfoId: item.service._id,
                  });
          
                }}>
                <AppText style={{fontSize: 10}}>i</AppText>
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
              {/* <AppText
                fontType={SF_PRO_DISPLAY_SEMIBOLD}
                style={styles.offerPrice}>
                ₹ {price[0].discountedPrice}{' '}
              </AppText>
              {price[0].maxPrice !== price[0].discountedPrice ? (
                <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.price}>
                  ₹ {price[0].maxPrice}
                </AppText>
              ) : null} */}
              {!cartItem ? (
                <AppButton
                  text={
                    item.service.type.toLowerCase() == 'bhk' ||
                    item.service.type.toLowerCase() == 'exact'
                      ? 'Book now'
                      : 'Add'
                  }
                  style={
                    !this.state.outOfDeliverable
                      ? [
                          item.service.type.toLowerCase() == 'bhk' ||
                          item.service.type.toLowerCase() == 'exact'
                            ? styles.bookNowButtonDisable
                            : styles.addNowButtonDisable,
                          // {
                          //   bottom:
                          //     item.service.type.toLowerCase() == 'bhk' || item.service.type.toLowerCase() == 'exact'
                          //       ? 5
                          //       : undefined,
                          //   backgroundColor: 'black',
                          // },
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
                 disabled={true}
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
  render(){
      return(
          <MasterView>
             <Header title="Popular Service" headerTitle={styles.headerTitle}   leftAction={LeftActionType.back}  navigation={this.props.navigation}/>
              {this.state.serviceData.length > 0 ? (
             <View style={styles.container}>
             <ScrollView
               contentContainerStyle={{
                 marginTop: HORIZONTALMARGIN,
                 paddingBottom: HORIZONTALMARGIN,
               }}>
            <View>
              {this.state.serviceData.map((item, index) =>
                this.serviceSubItemRenderItem(item, index),
              )}
              </View>
            </ScrollView>
            <CustomAlert
          isShow={this.state.alertVisible}
          title="Replace cart items?"
          description={`Your cart already contains products. Do you want to discard the selection & add new category?`}
          cancelButton="No"
          okButton="Yes"
          okButtonClick={this.okButtonClick.bind(this)}
          cancelButtonClick={this.cancelButtonClick.bind(this)}
        />
              <CardSnakbar
              navigation={this.props.navigation}
              message="Proceed to pay"
              icon="cart-outline"
              onPress={this.goCart}
              isCart={true}
            />
             <Toast
          ref={(toast) => (this.toast = toast)}
          style={{backgroundColor: 'green'}}
          textStyle={{color: 'white', fontFamily: SF_PRO_DISPLAY}}
          positionValue={140}
          fadeInDuration={750}
          fadeOutDuration={1000}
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
            
          ) : (
            <View>
                <Text>No Products found</Text>
            </View>  
          )
  }
          </MasterView>
      )
  }

}