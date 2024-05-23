import React, {Component} from 'react';
import {
  AppState,
  DeviceEventEmitter,
  FlatList,
  Image,
  Modal,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import Toast from 'react-native-simple-toast';
import {
  ANALYTICS,
  AppButton,
  AppIcon,
  AppText,
  CART_CHANGE,
  COMMUNITY_CHANGE,
  CustomAlert,
  Header,
  IconType,
  LeftActionType,
  MasterView,
  Progressbar,
  RightActionType,
  logEvent,
} from '../shared';
import styles from './style';

import {Rating} from '@kolking/react-native-rating';
import moment from 'moment';
import Collapsible from 'react-native-collapsible';
import Slider from 'react-native-slider';
import HelpCenter from '../../images/helpcenter.svg';
import SubIcon from '../../images/icons/sub.svg';
import WalletIcon from '../../images/icons/wallet.svg';
import {
  clearAsync,
  getAccessToken,
  getUser,
  setCart,
  setUser,
} from '../../utilities/AppStorage';
import {wsBaseUri} from '../../utilities/HttpUtility';
import Service, {enums} from '../../utilities/Service';
import withContext from '../hocs/withContext';
import {
  HORIZONTALMARGIN,
  PRIMARY_COLOR,
  PRODUC_COLOR,
  SECONDRY_COLOR,
  SF_PRO_DISPLAY,
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY_MEDIUM,
  SF_PRO_DISPLAY_SEMIBOLD,
  TOUCHABLE_ACTIVE_OPACITY,
  YELLOW_COLOR,
} from '../shared/AppTheme';
import style from '../shared/header/style';
import {
  GroceryBadge,
  ModifiedOrderStmt,
  ServiceBadge,
  SubBadge,
} from './../orderHistory/HistoryComponent';

var displayProduct = 2;
var pageProps = {};
var isPressable = true;

class Profile extends Component {
  constructor(props) {
    super(props);
    pageProps = props?.route.params;
    this.flatListRef = null;
    this.state = {
      user: {},
      isCancel: false,
      isOrderLoading: true,
      isServiceLoading: true,
      errorDialog: false,
      isLoadingOrder: false,
      oderHistory: [],
      alertVisible: false,
      selectedOrder: {},
      perPage: 5,
      loaded: true,
      alertMarketVisible: false,
      page: 1,
      orderResponse: [],
      reorderDialog: false,
      serviceHistory: [],
      serviceResponse: [],
      currentServiceId: null,
      serviceDetailsVisible: false,
      walletBalance: 0,
      mySubscriptionsCount: 0,
      isOrdersVisible: false,
      ordersCounts: null,
      isLoading: true,
      token: null,
      cancelReason: '',
      cancelReasons: [],
    };
    this.needHelp = this.needHelp.bind(this);
    this.okButtonClick = this.okButtonClick.bind(this);
    this.onChangeReason = this.onChangeReason.bind(this);
    this.cancelButtonClick = this.cancelButtonClick.bind(this);
    this.renderFotter = this.renderFotter.bind(this);
    this.renderServiceFotter = this.renderServiceFotter.bind(this);
    this.renderServiceItem = this.renderServiceItem.bind(this);
    this.renderItem = this.renderItem.bind(this);
    this.viewMoreServiceOder = this.viewMoreServiceOder.bind(this);
    this.viewMoreOder = this.viewMoreOder.bind(this);
    this.aboutUsPress = this.aboutUsPress.bind(this);
    this.handleAppStateChange = this.handleAppStateChange.bind(this);
    this.onEditPress = this.onEditPress.bind(this);
    this.errorOkClick = this.errorOkClick.bind(this);
    this.marketOrderCancel = this.marketOrderCancel.bind(this);
    this.marketOrderCancelConfirmation =
      this.marketOrderCancelConfirmation.bind(this);
    this.okButtonMarketClick = this.okButtonMarketClick.bind(this);
    this.cancelButtonMarketClick = this.cancelButtonMarketClick.bind(this);
    this.startWebSocket = this.startWebSocket.bind(this);
  }

  componentDidMount() {
    // ws.onopen = () => {
    //   console.log('Connected to the server');
    // };

    this.setToken();

    logEvent(ANALYTICS.Profile, ANALYTICS.Profile);
    this.getBasics();
    this.getordersCount();

    this.getUserOrder();
    this.changeCommunity = DeviceEventEmitter.addListener(
      COMMUNITY_CHANGE,
      this.onChangeCommunity.bind(this),
    );

    AppState.addEventListener('change', this.handleAppStateChange);
    this.focustPageListner = this.props.navigation.addListener('focus', () => {
      // this.getTransactionDetails();
      if (this.state.isLoading) {
        this.setState({isCancel: false});
      } else {
        this.setState({isCancel: true});
      }
      this.getCountMySubscribe();
      this.getUserWallet();
      this.getUserOrder();
      isPressable = true;
    });
  }

  onChangeReason(text) {
    this.setState({cancelReason: text});
  }

  async setToken() {
    var accessToken = await getAccessToken();
    accessToken = accessToken.replace('Bearer ', '');

    this.setState({token: accessToken});
  }

  async getBasics() {
    console.log('isLoadingssss', this.state.isLoading);
    await this.initPage();
    await this.getUserWallet();
    await this.getCountMySubscribe();
    await this.getordersCount();

    console.log('isLoadingss', this.state.isLoading);
  }

  async getordersCount() {
    Service.getordersCount().then((response) => {
      console.log('getordersCount', response);
      if (response.success) {
        this.setState({ordersCounts: response.data, isLoading: false});
      }
    });
  }

  componentWillUnmount() {
    if (this.changeCommunity) this.changeCommunity.remove();
    AppState.removeEventListener('change', this.handleAppStateChange);

    let token = this.state.token;
    var wsURL = wsBaseUri + token;
    console.log('WSURL', wsURL);

    var ws = new WebSocket(wsURL);
    ws.close();
    ws.onclose = (e) => {
      console.log('WSONCLOSE', e);
    };
  }

  handleAppStateChange(nextAppState) {
    if (nextAppState === 'active') {
      this.initPage();
    }
  }

  async initPage() {
    getUser().then((dbUser) => {
      if (dbUser != null) {
        var user = JSON.parse(dbUser);
        this.setState({user: user}, () => {
          this.getUserDetail();
        });
      }
    });
  }

  onChangeCommunity() {
    this.initPage();
  }

  getUserDetail() {
    var userId = this.state.user._id;
    Service.getUserDetail({userId}).then((response) => {
      console.log('editUserres', response);
      if (response.success) {
        setUser(response.data.user);
      }
    });
  }

  async getUserWallet() {
    Service.getUserWallet().then((response) => {
      console.log('userwalletsss', response);
      if (response.success) {
        this.setState({walletBalance: response.data});
      }
    });
  }

  async getCountMySubscribe() {
    Service.getCountMySubscribe().then((response) => {
      console.log('getCountMySubscribe', response);
      if (response.success) {
        this.setState({mySubscriptionsCount: response.data});
      }
    });
  }

  getKey(object, value) {
    return Object.keys(object).find((key) => object[key] === value);
  }
  getUserOrder() {
    // this.setState({isOrderLoading: true});

    // Service.getUserOrders().then((response)=>{
    // const limit = this.state.page * this.state.perPage;
    // const page = 1;
    // const upCommingDate = new Date('05/20/22'); //to date
    // const pastStartDate = new Date('03/10/22'); //fromdate
    // console.log(
    //   'PAYLOADORDERHISTORY',
    //   limit,
    //   page,
    //   upCommingDate,
    //   pastStartDate,
    // );

    const limit = 5;

    const bufferFuture = 60 * 60 * 1000 * 24 * 6;
    const bufferPast = 60 * 60 * 1000 * 24 * 7;
    const past = Date.now() - bufferPast;
    const futuredate = Date.now() + bufferFuture;
    const pastDate = new Date(past);
    const futDate = new Date(futuredate);

    const upCommingDate = new Date(futDate); //to date
    // moment().add(7, 'days').format('MM/DD/YYYY'),
    const pastStartDate = new Date(pastDate); //fromdate
    console.log('PAYLOADORDERHISTORY', limit, upCommingDate, pastStartDate);
    Service.orderList({limit}).then((response) => {
      console.log('orderListDETAILLSS', response);
      if (response.success) {
        var oderHistory = response.data.splicedData;
        console.log('oderHistoryTTTSS', oderHistory.length, oderHistory);
        this.setState({
          oderHistory: oderHistory,
          orderResponse: response.data.datalen,
          isOrderLoading: false,
          isCancel: false,
        });
      } else {
        this.setState({isOrderLoading: false, isCancel: false});
      }
    });

    // Service.getServicesListByCategory().then((response) => {
    //   if (response.success) {
    //     var serviceHistory = response.data;
    //     this.setState({
    //       serviceHistory: serviceHistory.slice(0, this.state.perPage),
    //       serviceResponse: serviceHistory,
    //       isServiceLoading: false,
    //       isCancel: false,
    //     });
    //   } else {
    //     this.setState({isServiceLoading: false, isCancel: false});
    //   }
    // });
  }

  onEditPress() {
    if (isPressable) {
      this.props.navigation.push('EditUser', {
        user: this.state.user,
        screen: 'Profile',
      });
      isPressable = false;
    }
  }

  viewMoreOder() {
    // this.props.navigation.push("Orders");
    this.setState(
      {
        page: this.state.page + 1,
      },
      () => this.getUserOrder(),
    );
  }

  viewMoreServiceOder() {
    // this.props.navigation.push("Orders");
    this.setState({
      page: this.state.page + 1,
      serviceHistory: this.state.serviceResponse.slice(
        0,
        (this.state.page + 1) * this.state.perPage,
      ),
    });
  }

  goRefer() {
    this.props.navigation.push('ReferScreen');
  }

  goHelpCenter() {
    this.props.navigation.push('HelpCenter');
  }
  goRewards() {
    this.props.navigation.push('Rewards');
  }
  goWalletScreen() {
    this.props.navigation.push('Wallet', {
      walletBalance: this.state.walletBalance,
    });
  }
  goSubscriptionScreen() {
    this.props.navigation.push('Subscription', {navigateTo: 2});
  }
  goOldServiceOrders() {
    this.props.navigation.push('OldServiceOrders');
  }
  needHelp(item) {
    this.props.navigation.push('NeedHelp', {order: item});
  }

  logout() {
    clearAsync();
    // this.props.navigation.replace("SignIn");
    this.props.navigation.reset({
      routes: [{name: 'SignIn'}],
    });
  }

  cancelOrder(item) {
    let orderType = item?.orderType;
    let type = orderType === 'retail' ? 0 : 1;

    Service.getCancelNotes({
      type,
    }).then((response) => {
      console.log('responsecancelReasons', response);
      if (response.success) {
        this.setState({
          cancelReasons: response?.data,
        });
      }
    });

    // cancel and reOrder
    if (item.isCancelled || item.isDelivered) {
      this.setState({reorderDialog: true, selectedOrder: item});
    } else {
      this.setState({
        selectedOrder: item,
        alertVisible: true,
      });
    }
    console.log('cancelReasonscancelReasons', this.state.cancelReasons);
  }

  aboutUsPress() {
    this.props.navigation.push('AboutUs');
  }

  marketOrderCancelConfirmation(item) {
    if (item.isCancelled || item.isDelivered) {
      this.setState({reorderDialog: true, selectedOrder: item});
    } else {
      this.setState({selectedOrder: item, alertMarketVisible: true});
    }
  }

  marketOrderCancel(item) {
    if (!item.isCancelled) {
      this.setState({isCancel: true}, () => {
        let orderId;
        orderId = item._id;
        Service.marketCancel({orderId}).then((response) => {
          if (response.success) {
            // this.setState({ isCancel: false });
            this.getUserOrder();
          } else {
            // this.setState({ isCancel: false });

            this.getUserOrder();
          }
        });
      });
    }
  }
  cancelOrderConfirm(item, reason) {
    if (!item.isCancelled) {
      this.setState({isCancel: true}, () => {
        let orderId;
        if (item._id === undefined) {
          orderId = item.orderData.id;
          console.log('IDDD', orderId);
          Service.serviceOrderCancel({
            orderId,
            cancelReason: reason,
          }).then((response) => {
            if (response.success) {
              this.setState({cancelReasons: []});

              this.getUserOrder();
            } else {
              this.setState({cancelReasons: []});
              this.setState({errorDialog: true});
              this.getUserOrder();
            }
          });
        } else {
          orderId = item._id;
          Service.cancelOrder({
            orderId,
            cancelReason: reason,
          }).then((response) => {
            console.log(
              '🚀 ~ file: index.js:456 ~ this.setState ~ response:',
              response,
            );
            if (response.success) {
              this.setState({cancelReasons: []});
              this.getUserOrder();
            } else {
              this.setState({cancelReasons: []});

              this.getUserOrder();
            }
          });
        }
      });
    }
  }

  reOrderCancelClick() {
    this.setState({reorderDialog: false});
  }
  errorOkClick() {
    this.setState({errorDialog: false});
  }
  reOrderokClick() {
    // Service.reOrderProduct()
    const productIds = Object.keys(
      this.state.selectedOrder.cartrequest.items,
    ).map((i) => Number(i));

    const params = {
      storeId: this.state.user.communityId._id.toString(),
      products: productIds,
    };
    var initialcart = {...this.state.selectedOrder.cartrequest};
    let data = Object.keys(this.state.selectedOrder.cartrequest.items).map(
      (i) => Number(i),
    );

    Service.reOrderProduct(params).then((res) => {
      data.map((d) => {
        let prdData = res.data.filter((i) => i._id === d);
        if (prdData[0]) {
          initialcart.items[d].product = prdData[0];
        } else {
          delete initialcart.items[d];
        }
      });
      setCart(initialcart);
      this.setState({reorderDialog: false}, () => {
        this.cartChange();
        this.props.navigation.push('Cart');
      });
    });
  }

  cartChange() {
    DeviceEventEmitter.emit(CART_CHANGE);
  }

  okButtonClick(reason) {
    if (reason === '') {
      Toast.show(`Please select a reason`, Toast.LONG);
      return;
    } else {
      this.setState({alertVisible: false}, () => {
        this.cancelOrderConfirm(this.state.selectedOrder, reason);
      });
    }
  }

  okButtonMarketClick() {
    this.setState({alertMarketVisible: false}, () => {
      this.marketOrderCancel(this.state.selectedOrder);
    });
  }
  cancelButtonClick() {
    this.setState({alertVisible: false, cancelReasons: []});
  }
  cancelButtonMarketClick() {
    this.setState({alertMarketVisible: false});
  }
  onOtherPress(item, index) {
    this.setState({isLoadingOrder: true});
    var oderHistory = this.state.oderHistory;
    oderHistory[index].isOpen = true;
    this.setState({oderHistory}, () => {
      this.setState({isLoadingOrder: false});
    });
  }

  onViewLessPress(item, index) {
    this.setState({isLoadingOrder: true});
    var oderHistory = this.state.oderHistory;
    oderHistory[index].isOpen = false;
    this.setState({oderHistory}, () => {
      this.setState({isLoadingOrder: false});
    });
  }

  renderFotter() {
    return (
      <TouchableOpacity
        style={styles.orderFotterView}
        onPress={this.viewMoreOder}>
        <AppText fontType={SF_PRO_DISPLAY} style={styles.viewMore}>
          view more orders
        </AppText>
      </TouchableOpacity>
    );
  }

  renderServiceFotter() {
    return (
      <TouchableOpacity
        style={styles.orderFotterView}
        onPress={this.viewMoreServiceOder}>
        <AppText fontType={SF_PRO_DISPLAY} style={styles.viewMore}>
          view more services
        </AppText>
      </TouchableOpacity>
    );
  }

  ratings(item) {
    if (item?.isDelivered) {
      return (
        <TouchableOpacity
          onPress={() =>
            this.props.navigation.navigate('Ratings', {
              orderId: item?._id,
            })
          }
          disabled={item?.customerRating > 0}
          style={{flexDirection: 'row'}}>
          {item?.customerRating <= 0 && (
            <View style={{overflow: 'hidden'}}>
              <View style={[style.dottedBorderColor('#565656')]}>
                <AppText
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={[styles.rateOrderText]}>
                  Rate the order
                </AppText>
              </View>
            </View>
          )}

          <Rating
            touchColor={SECONDRY_COLOR}
            fillColor={SECONDRY_COLOR}
            size={15}
            rating={item?.customerRating || 0}
            baseColor={SECONDRY_COLOR}
            variant={'stars-outline'}
            disabled
            style={{marginLeft: 10}}
          />
        </TouchableOpacity>
      );
    }
  }

  getExpectedDelivery(procurement) {
    Service.getExpectedDelivery((response) => {
      // console.log('response', response);
    }).catch((e) => {
      console.log('expected delivery error', e);
    });
  }

  renderItem({item, index}) {
    console.log('productsss', item);
    if (item.type === 'services') {
      let partnerStatus = false;
      if (item.orderShipment?.filter((i) => i.statusCode === 2).length !== 0)
        partnerStatus = true;
      let completedStatus = false;
      if (item.orderShipment?.filter((i) => i.statusCode === 3).length !== 0)
        completedStatus = true;
      if (!item.cartrequest) {
        return (
          <>
            <View style={styles.separator} />
            <View style={styles.orderContainer}>
              <View style={styles.ordertDetailTile}>
                <AppIcon
                  iconType={IconType.materialCommunityIcons}
                  name="toolbox-outline"
                  color="#868686"
                  size={22}
                />
                <AppText fontType={SF_PRO_DISPLAY} style={styles.orderId}>
                  Order ID #{item.orderData.id}
                </AppText>
                <AppText
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={{
                    color: this.getColorByStatus(item.orderData.statusCode),
                  }}>
                  {this.getValueByKey(
                    enums.statusEnum,
                    `${item.orderData.statusCode}`,
                  )}
                </AppText>
              </View>

              {item.isOpen ? (
                this.renderDetailsView(item, index)
              ) : (
                <>
                  <View style={styles.orderStatusContainer}>
                    <View>
                      <AppText
                        fontType={SF_PRO_DISPLAY}
                        style={styles.serviceOrder}>
                        Ordered
                      </AppText>
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                        {moment(item.orderData.createdAt).format(
                          'DD MMM, hh:mm a',
                        )}
                      </AppText>
                    </View>
                    <View style={styles.statusCenterContainer}></View>
                    <View style={styles.rightContainer}>
                      <AppText
                        fontType={SF_PRO_DISPLAY}
                        style={styles.serviceOrder}>
                        Rs.{item.orderData.amountTotal}
                      </AppText>
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                        {item.orderData.isPaid ? 'Paid' : 'Pay on delivery'}
                      </AppText>
                    </View>
                  </View>
                  <View style={[styles.divider]} />
                  <View
                    style={[
                      {
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        marginTop: 8,
                      },
                    ]}>
                    <View style={styles.orderDetaile}>
                      <View style={styles.ItemList}>
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={styles.serviceOrder}>
                          Total services: {item.orderData.itemsCount}
                        </AppText>
                      </View>
                    </View>
                  </View>
                  <View style={styles.viewDetails}>
                    <AppText
                      onPress={() => {
                        this.setState({
                          serviceDetailsVisible: true,
                          currentServiceId: item.orderData.id,
                        });
                        var servicehistory = this.state.oderHistory;
                        servicehistory[index].isOpen = true;
                        this.setState({servicehistory});
                      }}
                      fontType={SF_PRO_DISPLAY_MEDIUM}
                      style={{
                        ...styles.serviceViewDetails,
                        fontSize: 16,
                        marginTop: 20,
                      }}>
                      <Image
                        style={{height: 18, width: 18}}
                        source={require('../../../assets/plus.png')}
                        resizeMode="contain"
                      />
                      View Details
                    </AppText>
                  </View>
                </>
              )}
              <View style={[styles.helpCancelContainer]}>
                <View style={{overflow: 'hidden'}}>
                  <TouchableOpacity
                    style={style.dottedBorderGreen}
                    onPress={() => this.needHelp(item)}>
                    <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.help}>
                      Need help?
                    </AppText>
                  </TouchableOpacity>
                </View>

                <View style={styles.centerBadge}>
                  <ServiceBadge />
                </View>
                <AppText
                  fontType={SF_PRO_DISPLAY_BOLD}
                  style={styles.help}></AppText>
                {partnerStatus ? (
                  <AppText
                    fontType={SF_PRO_DISPLAY_BOLD}
                    style={[
                      styles.cancel,
                      {
                        color: this.getCancelColorByStatus(2),
                      },
                    ]}>
                    Partner Assigned
                  </AppText>
                ) : completedStatus ? (
                  <AppText
                    fontType={SF_PRO_DISPLAY_BOLD}
                    style={[
                      styles.cancel,
                      {
                        color: this.getCancelColorByStatus(3),
                      },
                    ]}></AppText>
                ) : (
                  <TouchableOpacity
                    onPress={() =>
                      item.orderData.statusCode === 2
                        ? {}
                        : this.cancelOrder(item)
                    }>
                    <AppText
                      fontType={SF_PRO_DISPLAY_BOLD}
                      style={[
                        styles.cancel,
                        {
                          color: this.getCancelColorByStatus(
                            item.orderData.statusCode,
                          ),
                        },
                      ]}>
                      {item.orderData.statusCode === 1 ? 'Cancel Booking' : ''}
                    </AppText>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </>
        );
      }
    }

    var order = item; //item.order;
    console.log('orderLOGGGG', order);
    if (item.orderType !== undefined) {
      if (item.orderType === 'retail') {
        var perishability =
          item.nonPerishableId && item.perishableId
            ? 'Both'
            : item.nonPerishableId
            ? 'nonPerishableId'
            : 'perishableId';
        var cartPerishability =
          item.nonPerishableId && item.perishableId
            ? 'Both'
            : item.nonPerishableId
            ? 'nonPerishable'
            : 'perishable';

        if (perishability === 'Both') {
          let statusArr = [];

          statusArr.push(
            this.getKeyByStatus(
              item['nonPerishableId'].orderStatus.toLowerCase(),
            ),
          );
          statusArr.push(
            this.getKeyByStatus(item['perishableId'].orderStatus.toLowerCase()),
          );
          let finalStatus = 0;
          finalStatus = Math.min(...statusArr);
          return (
            <>
              <View style={styles.separator} />
              <View style={styles.orderContainer}>
                <View style={styles.ordertDetailTile}>
                  <AppIcon
                    iconType={IconType.materialCommunityIcons}
                    name="toolbox-outline"
                    color="#868686"
                    size={25}
                  />
                  <AppText fontType={SF_PRO_DISPLAY} style={styles.orderId}>
                    Order ID:
                    <AppText fontType={SF_PRO_DISPLAY} style={{fontSize: 15}}>
                      {' '}
                      #{item.id}
                    </AppText>
                  </AppText>

                  <AppText
                    fontType={SF_PRO_DISPLAY_MEDIUM}
                    style={styles.orderStatus}>
                    {this.getValueByKeyOrder(finalStatus).toLowerCase() ===
                    'cancelled' ? (
                      <AppText
                        style={{...styles.orderStatus, color: '#D3455B'}}
                        fontType={SF_PRO_DISPLAY_MEDIUM}>
                        {this.getValueByKeyOrder(finalStatus)}
                      </AppText>
                    ) : (
                      <AppText
                        style={styles.orderStatus}
                        fontType={SF_PRO_DISPLAY_MEDIUM}>
                        {this.getValueByKeyOrder(finalStatus)}
                      </AppText>
                    )}
                  </AppText>
                </View>
                <View style={[styles.orderStatusContainer]}>
                  <View>
                    {this.getValueByKeyOrder(finalStatus).toLowerCase() !==
                    'cancelled' ? (
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.ordered}>
                        Ordered
                      </AppText>
                    ) : null}
                  </View>
                  <View style={[styles.statusOrderSlideCenterContainer]}>
                    {this.getValueByKeyOrder(finalStatus).toLowerCase() ===
                    'cancelled' ? (
                      <></>
                    ) : (
                      <Slider
                        style={{
                          width: '90%',
                          height: 10,
                          marginHorizontal: '5%',
                        }}
                        minimumValue={0}
                        // {"1": "Under Process", "2": "Partner Assigned", "3": "Completed", "4": "Canceled"}
                        value={
                          // item['nonPerishableId'].orderStatus.toLowerCase() ===
                          // 'under process'
                          //   ? 1
                          //   : item[
                          //       'nonPerishableId'
                          //     ].orderStatus.toLowerCase() === 'completed'
                          //   ? 2
                          //   : 1
                          this.getValueByKeyOrder(finalStatus).toLowerCase() ===
                          'under process'
                            ? 1
                            : this.getValueByKeyOrder(
                                finalStatus,
                              ).toLowerCase() === 'completed'
                            ? 2
                            : 1
                        }
                        maximumValue={2}
                        disabled={true}
                        minimumTrackTintColor={SECONDRY_COLOR}
                        thumbTintColor={SECONDRY_COLOR}
                        maximumTrackTintColor="#d8d8d8"
                        thumbStyle={{height: 8, width: 8}}
                      />
                    )}
                  </View>
                  <View style={styles.rightContainer}>
                    {this.getValueByKeyOrder(finalStatus).toLowerCase() !==
                    'cancelled' ? (
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.ordered}>
                        Expected
                      </AppText>
                    ) : null}
                  </View>
                </View>

                {item.isDelivered || item.isCancelled ? (
                  <View
                    style={[
                      styles.orderStatusContainer,
                      {justifyContent: 'space-between', marginTop: 0},
                    ]}>
                    <View>
                      <AppText
                        fontType={SF_PRO_DISPLAY}
                        style={{fontSize: 13.5}}>
                        Placed on
                      </AppText>
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                        {moment(item.createdAt).format('DD MMM, hh:mm a')}
                      </AppText>
                    </View>

                    <View style={styles.rightContainer}>
                      <AppText
                        fontType={SF_PRO_DISPLAY}
                        style={{fontSize: 13.5}}>
                        on{' '}
                        <AppText style={{fontSize: 14}}>
                          {moment(
                            item['nonPerishableId'].shipmentDeliveryDate,
                          ).format('DD MMM, hh:mm a') === 'Invalid date'
                            ? item['nonPerishableId'].shipmentDeliveryDate
                            : moment(
                                item['nonPerishableId'].shipmentDeliveryDate,
                              )
                                .format('DD MMM, hh:mm a')
                                .substr(0, 6)}
                        </AppText>
                      </AppText>
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                        {moment(
                          item['nonPerishableId'].shipmentDeliveryDate,
                        ).format('DD MMM, hh:mm a') === 'Invalid date'
                          ? item['nonPerishableId'].shipmentDeliveryDate
                          : moment(item['nonPerishableId'].shipmentDeliveryDate)
                              .format('DD MMM, hh:mm a')
                              .substr(9, 16)}
                      </AppText>
                    </View>
                  </View>
                ) : (
                  <View
                    style={[
                      styles.orderStatusContainer,
                      {justifyContent: 'space-between', marginTop: 0},
                    ]}>
                    <View>
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                        {moment(item.createdAt).format('DD MMM, hh:mm a')}
                      </AppText>
                    </View>

                    <View style={styles.rightContainer}>
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                        {moment(
                          item['perishableId'].shipmentDeliveryDate,
                        ).format('DD MMM, hh:mm a') === 'Invalid date'
                          ? item['perishableId'].shipmentDeliveryDate
                          : moment(
                              item['perishableId'].shipmentDeliveryDate,
                            ).format('DD MMM, hh:mm a')}
                      </AppText>
                    </View>
                  </View>
                )}
                <View style={styles.divider} />
                {!item.isOpen ? (
                  <View>
                    <View
                      style={[
                        {
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          marginTop: 8,
                        },
                      ]}>
                      <View style={styles.orderDetaile}>
                        <View style={styles.ItemList}>
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={styles.serviceOrder}>
                            Total items:{' '}
                            {item['nonPerishableId'].cartItem.length +
                              item['perishableId'].cartItem.length}
                          </AppText>
                        </View>
                      </View>
                      <View style={styles.rightContainer2}>
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={{fontSize: 16}}>
                          Rs.{item.amountTotal}
                        </AppText>
                        {item.isCancelled ? (
                          <View style={styles.refundStyle}>
                            <Image
                              style={styles.rotateImage}
                              source={require('../../../assets/rotate.png')}
                              resizeMode="contain"
                              size={22}
                            />
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={{fontSize: 14, fontWeight: 'bold'}}>
                              Refunded
                            </AppText>
                          </View>
                        ) : (
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={{
                              fontSize: 16,
                              paddingHorizontal: 3.8,
                              fontWeight: 'bold',
                            }}>
                            Paid
                          </AppText>
                        )}
                      </View>
                    </View>
                    <View style={styles.viewDetails}>
                      <TouchableOpacity
                        onPress={() => {
                          this.onOtherPress(item, index);
                        }}>
                        <AppText
                          fontType={SF_PRO_DISPLAY_MEDIUM}
                          style={{
                            ...styles.serviceViewDetails,
                            fontSize: 16,
                          }}>
                          <Image
                            style={{height: 18, width: 18}}
                            source={require('../../../assets/plus.png')}
                            resizeMode="contain"
                          />{' '}
                          View Details
                        </AppText>
                      </TouchableOpacity>
                    </View>
                  </View>
                ) : null}
                {this.state.isLoadingOrder ? (
                  <View
                    style={{
                      ...styles.progrssBar,
                      backgroundColor: 'tranparent',
                    }}>
                    <Progressbar color={PRIMARY_COLOR} size="small" />
                  </View>
                ) : (
                  <Collapsible collapsed={!item.isOpen}>
                    <View style={styles.orderItemList}>
                      {item.cartrequest &&
                        item.cartrequest['nonPerishable'] && (
                          <View style={styles.shipmentContainer}>
                            <AppText
                              style={[
                                styles.orderStatusContainer,
                                {marginTop: 0, paddingHorizontal: 0},
                              ]}
                              fontType={SF_PRO_DISPLAY}>
                              {/* Shipment 1 of {item.nonPerishableId && !item.perishableId ? '1' : '2'} */}
                              Shipment 1 of 2
                            </AppText>

                            {item.isCancelled ? (
                              <AppText
                                style={[
                                  styles.orderStatusContainer,
                                  {marginTop: 0, paddingHorizontal: 0},
                                ]}
                                // style={{...styles.orderStatus, color: '#D3455B'}}
                                fontType={SF_PRO_DISPLAY_MEDIUM}>
                                {item['nonPerishableId'].orderStatus}
                              </AppText>
                            ) : item.isDelivered ? (
                              <AppText
                                style={[
                                  styles.orderStatus,
                                  {
                                    marginTop: 0,
                                    paddingHorizontal: 0,
                                    color: '#1AAE9F',
                                  },
                                ]}
                                fontType={SF_PRO_DISPLAY_MEDIUM}>
                                {item['nonPerishableId'].orderStatus}
                                {'\n'}
                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={styles.date}>
                                  {moment(
                                    item[perishability]?.shipmentDeliveryDate,
                                  ).format('DD MMM, hh:mm a') === 'Invalid date'
                                    ? item[perishability]?.shipmentDeliveryDate
                                    : moment(
                                        item[perishability]
                                          ?.shipmentDeliveryDate,
                                      ).format('DD MMM, hh:mm a')}
                                </AppText>
                              </AppText>
                            ) : (
                              <AppText
                                style={[
                                  styles.orderStatus,
                                  {marginTop: 0, paddingHorizontal: 0},
                                ]}
                                fontType={SF_PRO_DISPLAY_MEDIUM}>
                                {item['nonPerishableId'].orderStatus}
                                {'\n'}
                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={styles.date}>
                                  {moment(
                                    item['nonPerishableId']
                                      .shipmentDeliveryDate,
                                  ).format('DD MMM, hh:mm a') === 'Invalid date'
                                    ? item['nonPerishableId']
                                        .shipmentDeliveryDate
                                    : moment(
                                        item['nonPerishableId']
                                          .shipmentDeliveryDate,
                                      ).format('DD MMM, hh:mm a')}
                                </AppText>
                              </AppText>
                            )}
                          </View>
                        )}

                      <View>
                        {item.cartrequest['nonPerishable'].cartItem.map(
                          (prd, index) => {
                            console.log('PRDDD###', prd);
                            return (
                              <View
                                style={{
                                  ...styles.orderStatusContainer,

                                  flex: 1,
                                  paddingHorizontal: 0,
                                  flexDirection: 'row',
                                  justifyContent: 'space-between',
                                }}>
                                {item.isCancelled ? (
                                  <Image
                                    style={{height: 30, width: 30}}
                                    source={require('../../../assets/cancelled.png')}
                                    resizeMode="contain"
                                  />
                                ) : prd.status.toLowerCase() === 'pending' ? (
                                  <Image
                                    style={{height: 30, width: 30}}
                                    source={require('../../../assets/pending.png')}
                                    resizeMode="contain"
                                  />
                                ) : prd.status.toLowerCase() ===
                                    'out for delivery' ||
                                  prd.status.toLowerCase() === 'completed' ? (
                                  <Image
                                    style={{height: 30, width: 30}}
                                    source={require('../../../assets/delivered.png')}
                                    resizeMode="contain"
                                  />
                                ) : (
                                  <Image
                                    style={{height: 30, width: 30}}
                                    source={require('../../../assets/tick.png')}
                                    resizeMode="contain"
                                  />
                                )}

                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={{
                                    fontSize: 14,
                                    width: '45%',
                                  }}>
                                  {prd.brand}-{prd.name}
                                  {'\n'}
                                  <AppText
                                    fontType={SF_PRO_DISPLAY}
                                    style={{
                                      fontSize: 14,
                                    }}>
                                    <AppText
                                      style={{
                                        fontSize: 14,
                                      }}>
                                      {prd.unit}
                                    </AppText>
                                  </AppText>
                                </AppText>

                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={{
                                    fontSize: 14,
                                    width: '16%',
                                    marginHorizontal: '4.5%',
                                  }}>
                                  x{prd.count}
                                </AppText>

                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={{
                                    fontSize: 14,
                                    width: '30%',
                                    justifyContent: 'flex-end',
                                  }}>
                                  Rs.{+prd.totalAmount.toFixed(2)}
                                </AppText>
                              </View>
                            );
                          },
                        )}
                        <View style={styles.divider} />
                        {/* Perishable items */}
                        {item.cartrequest && item.cartrequest['perishable'] && (
                          <View
                            style={{...styles.shipmentContainer, marginTop: 8}}>
                            <AppText
                              style={[
                                styles.orderStatusContainer,
                                {marginTop: 0, paddingHorizontal: 0},
                              ]}
                              fontType={SF_PRO_DISPLAY}>
                              {/* Shipment 1 of {item.nonPerishableId && !item.perishableId ? '1' : '2'} */}
                              Shipment 2 of 2
                            </AppText>

                            {item.isCancelled ? (
                              <AppText
                                style={[
                                  styles.orderStatusContainer,
                                  {marginTop: 0, paddingHorizontal: 0},
                                ]}
                                // style={{...styles.orderStatus, color: '#D3455B'}}
                                fontType={SF_PRO_DISPLAY_MEDIUM}>
                                {item['perishableId'].orderStatus}
                              </AppText>
                            ) : item.isDelivered ? (
                              <AppText
                                style={[
                                  styles.orderStatus,
                                  {
                                    marginTop: 0,
                                    paddingHorizontal: 0,
                                    color: '#1AAE9F',
                                  },
                                ]}
                                fontType={SF_PRO_DISPLAY_MEDIUM}>
                                {item['perishableId'].orderStatus}
                                {'\n'}
                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={styles.date}>
                                  {moment(
                                    item['perishableId'].shipmentDeliveryDate,
                                  ).format('DD MMM, hh:mm a') === 'Invalid date'
                                    ? item['perishableId'].shipmentDeliveryDate
                                    : moment(
                                        item['perishableId']
                                          .shipmentDeliveryDate,
                                      ).format('DD MMM, hh:mm a')}
                                </AppText>
                              </AppText>
                            ) : (
                              <AppText
                                style={[
                                  styles.orderStatus,
                                  {marginTop: 0, paddingHorizontal: 0},
                                ]}
                                fontType={SF_PRO_DISPLAY_MEDIUM}>
                                {item['perishableId'].orderStatus}
                                {'\n'}
                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={styles.date}>
                                  {moment(
                                    item['perishableId'].shipmentDeliveryDate,
                                  ).format('DD MMM, hh:mm a') === 'Invalid date'
                                    ? item['perishableId'].shipmentDeliveryDate
                                    : moment(
                                        item['perishableId']
                                          .shipmentDeliveryDate,
                                      ).format('DD MMM, hh:mm a')}
                                </AppText>
                              </AppText>
                            )}
                          </View>
                        )}
                        {item.cartrequest['perishable'].cartItem.map(
                          (prd, index) => {
                            console.log('FFFFF', prd);
                            return (
                              <View
                                style={{
                                  ...styles.orderStatusContainer,

                                  flex: 1,
                                  paddingHorizontal: 0,
                                  flexDirection: 'row',
                                  justifyContent: 'space-between',
                                }}>
                                {item.isCancelled ? (
                                  <Image
                                    style={{height: 30, width: 30}}
                                    source={require('../../../assets/cancelled.png')}
                                    resizeMode="contain"
                                  />
                                ) : prd.status.toLowerCase() === 'pending' ? (
                                  <Image
                                    style={{height: 30, width: 30}}
                                    source={require('../../../assets/pending.png')}
                                    resizeMode="contain"
                                  />
                                ) : prd.status.toLowerCase() ===
                                    'out for delivery' ||
                                  prd.status.toLowerCase() === 'completed' ? (
                                  <Image
                                    style={{height: 30, width: 30}}
                                    source={require('../../../assets/delivered.png')}
                                    resizeMode="contain"
                                  />
                                ) : (
                                  <Image
                                    style={{height: 30, width: 30}}
                                    source={require('../../../assets/tick.png')}
                                    resizeMode="contain"
                                  />
                                )}

                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={{
                                    fontSize: 14,
                                    width: '45%',
                                  }}>
                                  {prd.brand}-{prd.name}
                                  {'\n'}
                                  <AppText
                                    fontType={SF_PRO_DISPLAY}
                                    style={{
                                      fontSize: 14,
                                    }}>
                                    <AppText
                                      style={{
                                        fontSize: 14,
                                      }}>
                                      {prd.unit}
                                    </AppText>
                                  </AppText>
                                </AppText>

                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={{
                                    fontSize: 14,
                                    width: '16%',
                                    marginHorizontal: '4.5%',
                                  }}>
                                  x{prd.count}
                                </AppText>

                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={{
                                    fontSize: 14,
                                    width: '30%',
                                    justifyContent: 'flex-end',
                                  }}>
                                  Rs.{+prd.totalAmount.toFixed(2)}
                                </AppText>
                              </View>
                            );
                          },
                        )}

                        <View style={styles.divider} />

                        <View
                          style={[
                            styles.orderItemInnerList,
                            {marginTop: '5%'},
                          ]}>
                          <AppText
                            fontType={SF_PRO_DISPLAY_SEMIBOLD}
                            style={[styles.prdName, styles.sunTotal]}>
                            Subtotal
                          </AppText>
                          <AppText
                            fontType={SF_PRO_DISPLAY_SEMIBOLD}
                            style={[styles.prdName, styles.sunTotal]}>
                            ₹{' '}
                            {item.hasOwnProperty('updatedAmount')
                              ? Math.round(order.updatedAmount).toFixed()
                              : Math.round(order.amount).toFixed()}
                          </AppText>
                        </View>

                        <View style={styles.orderItemInnerList}>
                          <AppText
                            fontType={SF_PRO_DISPLAY_SEMIBOLD}
                            style={[styles.prdName, styles.discount]}>
                            Coupon Discount
                          </AppText>
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={[styles.prdName, styles.help]}>
                            {' '}
                            - ₹ {Math.round(order.discount).toFixed()}
                          </AppText>
                        </View>
                        {order.cartrequest.hasOwnProperty('loyaltyDiscount') &&
                          Math.round(
                            order.cartrequest.loyaltyDiscount,
                          ).toFixed() > 0 && (
                            <View style={styles.orderItemInnerList}>
                              <AppText
                                fontType={SF_PRO_DISPLAY_SEMIBOLD}
                                style={[styles.prdName, styles.discount]}>
                                Loyalty Discount
                              </AppText>
                              <AppText
                                fontType={SF_PRO_DISPLAY}
                                style={[styles.prdName, styles.help]}>
                                - ₹{' '}
                                {Math.round(
                                  order.cartrequest.loyaltyDiscount,
                                ).toFixed()}
                              </AppText>
                            </View>
                          )}

                        <View style={styles.orderItemInnerList}>
                          <AppText
                            fontType={SF_PRO_DISPLAY_SEMIBOLD}
                            style={[styles.prdName, styles.discount]}>
                            Delivery Charges
                          </AppText>
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={[styles.prdName, styles.discount]}>
                            {' '}
                            ₹{' '}
                            {Math.round(
                              order.cartrequest.deliveryCharges,
                            ).toFixed()}
                          </AppText>
                        </View>

                        <View style={styles.orderItemInnerList}>
                          <AppText
                            fontType={SF_PRO_DISPLAY_SEMIBOLD}
                            style={[styles.prdName, styles.discount]}>
                            Handling Charges
                          </AppText>
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={[styles.prdName, styles.discount]}>
                            {' '}
                            ₹{' '}
                            {Math.round(
                              order.cartrequest.handlingCharges,
                            ).toFixed()}
                          </AppText>
                        </View>

                        <View style={styles.orderItemInnerList}>
                          <AppText
                            fontType={SF_PRO_DISPLAY_BOLD}
                            style={[styles.prdName, styles.total]}>
                            Total
                          </AppText>
                          <AppText
                            fontType={SF_PRO_DISPLAY_BOLD}
                            style={[styles.prdName, styles.total]}>
                            ₹{' '}
                            {item.hasOwnProperty('updatedAmountTotal')
                              ? Math.round(order.updatedAmountTotal).toFixed()
                              : Math.round(
                                  order.cartrequest.amountTotal,
                                ).toFixed()}
                          </AppText>
                        </View>
                      </View>
                      {item.hasOwnProperty('cartUpdated') && (
                        <>
                          {item.cartUpdated && (
                            <ModifiedOrderStmt
                              paidAmount={Math.round(
                                order.cartrequest.amountTotal,
                              ).toFixed()}
                            />
                          )}
                        </>
                      )}

                      {item.refundStatus == 2 && (
                        <>
                          <View style={styles.rightPriceContainer}></View>
                          {item?.loyaltyRefund > 0 || item?.refundValue > 0 ? (
                            <>
                              <View style={styles.divider} />
                              {item.isOpen &&
                              (item.isCancelled ||
                                (item.isDelivered && item?.refundValue > 0)) ? (
                                <View>
                                  <View
                                    style={{
                                      flexDirection: 'row',
                                      alignItems: 'center',
                                      paddingHorizontal: HORIZONTALMARGIN,
                                      top: 7,
                                    }}>
                                    <AppIcon
                                      iconType={IconType.fontAwsome}
                                      name="redo-alt"
                                      color="#868686"
                                      size={18}
                                    />
                                    <AppText
                                      fontType={SF_PRO_DISPLAY}
                                      style={styles.return}>
                                      Refund of ₹{' '}
                                      {item.isCancelled
                                        ? item.amountTotal
                                        : item.refundValue}{' '}
                                      processed
                                      {/* need to change to refundValue ,once refundValue gets captured */}
                                    </AppText>
                                  </View>
                                </View>
                              ) : null}

                              {item.isOpen && item?.loyaltyRefund > 0 ? (
                                <View>
                                  <View
                                    style={{
                                      flexDirection: 'row',
                                      alignItems: 'center',
                                      paddingHorizontal: HORIZONTALMARGIN,
                                      top: 7,
                                      marginTop: 10,
                                    }}>
                                    <AppIcon
                                      iconType={IconType.fontAwsome}
                                      name="redo-alt"
                                      color="#868686"
                                      size={18}
                                    />
                                    <AppText
                                      fontType={SF_PRO_DISPLAY}
                                      style={styles.return}>
                                      Refund of Loyalty cash{' '}
                                      {item?.loyaltyRefund} processed
                                      {/* need to change to refundValue ,once refundValue gets captured */}
                                    </AppText>
                                  </View>
                                </View>
                              ) : null}
                              <View style={styles.divider} />
                            </>
                          ) : null}
                        </>
                      )}
                    </View>
                    <View style={styles.viewDetails}>
                      <TouchableOpacity
                        onPress={() => {
                          this.onViewLessPress(item, index);
                        }}>
                        <AppText
                          fontType={SF_PRO_DISPLAY_MEDIUM}
                          style={{
                            ...styles.serviceViewDetails,
                            fontSize: 16,
                          }}>
                          <Image
                            style={{height: 18, width: 18}}
                            source={require('../../../assets/minus.png')}
                            resizeMode="contain"
                          />{' '}
                          View Less
                        </AppText>
                      </TouchableOpacity>
                    </View>
                  </Collapsible>
                )}
                {/* {item.isOpen && item.isCancelled||(item.isDelivered && item?.refundValue>0)? (
    <View>
      <View style={styles.divider} />
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: HORIZONTALMARGIN,
          top: 7,
        }}>
        <AppIcon
          iconType={IconType.fontAwsome}
          name="redo-alt"
          color="#868686"
          size={18}
        />
        <AppText fontType={SF_PRO_DISPLAY} style={styles.return}>
          Refund of ₹ {order.refundValue} processed
        </AppText>
      </View>
      <View style={styles.divider} />
    </View>
  ) : null} */}

                <View style={styles.helpCancelContainer}>
                  <View style={{overflow: 'hidden'}}>
                    <TouchableOpacity
                      style={style.dottedBorderGreen}
                      onPress={() => this.needHelp(item)}>
                      <AppText
                        fontType={SF_PRO_DISPLAY_BOLD}
                        style={styles.help}>
                        Need help?
                      </AppText>
                    </TouchableOpacity>
                  </View>

                  {order.hasOwnProperty('subscribeId') ? (
                    order.subscribeId.length > 2 ? (
                      <SubBadge />
                    ) : (
                      <GroceryBadge />
                    )
                  ) : (
                    <GroceryBadge />
                  )}

                  {item.hasOwnProperty('subscribeId') ? null : (
                    <>
                      {order.isCancelled ? (
                        <TouchableOpacity
                          onPress={() => this.cancelOrder(item)}>
                          <AppText
                            fontType={SF_PRO_DISPLAY_BOLD}
                            style={styles.reOrder}>
                            Re-Order
                          </AppText>
                        </TouchableOpacity>
                      ) : (
                        <>
                          {order[
                            'nonPerishableId'
                          ].orderStatus.toLowerCase() === 'out for delivery' ? (
                            <AppText
                              fontType={SF_PRO_DISPLAY_BOLD}
                              style={{color: '#999'}}>
                              Cancel
                            </AppText>
                          ) : (
                            <View style={{overflow: 'hidden'}}>
                              <TouchableOpacity
                                style={style.dottedBorderRed}
                                onPress={() => this.cancelOrder(item)}>
                                <AppText
                                  fontType={SF_PRO_DISPLAY_SEMIBOLD}
                                  style={styles.cancel}>
                                  {order.isCancelled ? (
                                    <AppText
                                      fontType={SF_PRO_DISPLAY_BOLD}
                                      style={styles.reOrder}>
                                      Re-Order
                                    </AppText>
                                  ) : !order.isCancelled &&
                                    !order.isDelivered ? (
                                    <AppText
                                      fontType={SF_PRO_DISPLAY_BOLD}
                                      style={styles.cancel}>
                                      Cancel
                                    </AppText>
                                  ) : (
                                    <AppText
                                      fontType={SF_PRO_DISPLAY_BOLD}
                                      style={styles.reOrder}>
                                      'Re-order'
                                    </AppText>
                                  )}
                                </AppText>
                              </TouchableOpacity>
                            </View>
                          )}
                        </>
                      )}
                    </>
                  )}
                </View>
              </View>
            </>
          );
        } else {
          return (
            <>
              <View style={styles.separator} />
              <View style={styles.orderContainer}>
                <View style={styles.ordertDetailTile}>
                  <AppIcon
                    iconType={IconType.materialCommunityIcons}
                    name="toolbox-outline"
                    color="#868686"
                    size={25}
                  />
                  <AppText fontType={SF_PRO_DISPLAY} style={styles.orderId}>
                    Order ID:
                    <AppText fontType={SF_PRO_DISPLAY} style={{fontSize: 15}}>
                      {' '}
                      #{item.id}
                    </AppText>
                  </AppText>
                  <AppText
                    fontType={SF_PRO_DISPLAY_MEDIUM}
                    style={styles.orderStatus}>
                    {item[perishability]?.orderStatus.toLowerCase() ===
                    'cancelled' ? (
                      <AppText
                        style={{...styles.orderStatus, color: '#D3455B'}}
                        fontType={SF_PRO_DISPLAY_MEDIUM}>
                        {item[perishability]?.orderStatus}
                      </AppText>
                    ) : (
                      <AppText
                        style={styles.orderStatus}
                        fontType={SF_PRO_DISPLAY_MEDIUM}>
                        {item[perishability]?.orderStatus}
                      </AppText>
                    )}
                  </AppText>
                </View>
                <View style={[styles.orderStatusContainer]}>
                  <View>
                    {item[perishability]?.orderStatus.toLowerCase() !==
                    'cancelled' ? (
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.ordered}>
                        Ordered
                      </AppText>
                    ) : null}
                  </View>
                  <View style={[styles.statusOrderSlideCenterContainer]}>
                    {item[perishability]?.orderStatus.toLowerCase() ===
                    'cancelled' ? (
                      <></>
                    ) : (
                      <Slider
                        style={{
                          width: '90%',
                          height: 10,
                          marginHorizontal: '5%',
                        }}
                        minimumValue={0}
                        // {"1": "Under Process", "2": "Partner Assigned", "3": "Completed", "4": "Canceled"}
                        value={
                          item[perishability]?.orderStatus.toLowerCase() ===
                          'under process'
                            ? 1
                            : item[perishability]?.orderStatus.toLowerCase() ===
                              'completed'
                            ? 2
                            : 1
                        }
                        maximumValue={2}
                        disabled={true}
                        minimumTrackTintColor={SECONDRY_COLOR}
                        thumbTintColor={SECONDRY_COLOR}
                        maximumTrackTintColor="#d8d8d8"
                        thumbStyle={{height: 8, width: 8}}
                      />
                    )}
                  </View>
                  <View style={styles.rightContainer}>
                    {item[perishability]?.orderStatus.toLowerCase() !==
                    'cancelled' ? (
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.ordered}>
                        Expected
                      </AppText>
                    ) : null}
                  </View>
                </View>

                {item.isDelivered || item.isCancelled ? (
                  <View
                    style={[
                      styles.orderStatusContainer,
                      {justifyContent: 'space-between', marginTop: 0},
                    ]}>
                    <View>
                      <AppText
                        fontType={SF_PRO_DISPLAY}
                        style={{fontSize: 13.5}}>
                        Placed on
                      </AppText>
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                        {moment(item.createdAt).format('DD MMM, hh:mm a')}
                      </AppText>
                    </View>

                    <View style={styles.rightContainer}>
                      <AppText
                        fontType={SF_PRO_DISPLAY}
                        style={{fontSize: 13.5}}>
                        on{' '}
                        <AppText style={{fontSize: 14}}>
                          {moment(
                            item[perishability]?.shipmentDeliveryDate,
                          ).format('DD MMM, hh:mm a') === 'Invalid date'
                            ? item[perishability]?.shipmentDeliveryDate
                            : moment(item[perishability]?.shipmentDeliveryDate)
                                .format('DD MMM, hh:mm a')
                                .substr(0, 6)}
                        </AppText>
                      </AppText>
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                        {moment(
                          item[perishability]?.shipmentDeliveryDate,
                        ).format('DD MMM, hh:mm a') === 'Invalid date'
                          ? item[perishability]?.shipmentDeliveryDate
                          : moment(item[perishability]?.shipmentDeliveryDate)
                              .format('DD MMM, hh:mm a')
                              .substr(9, 16)}
                      </AppText>
                    </View>
                  </View>
                ) : (
                  <View
                    style={[
                      styles.orderStatusContainer,
                      {justifyContent: 'space-between', marginTop: 0},
                    ]}>
                    <View>
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                        {moment(item.createdAt).format('DD MMM, hh:mm a')}
                      </AppText>
                    </View>

                    <View style={styles.rightContainer}>
                      <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                        {moment(
                          item[perishability]?.shipmentDeliveryDate,
                        ).format('DD MMM, hh:mm a') === 'Invalid date'
                          ? item[perishability]?.shipmentDeliveryDate
                          : moment(
                              item[perishability]?.shipmentDeliveryDate,
                            ).format('DD MMM, hh:mm a')}
                      </AppText>
                    </View>
                  </View>
                )}
                <View style={styles.divider} />
                {!item.isOpen ? (
                  <View>
                    <View
                      style={[
                        {
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          marginTop: 8,
                        },
                      ]}>
                      <View style={styles.orderDetaile}>
                        <View style={styles.ItemList}>
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={styles.serviceOrder}>
                            Total items: {item[perishability]?.cartItem.length}
                          </AppText>
                        </View>
                      </View>
                      <View style={styles.rightContainer2}>
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={{fontSize: 16}}>
                          Rs.{item.amountTotal}
                        </AppText>
                        {item.isCancelled ? (
                          <View style={styles.refundStyle}>
                            <Image
                              style={styles.rotateImage}
                              source={require('../../../assets/rotate.png')}
                              resizeMode="contain"
                              size={22}
                            />
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={{fontSize: 14, fontWeight: 'bold'}}>
                              Refunded
                            </AppText>
                          </View>
                        ) : (
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={{
                              fontSize: 16,
                              paddingHorizontal: 3.8,
                              fontWeight: 'bold',
                            }}>
                            Paid
                          </AppText>
                        )}
                      </View>
                    </View>
                    <View style={styles.viewDetails}>
                      <TouchableOpacity
                        // style={styles.otherContainer}
                        onPress={() => {
                          this.onOtherPress(item, index);
                        }}>
                        <AppText
                          fontType={SF_PRO_DISPLAY_MEDIUM}
                          style={{
                            ...styles.serviceViewDetails,
                            fontSize: 16,
                          }}>
                          <Image
                            style={{height: 18, width: 18}}
                            source={require('../../../assets/plus.png')}
                            resizeMode="contain"
                          />{' '}
                          View Details
                        </AppText>
                      </TouchableOpacity>

                      {this.ratings(item)}
                    </View>
                  </View>
                ) : null}
                {this.state.isLoadingOrder ? (
                  <View
                    style={{
                      ...styles.progrssBar,
                      backgroundColor: 'tranparent',
                    }}>
                    <Progressbar color={PRIMARY_COLOR} size="small" />
                  </View>
                ) : (
                  <Collapsible collapsed={!item.isOpen}>
                    <View style={styles.orderItemList}>
                      {item.cartrequest && !item[cartPerishability] && (
                        <View style={styles.shipmentContainer}>
                          <AppText
                            style={[
                              styles.orderStatusContainer,
                              {marginTop: 0, paddingHorizontal: 0},
                            ]}
                            fontType={SF_PRO_DISPLAY}>
                            Shipment 1 of{' '}
                            {!item.nonPerishableId && item.perishableId
                              ? '1'
                              : '1'}
                          </AppText>

                          {item.isCancelled ? (
                            <AppText
                              style={[
                                styles.orderStatusContainer,
                                {marginTop: 0, paddingHorizontal: 0},
                              ]}
                              // style={{...styles.orderStatus, color: '#D3455B'}}
                              fontType={SF_PRO_DISPLAY_MEDIUM}>
                              {item[perishability]?.orderStatus}
                            </AppText>
                          ) : item.isDelivered ? (
                            <AppText
                              style={[
                                styles.orderStatus,
                                {
                                  marginTop: 0,
                                  paddingHorizontal: 0,
                                  color: '#1AAE9F',
                                },
                              ]}
                              fontType={SF_PRO_DISPLAY_MEDIUM}>
                              {item[perishability]?.orderStatus}
                            </AppText>
                          ) : (
                            <AppText
                              style={[
                                styles.orderStatus,
                                {marginTop: 0, paddingHorizontal: 0},
                              ]}
                              fontType={SF_PRO_DISPLAY_MEDIUM}>
                              {item[perishability]?.orderStatus}
                              {'\n'}
                              <AppText
                                fontType={SF_PRO_DISPLAY}
                                style={styles.date}>
                                {moment(
                                  item[perishability]?.shipmentDeliveryDate,
                                ).format('DD MMM, hh:mm a') === 'Invalid date'
                                  ? item[perishability]?.shipmentDeliveryDate
                                  : moment(
                                      item[perishability]?.shipmentDeliveryDate,
                                    ).format('DD MMM, hh:mm a')}
                              </AppText>
                            </AppText>
                          )}
                        </View>
                      )}

                      <View>
                        {item.cartrequest[cartPerishability].cartItem.map(
                          (prd, index) => {
                            console.log('TTTTTT', prd);
                            return (
                              <View
                                style={{
                                  ...styles.orderStatusContainer,

                                  flex: 1,
                                  paddingHorizontal: 0,
                                  flexDirection: 'row',
                                  justifyContent: 'space-between',
                                }}>
                                {item.isCancelled ? (
                                  <Image
                                    style={{height: 30, width: 30}}
                                    source={require('../../../assets/cancelled.png')}
                                    resizeMode="contain"
                                  />
                                ) : prd.status.toLowerCase() === 'pending' ? (
                                  <Image
                                    style={{height: 30, width: 30}}
                                    source={require('../../../assets/pending.png')}
                                    resizeMode="contain"
                                  />
                                ) : prd.status.toLowerCase() === 'cancelled' ? (
                                  <Image
                                    style={{height: 30, width: 30}}
                                    source={require('../../../assets/cancelled.png')}
                                    resizeMode="contain"
                                  />
                                ) : prd.status.toLowerCase() ===
                                    'out for delivery' ||
                                  prd.status.toLowerCase() === 'completed' ? (
                                  <Image
                                    style={{height: 30, width: 30}}
                                    source={require('../../../assets/delivered.png')}
                                    resizeMode="contain"
                                  />
                                ) : (
                                  <Image
                                    style={{height: 30, width: 30}}
                                    source={require('../../../assets/tick.png')}
                                    resizeMode="contain"
                                  />
                                )}

                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={{
                                    fontSize: 14,
                                    width: '45%',
                                  }}>
                                  {prd.brand}-{prd.name}
                                  {'\n'}
                                  <AppText
                                    fontType={SF_PRO_DISPLAY}
                                    style={{
                                      fontSize: 14,
                                    }}>
                                    <AppText
                                      style={{
                                        fontSize: 14,
                                      }}>
                                      {prd.unit}
                                    </AppText>
                                  </AppText>
                                </AppText>

                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={{
                                    fontSize: 14,
                                    width: '16%',
                                    marginHorizontal: '4.5%',
                                  }}>
                                  x{prd.count}
                                </AppText>

                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={{
                                    fontSize: 14,
                                    width: '30%',
                                    justifyContent: 'flex-end',
                                  }}>
                                  Rs.{+prd.totalAmount.toFixed(2)}
                                </AppText>
                              </View>
                            );
                          },
                        )}
                        <View style={[styles.orderDivider]} />

                        <View
                          style={[
                            styles.orderItemInnerList,
                            {marginTop: '5%'},
                          ]}>
                          <AppText
                            fontType={SF_PRO_DISPLAY_SEMIBOLD}
                            style={[styles.prdName, styles.sunTotal]}>
                            Subtotal
                          </AppText>
                          <AppText
                            fontType={SF_PRO_DISPLAY_SEMIBOLD}
                            style={[styles.prdName, styles.sunTotal]}>
                            ₹{' '}
                            {item.hasOwnProperty('updatedAmount')
                              ? Math.round(order.updatedAmount).toFixed()
                              : Math.round(order.amount).toFixed()}
                          </AppText>
                        </View>

                        <View style={styles.orderItemInnerList}>
                          <AppText
                            fontType={SF_PRO_DISPLAY_SEMIBOLD}
                            style={[styles.prdName, styles.discount]}>
                            Coupon Discount
                          </AppText>
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={[styles.prdName, styles.help]}>
                            {' '}
                            - ₹ {Math.round(order.discount).toFixed()}
                          </AppText>
                        </View>

                        {order.cartrequest.hasOwnProperty('loyaltyDiscount') &&
                          Math.round(
                            order.cartrequest.loyaltyDiscount,
                          ).toFixed() > 0 && (
                            <View style={styles.orderItemInnerList}>
                              <AppText
                                fontType={SF_PRO_DISPLAY_SEMIBOLD}
                                style={[styles.prdName, styles.discount]}>
                                Loyalty Discount
                              </AppText>
                              <AppText
                                fontType={SF_PRO_DISPLAY}
                                style={[styles.prdName, styles.help]}>
                                - ₹{' '}
                                {Math.round(
                                  order.cartrequest.loyaltyDiscount,
                                ).toFixed()}
                              </AppText>
                            </View>
                          )}

                        <View style={styles.orderItemInnerList}>
                          <AppText
                            fontType={SF_PRO_DISPLAY_SEMIBOLD}
                            style={[styles.prdName, styles.discount]}>
                            Delivery Charges
                          </AppText>
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={[styles.prdName, styles.discount]}>
                            {' '}
                            ₹{' '}
                            {Math.round(
                              order.cartrequest.deliveryCharges,
                            ).toFixed()}
                          </AppText>
                        </View>

                        {console.log(
                          'order.cartrequestorder.cartrequest',
                          order.cartrequest,
                        )}
                        {Math.round(
                          order.cartrequest.handlingCharges,
                        ).toFixed() > 0 && (
                          <View style={styles.orderItemInnerList}>
                            <AppText
                              fontType={SF_PRO_DISPLAY_SEMIBOLD}
                              style={[styles.prdName, styles.discount]}>
                              Handling Charges
                            </AppText>
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={[styles.prdName, styles.discount]}>
                              {' '}
                              ₹{' '}
                              {Math.round(
                                order.cartrequest.handlingCharges,
                              ).toFixed()}
                            </AppText>
                          </View>
                        )}

                        <View style={styles.orderItemInnerList}>
                          <AppText
                            fontType={SF_PRO_DISPLAY_BOLD}
                            style={[styles.prdName, styles.total]}>
                            Total
                          </AppText>
                          <AppText
                            fontType={SF_PRO_DISPLAY_BOLD}
                            style={[styles.prdName, styles.total]}>
                            ₹{' '}
                            {item.hasOwnProperty('updatedAmountTotal')
                              ? Math.round(order.updatedAmountTotal).toFixed()
                              : Math.round(
                                  order.cartrequest.amountTotal,
                                ).toFixed()}
                          </AppText>
                        </View>
                      </View>

                      {item.hasOwnProperty('cartUpdated') && (
                        <>
                          {item.cartUpdated && (
                            <ModifiedOrderStmt
                              paidAmount={Math.round(
                                order.cartrequest.amountTotal,
                              ).toFixed()}
                            />
                          )}
                        </>
                      )}

                      {item.refundStatus == 2 && (
                        <>
                          <View style={styles.rightPriceContainer}></View>
                          {item?.loyaltyRefund > 0 || item?.refundValue > 0 ? (
                            <>
                              <View style={styles.divider} />
                              {item.isOpen &&
                              (item.isCancelled ||
                                (item.isDelivered && item?.refundValue > 0)) ? (
                                <View>
                                  <View
                                    style={{
                                      flexDirection: 'row',
                                      alignItems: 'center',
                                      paddingHorizontal: HORIZONTALMARGIN,
                                      top: 7,
                                    }}>
                                    <AppIcon
                                      iconType={IconType.fontAwsome}
                                      name="redo-alt"
                                      color="#868686"
                                      size={18}
                                    />
                                    <AppText
                                      fontType={SF_PRO_DISPLAY}
                                      style={styles.return}>
                                      Refund of ₹{' '}
                                      {item.isCancelled
                                        ? item.amountTotal
                                        : item.refundValue}{' '}
                                      processed
                                      {/* need to change to refundValue ,once refundValue gets captured */}
                                    </AppText>
                                  </View>
                                </View>
                              ) : null}

                              {item.isOpen && item?.loyaltyRefund > 0 ? (
                                <View>
                                  <View
                                    style={{
                                      flexDirection: 'row',
                                      alignItems: 'center',
                                      paddingHorizontal: HORIZONTALMARGIN,
                                      top: 7,
                                      marginTop: 10,
                                    }}>
                                    <AppIcon
                                      iconType={IconType.fontAwsome}
                                      name="redo-alt"
                                      color="#868686"
                                      size={18}
                                    />
                                    <AppText
                                      fontType={SF_PRO_DISPLAY}
                                      style={styles.return}>
                                      Refund of Loyalty cash{' '}
                                      {item?.loyaltyRefund} processed
                                      {/* need to change to refundValue ,once refundValue gets captured */}
                                    </AppText>
                                  </View>
                                </View>
                              ) : null}
                              <View style={styles.divider} />
                            </>
                          ) : null}
                        </>
                      )}
                    </View>
                    <View style={styles.viewDetails}>
                      <TouchableOpacity
                        onPress={() => {
                          this.onViewLessPress(item, index);
                        }}>
                        <AppText
                          fontType={SF_PRO_DISPLAY_MEDIUM}
                          style={{
                            ...styles.serviceViewDetails,
                            fontSize: 16,
                          }}>
                          <Image
                            style={{height: 18, width: 18}}
                            source={require('../../../assets/minus.png')}
                            resizeMode="contain"
                          />{' '}
                          View Less
                        </AppText>
                      </TouchableOpacity>
                    </View>
                  </Collapsible>
                )}
                {/* {item.isOpen && item.isCancelled||(item.isDelivered && item?.refundValue>0) ? (
    <View>
      <View style={styles.divider} />
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: HORIZONTALMARGIN,
          top: 7,
        }}>
        <AppIcon
          iconType={IconType.fontAwsome}
          name="redo-alt"
          color="#868686"
          size={18}
        />
        <AppText fontType={SF_PRO_DISPLAY} style={styles.return}>
          Refund of ₹ {item.isCancelled?item.amountTotal:item.refundValue} processed
        </AppText>
      </View>
      <View style={styles.divider} />
    </View>
  ) : null} */}

                <View style={styles.helpCancelContainer}>
                  <View style={{overflow: 'hidden'}}>
                    <TouchableOpacity
                      style={style.dottedBorderGreen}
                      onPress={() => this.needHelp(item)}>
                      <AppText
                        fontType={SF_PRO_DISPLAY_BOLD}
                        style={styles.help}>
                        Need help?
                      </AppText>
                    </TouchableOpacity>
                  </View>
                  <View style={styles.centerBadge}>
                    {order.hasOwnProperty('subscribeId') ? (
                      order.subscribeId.length > 2 ? (
                        <SubBadge />
                      ) : (
                        <GroceryBadge />
                      )
                    ) : (
                      <GroceryBadge />
                    )}
                  </View>

                  {item.hasOwnProperty('subscribeId') ? null : (
                    <>
                      {order.isCancelled ? (
                        <TouchableOpacity
                          onPress={() => this.cancelOrder(item)}>
                          <AppText
                            fontType={SF_PRO_DISPLAY_BOLD}
                            style={styles.reOrder}>
                            Re-Order
                          </AppText>
                        </TouchableOpacity>
                      ) : (
                        <>
                          {order[perishability].orderStatus.toLowerCase() ===
                          'out for delivery' ? (
                            <AppText
                              fontType={SF_PRO_DISPLAY_BOLD}
                              style={{color: '#999'}}>
                              Cancel
                            </AppText>
                          ) : (
                            <View style={{overflow: 'hidden'}}>
                              <TouchableOpacity
                                style={style.dottedBorderRed}
                                onPress={() => this.cancelOrder(item)}>
                                <AppText
                                  fontType={SF_PRO_DISPLAY_SEMIBOLD}
                                  style={styles.cancel}>
                                  {order.isCancelled ? (
                                    <AppText
                                      fontType={SF_PRO_DISPLAY_BOLD}
                                      style={styles.reOrder}>
                                      Re-Order
                                    </AppText>
                                  ) : !order.isCancelled &&
                                    !order.isDelivered ? (
                                    <AppText
                                      fontType={SF_PRO_DISPLAY_BOLD}
                                      style={styles.cancel}>
                                      Cancel
                                    </AppText>
                                  ) : (
                                    <AppText
                                      fontType={SF_PRO_DISPLAY_BOLD}
                                      style={styles.reOrder}>
                                      'Re-order'
                                    </AppText>
                                  )}
                                </AppText>
                              </TouchableOpacity>
                            </View>
                          )}
                        </>
                      )}
                    </>
                  )}
                </View>
              </View>
            </>
          );
        }
      } else if (item.orderType === 'marketplace') {
        return (
          <>
            <View style={styles.separator} />
            <View style={styles.orderContainer}>
              <View style={styles.ordertDetailTile}>
                <AppIcon
                  iconType={IconType.materialCommunityIcons}
                  name="toolbox-outline"
                  color="#868686"
                  size={22}
                />
                <AppText fontType={SF_PRO_DISPLAY} style={styles.orderId}>
                  Order ID #{item.id}
                </AppText>
                <AppText
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={{
                    ...styles.orderStatus,
                    color: this.getColorByStatus(item.statusCode),
                  }}>
                  {this.getValueByKey(enums.statusEnum, `${item.statusCode}`)}
                </AppText>
              </View>
              <View style={styles.orderStatusContainer}>
                <View>
                  <AppText fontType={SF_PRO_DISPLAY} style={styles.ordered}>
                    Ordered
                  </AppText>
                </View>
                <View style={styles.statusOrderSlideCenterContainer}>
                  {item.statusCode === 1 || item.statusCode === 2 ? (
                    <>
                      <Slider
                        style={{
                          width: '90%',
                          height: 10,
                          marginHorizontal: '5%',
                        }}
                        minimumValue={0}
                        value={item.statusCode}
                        maximumValue={2}
                        disabled={true}
                        minimumTrackTintColor={SECONDRY_COLOR}
                        thumbTintColor={SECONDRY_COLOR}
                        maximumTrackTintColor="#d8d8d8"
                        thumbStyle={{height: 8, width: 8}}
                      />
                    </>
                  ) : (
                    <></>
                  )}
                </View>
                <View style={styles.rightContainer}>
                  <AppText fontType={SF_PRO_DISPLAY} style={styles.ordered}>
                    Expected
                  </AppText>
                </View>
              </View>

              <View
                style={[
                  styles.orderStatusContainer,
                  {justifyContent: 'space-between', marginTop: 0},
                ]}>
                <View>
                  <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                    {moment(item.createdAt).format('DD MMM, hh:mm a')}
                  </AppText>
                </View>

                <View style={styles.rightContainer}>
                  <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                    {moment(item.sellerExpectedDelivery).format(
                      'DD MMM, hh:mm a',
                    )}
                  </AppText>
                </View>
              </View>

              <View style={styles.divider} />
              {!item.isOpen ? (
                <View>
                  <View style={styles.orderDetaile}>
                    <View style={styles.ItemList}>
                      <AppText
                        fontType={SF_PRO_DISPLAY}
                        style={styles.serviceOrder}>
                        Total items: {item.cart.length}
                      </AppText>
                    </View>
                  </View>
                  <View style={styles.viewDetails}>
                    <TouchableOpacity
                      // style={styles.otherContainer}
                      onPress={() => {
                        this.onOtherPress(item, index);
                      }}>
                      <AppText
                        fontType={SF_PRO_DISPLAY_MEDIUM}
                        style={{...styles.serviceViewDetails, fontSize: 16}}>
                        <Image
                          style={{height: 18, width: 18}}
                          source={require('../../../assets/plus.png')}
                          resizeMode="contain"
                        />{' '}
                        View Details
                      </AppText>
                    </TouchableOpacity>
                  </View>
                </View>
              ) : null}
              <Collapsible collapsed={!item.isOpen}>
                <View style={styles.orderItemList}>
                  {item.cart && (
                    <View style={styles.shipmentContainer}>
                      <AppText
                        style={[
                          styles.orderStatusContainer,
                          {marginTop: 0, paddingHorizontal: 0},
                        ]}
                        fontType={SF_PRO_DISPLAY}>
                        Shipment 1 of 1
                      </AppText>

                      <AppText
                        style={[
                          styles.orderStatusContainer,
                          {marginTop: 0, paddingHorizontal: 0},
                        ]}
                        fontType={SF_PRO_DISPLAY}>
                        {this.getValueByKey(
                          enums.statusEnum,
                          `${item.statusCode}`,
                        )}
                      </AppText>
                    </View>
                  )}

                  <View>
                    {item.cart.map((prd, index) => {
                      return (
                        <View
                          style={[
                            styles.orderStatusContainer,
                            {
                              flex: 1,
                              justifyContent: 'space-between',
                              paddingHorizontal: 0,
                              flexDirection: 'row',
                            },
                          ]}>
                          <Image
                            style={{height: 30, width: 30}}
                            source={require('../../../assets/tick.png')}
                            resizeMode="contain"
                          />
                          {/* {item.isCancelled ? (
                      <Image
                        style={{height: 30, width: 30}}
                        source={require('../../../assets/cancelled.png')}
                        resizeMode="contain"
                      />
                    ) : prd.status.toLowerCase() === 'pending' ? (
                      <Image
                        style={{height: 30, width: 30}}
                        source={require('../../../assets/pending.png')}
                        resizeMode="contain"
                      />
                    ) :
                       prd.status.toLowerCase() === 'out for delivery' ||
                      prd.status.toLowerCase() === 'completed' ? (
                                                    <Image
                        style={{height: 30, width: 30}}
                        source={require('../../../assets/delivered.png')}
                        resizeMode="contain"
                      />
                    ) : (
                      <Image
                        style={{height: 30, width: 30}}
                        source={require('../../../assets/tick.png')}
                        resizeMode="contain"
                      />
                    )} */}
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={{
                              fontSize: 14,
                              width: '45%',
                            }}>
                            {prd.brand}-{prd.name}
                            {'\n'}
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={{
                                fontSize: 14,
                              }}>
                              <AppText
                                style={{
                                  fontSize: 14,
                                }}>
                                {prd.unit}
                              </AppText>
                            </AppText>
                          </AppText>

                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={{
                              fontSize: 14,
                              width: '16%',
                              marginHorizontal: '4.5%',
                            }}>
                            x{prd.qty}
                          </AppText>
                          <AppText
                            fontType={SF_PRO_DISPLAY}
                            style={{
                              fontSize: 14,
                              width: '30%',
                              justifyContent: 'flex-end',
                            }}>
                            ₹ {parseFloat(prd.priceDiscounted)}
                          </AppText>
                        </View>
                      );
                    })}
                    <View style={[styles.orderDivider]} />

                    <View
                      style={[styles.orderItemInnerList, {marginTop: '5%'}]}>
                      <AppText
                        fontType={SF_PRO_DISPLAY_SEMIBOLD}
                        style={[styles.prdName, styles.sunTotal]}>
                        Subtotal
                      </AppText>
                      <AppText
                        fontType={SF_PRO_DISPLAY_SEMIBOLD}
                        style={[styles.prdName, styles.sunTotal]}>
                        ₹{' '}
                        {item.hasOwnProperty('updatedAmount')
                          ? Math.round(order.updatedAmount).toFixed()
                          : Math.round(order.amount).toFixed()}
                      </AppText>
                    </View>

                    <View style={styles.orderItemInnerList}>
                      <AppText
                        fontType={SF_PRO_DISPLAY_SEMIBOLD}
                        style={[styles.prdName, styles.discount]}>
                        Discount
                      </AppText>
                      <AppText
                        fontType={SF_PRO_DISPLAY}
                        style={[styles.prdName, styles.help]}>
                        {' '}
                        - ₹ {Math.round(item.discount).toFixed()}
                      </AppText>
                    </View>

                    {item.couponDiscount > 0 ? (
                      <View style={styles.orderItemInnerList}>
                        <AppText
                          fontType={SF_PRO_DISPLAY_SEMIBOLD}
                          style={[styles.prdName, styles.discount]}>
                          Coupon Discount
                        </AppText>
                        <AppText
                          fontType={SF_PRO_DISPLAY}
                          style={[styles.prdName, styles.help]}>
                          {' '}
                          - ₹ {Math.round(item.couponDiscount).toFixed()}
                        </AppText>
                      </View>
                    ) : (
                      <></>
                    )}

                    <View style={styles.orderItemInnerList}>
                      <AppText
                        fontType={SF_PRO_DISPLAY_SEMIBOLD}
                        style={[styles.prdName, styles.total]}>
                        Total
                      </AppText>
                      <AppText
                        fontType={SF_PRO_DISPLAY_SEMIBOLD}
                        style={[styles.prdName, styles.total]}>
                        ₹ {Math.round(item.amountTotal).toFixed()}
                      </AppText>
                    </View>
                  </View>
                  <View style={styles.rightPriceContainer}></View>

                  {item.hasOwnProperty('cartUpdated') && (
                    <>
                      {item.cartUpdated && (
                        <ModifiedOrderStmt
                          paidAmount={Math.round(item.amountTotal).toFixed()}
                        />
                      )}
                    </>
                  )}

                  {item.refundStatus == 2 && (
                    <>
                      <View style={styles.rightPriceContainer}></View>
                      {item?.loyaltyRefund > 0 || item?.refundValue > 0 ? (
                        <>
                          <View style={styles.divider} />
                          {item.isOpen &&
                          (item.isCancelled ||
                            (item.isDelivered && item?.refundValue > 0)) ? (
                            <View>
                              <View
                                style={{
                                  flexDirection: 'row',
                                  alignItems: 'center',
                                  paddingHorizontal: HORIZONTALMARGIN,
                                  top: 7,
                                }}>
                                <AppIcon
                                  iconType={IconType.fontAwsome}
                                  name="redo-alt"
                                  color="#868686"
                                  size={18}
                                />
                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={styles.return}>
                                  Refund of ₹{' '}
                                  {item.isCancelled
                                    ? item.amountTotal
                                    : item.refundValue}{' '}
                                  processed
                                  {/* need to change to refundValue ,once refundValue gets captured */}
                                </AppText>
                              </View>
                            </View>
                          ) : null}

                          {item.isOpen && item?.loyaltyRefund > 0 ? (
                            <View>
                              <View
                                style={{
                                  flexDirection: 'row',
                                  alignItems: 'center',
                                  paddingHorizontal: HORIZONTALMARGIN,
                                  top: 7,
                                  marginTop: 10,
                                }}>
                                <AppIcon
                                  iconType={IconType.fontAwsome}
                                  name="redo-alt"
                                  color="#868686"
                                  size={18}
                                />
                                <AppText
                                  fontType={SF_PRO_DISPLAY}
                                  style={styles.return}>
                                  Refund of Loyalty cash {item?.loyaltyRefund}{' '}
                                  processed
                                  {/* need to change to refundValue ,once refundValue gets captured */}
                                </AppText>
                              </View>
                            </View>
                          ) : null}
                          <View style={styles.divider} />
                        </>
                      ) : null}
                    </>
                  )}
                </View>
                <View style={styles.viewDetails}>
                  <TouchableOpacity
                    onPress={() => {
                      this.onViewLessPress(item, index);
                    }}>
                    <AppText
                      fontType={SF_PRO_DISPLAY_MEDIUM}
                      style={{...styles.serviceViewDetails, fontSize: 16}}>
                      <Image
                        style={{height: 18, width: 18}}
                        source={require('../../../assets/minus.png')}
                        resizeMode="contain"
                      />{' '}
                      View Less
                    </AppText>
                  </TouchableOpacity>
                </View>
              </Collapsible>
              {/* {item.isOpen && (item.isCancelled||(item.isDelivered && item?.refundValue>0)) ? (
      <View>
        <View style={styles.divider} />
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: HORIZONTALMARGIN,
            top: 7,
          }}>
          <AppIcon
            iconType={IconType.fontAwsome}
            name="redo-alt"
            color="#868686"
            size={18}
          />
          <AppText fontType={SF_PRO_DISPLAY} style={styles.return}>
            Refund of ₹ {item.isCancelled?item.amountTotal:item.refundValue} processed
          </AppText>
        </View>
        <View style={styles.divider} />
      </View>
    ) : null} */}

              <View style={styles.helpCancelContainer}>
                <View style={{overflow: 'hidden'}}>
                  <TouchableOpacity
                    style={style.dottedBorderGreen}
                    onPress={() => this.needHelp(item)}>
                    <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.help}>
                      Need help?
                    </AppText>
                  </TouchableOpacity>
                </View>

                {/* {order.isCancelled ? (
      <TouchableOpacity onPress={() => this.cancelOrder(item)}>
        <AppText
          fontType={SF_PRO_DISPLAY_SEMIBOLD}
          style={styles.cancel}>
          Re-Order
        </AppText>
      </TouchableOpacity>
    ) : (
      <TouchableOpacity onPress={() => this.cancelOrder(item)}>
        <AppText
          fontType={SF_PRO_DISPLAY_SEMIBOLD}
          style={styles.cancel}>
          {order.isCancelled
            ? 'Re-Order'
            : !order.isCancelled && !order.isDelivered
            ? 'Cancel'
            : 'Re-order'}
        </AppText>
      </TouchableOpacity>
    )} */}

                <TouchableOpacity
                  onPress={() =>
                    item.statusCode === 2
                      ? {}
                      : this.marketOrderCancelConfirmation(item)
                  }>
                  <AppText
                    fontType={SF_PRO_DISPLAY_BOLD}
                    style={[
                      styles.cancel,
                      {
                        color: this.getCancelColorByStatus(item.statusCode),
                      },
                    ]}>
                    {/* {order.isCancelled
    ? 'Re-Order'
    : !order.isCancelled && !order.isDelivered
    ? 'Cancel booking'
    : 'Re-order'} */}
                    {item.statusCode === 1 || item.statusCode === 2 ? (
                      'Cancel'
                    ) : (
                      <>
                        <AppText
                          fontType={SF_PRO_DISPLAY_BOLD}
                          style={[
                            styles.cancel,
                            {
                              color: '#FFD16B',
                            },
                          ]}></AppText>
                      </>
                    )}
                  </AppText>
                </TouchableOpacity>
              </View>
            </View>
          </>
        );
      } else if (item.orderType === 'event') {
      }
    }
  }

  getValueByKey(object, row) {
    return object[row];
  }

  // {"servicesEnum": {"Canceled": 3, "Completed": 2, "Pending": 1}, "slotEnum": {"12pm - 3pm": 2, "3pm - 6pm": 3, "6pm - 8pm": 4, "9am - 12pm": 1}, "statusEnum": {"1": "Under Prcoess", "2": "Partner Assigned", "3": "Completed", "4": "Canceled"}}
  getColorByStatus(status) {
    if (status === 1) {
      return '#323B4C';
    } else if (status === 2) {
      return '#323B4C';
    } else if (status === 3) {
      return SECONDRY_COLOR;
    } else if (status === 4) {
      return '#CE455A';
    } else {
      return '#323B4C';
    }
  }
  getKeyByStatus(status) {
    if (status === 'under process') return 1;
    else if (status === 'out for delivery') return 2;
    else if (status === 'pending') return 3;
    else if (status === 'completed') return 4;
    else if (status === 'cancelled') return 5;
  }
  getValueByKeyOrder(status) {
    if (status === 1) return 'Under Process';
    else if (status === 2) return 'Out for delivery';
    else if (status === 3) return 'Pending';
    else if (status === 4) return 'Completed';
    else if (status === 5) return 'Cancelled';
  }
  getCancelColorByStatus(status) {
    if (status === 1) {
      return '#CE455A';
    } else if (status === 2) {
      return '#9AA9B8';
    } else if (status === 3) {
      return '#E57D43';
    } else if (status === 4) {
      return '#D3455B';
    } else {
      return '#323B4C';
    }
  }

  renderDetailsView(item, index) {
    console.log('ZZZZZZ', item);
    return (
      <>
        <View style={[styles.orderStatusContainer]}>
          <View>
            <AppText fontType={SF_PRO_DISPLAY} style={styles.serviceOrder}>
              Placed on
            </AppText>
            <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
              {moment(item.orderData.createdAt).format('DD MMM, hh:mm a')}
            </AppText>
          </View>
          <View style={styles.statusCenterContainer}></View>
          <View style={styles.rightContainer}>
            <AppText fontType={SF_PRO_DISPLAY} style={styles.serviceOrder}>
              Rs. {item.orderData.amountTotal}
            </AppText>
            <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
              {item.orderData.isPaid ? 'Paid' : 'Pay on delivery'}
            </AppText>
          </View>
        </View>
        <View style={[styles.divider]} />
        {/* shipment */}

        {item.orderShipment.map((shipmentItem, shipmentIndex) => {
          return (
            <>
              <AppText
                style={styles.orderStatusContainer}
                fontType={SF_PRO_DISPLAY_BOLD}>{`Shipment ${
                shipmentIndex + 1
              } of ${item.orderShipment.length}`}</AppText>
              <View style={styles.orderStatusContainer}>
                <View>
                  <AppText
                    fontType={SF_PRO_DISPLAY}
                    style={styles.serviceOrder}>
                    Ordered
                  </AppText>
                </View>
                <View style={[styles.statusCenterContainer]}>
                  {shipmentItem.statusCode === 1 ||
                  shipmentItem.statusCode === 2 ? (
                    <>
                      <Slider
                        style={{
                          width: '90%',
                          height: 10,
                          marginHorizontal: '3%',
                        }}
                        minimumValue={0}
                        value={1}
                        maximumValue={2}
                        disabled={true}
                        minimumTrackTintColor={SECONDRY_COLOR}
                        thumbTintColor={SECONDRY_COLOR}
                        maximumTrackTintColor="#d8d8d8"
                        thumbStyle={{height: 8, width: 8}}
                      />
                    </>
                  ) : shipmentItem.statusCode === 3 ? (
                    <>
                      <Slider
                        style={{
                          width: '90%',
                          height: 10,
                          marginHorizontal: '3%',
                        }}
                        minimumValue={0}
                        value={2}
                        maximumValue={2}
                        disabled={true}
                        minimumTrackTintColor={SECONDRY_COLOR}
                        thumbTintColor={SECONDRY_COLOR}
                        maximumTrackTintColor="#d8d8d8"
                        thumbStyle={{height: 8, width: 8}}
                      />
                    </>
                  ) : (
                    <></>
                  )}
                </View>
                <View style={styles.rightContainer}>
                  <AppText
                    fontType={SF_PRO_DISPLAY}
                    style={styles.serviceOrder}>
                    {this.getValueByKey(
                      enums.statusEnum,
                      `${shipmentItem.statusCode}`,
                    ) === 'Partner Assigned'
                      ? 'Appointment'
                      : this.getValueByKey(
                          enums.statusEnum,
                          `${shipmentItem.statusCode}`,
                        )}
                  </AppText>
                </View>
              </View>

              <View
                style={[
                  styles.orderStatusContainer,
                  {justifyContent: 'space-between', marginTop: 2},
                ]}>
                <View>
                  <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                    {moment(shipmentItem.createdAt).format('DD MMM, hh:mm a')}
                  </AppText>
                </View>

                <View style={styles.rightContainer}>
                  <AppText
                    fontType={SF_PRO_DISPLAY}
                    style={[styles.date, {marginTop: 8}]}>
                    {moment(shipmentItem.date).format('DD MMM')},
                    {this.getValueByKey(
                      enums.slotEnum,
                      `${shipmentItem.slotId}`,
                    )}
                  </AppText>
                </View>
              </View>

              {shipmentItem.services.map((serviceItems, serviceIndex) => {
                return (
                  <View
                    style={{
                      ...styles.orderStatusContainer,
                      justifyContent: 'center',
                      flex: 1,
                      alignItems: 'center',
                      paddingHorizontal: 30,
                      flexDirection: 'row',
                    }}>
                    {serviceItems.status === 5 ? (
                      <Image
                        style={{height: 30, width: 30}}
                        source={require('../../../assets/cancelled.png')}
                        resizeMode="contain"
                      />
                    ) : serviceItems.status === 2 ||
                      serviceItems.status === 4 ? (
                      <Image
                        style={{height: 30, width: 30}}
                        source={require('../../../assets/delivered.png')}
                        resizeMode="contain"
                      />
                    ) : serviceItems.status === 3 ? (
                      <Image
                        style={{height: 30, width: 30}}
                        source={require('../../../assets/pending.png')}
                        resizeMode="contain"
                      />
                    ) : (
                      <Image
                        style={{height: 30, width: 30}}
                        source={require('../../../assets/tick.png')}
                        resizeMode="contain"
                      />
                    )}
                    <AppText
                      fontType={SF_PRO_DISPLAY}
                      style={{
                        fontSize: 14,
                        width: '45%',
                      }}>
                      {serviceItems?.serviceCategoryName}
                      {'\n'}
                      {serviceItems.serviceName}
                    </AppText>

                    <AppText
                      fontType={SF_PRO_DISPLAY}
                      style={{
                        fontSize: 14,
                        width: '16%',
                        marginHorizontal: '4.5%',
                      }}>
                      x{serviceItems.qty}
                    </AppText>
                    <AppText
                      fontType={SF_PRO_DISPLAY}
                      style={{
                        fontSize: 14,
                        width: '30%',
                        justifyContent: 'flex-end',
                      }}>
                      Rs. {serviceItems.maxPrice}
                    </AppText>
                  </View>
                );
              })}
              <View style={[styles.serviceDivider]} />
            </>
          );
        })}

        <View
          style={[
            styles.orderStatusContainer,
            {justifyContent: 'space-between'},
          ]}>
          <View>
            <AppText fontType={SF_PRO_DISPLAY} style={styles.serviceOrder}>
              Subtotal
            </AppText>
          </View>
          <View style={styles.rightContainer}>
            <AppText fontType={SF_PRO_DISPLAY} style={styles.serviceOrder}>
              Rs. {item.orderData.amount}
            </AppText>
          </View>
        </View>

        {item.orderData.convFee > 0 ? (
          <View
            style={[
              styles.orderStatusContainer,
              {justifyContent: 'space-between'},
            ]}>
            <View>
              <AppText fontType={SF_PRO_DISPLAY} style={styles.serviceOrder}>
                Convenience
              </AppText>
            </View>
            <View style={styles.rightContainer}>
              <AppText fontType={SF_PRO_DISPLAY} style={styles.serviceOrder}>
                + Rs. {item.orderData.convFee}
              </AppText>
            </View>
          </View>
        ) : null}
        <View
          style={[
            styles.priceStatusContainer,
            {justifyContent: 'space-between'},
          ]}>
          <View>
            <AppText fontType={SF_PRO_DISPLAY} style={styles.serviceOrder}>
              Discount
            </AppText>
          </View>

          <View style={styles.rightContainer}>
            <AppText fontType={SF_PRO_DISPLAY} style={styles.help}>
              - Rs. {item.orderData.discount}
            </AppText>
          </View>
        </View>

        {item.orderData.couponDiscount > 0 ? (
          <View
            style={[
              styles.priceStatusContainer,
              {justifyContent: 'space-between'},
            ]}>
            <View>
              <AppText fontType={SF_PRO_DISPLAY} style={styles.serviceOrder}>
                Coupon Discount
              </AppText>
            </View>

            <View style={styles.rightContainer}>
              <AppText fontType={SF_PRO_DISPLAY} style={styles.help}>
                - Rs. {item.orderData.couponDiscount}
              </AppText>
            </View>
          </View>
        ) : (
          <></>
        )}

        {item.orderData.hasOwnProperty('loyaltyDiscount') &&
          Math.round(item.orderData.loyaltyDiscount).toFixed() > 0 && (
            <View
              style={[
                styles.priceStatusContainer,
                {justifyContent: 'space-between'},
              ]}>
              <View>
                <AppText fontType={SF_PRO_DISPLAY} style={styles.serviceOrder}>
                  Loyalty Discount
                </AppText>
              </View>

              <View style={styles.rightContainer}>
                <AppText fontType={SF_PRO_DISPLAY} style={styles.help}>
                  - Rs {Math.round(item.orderData.loyaltyDiscount).toFixed()}
                </AppText>
              </View>
            </View>
          )}

        <View
          style={[
            styles.orderStatusContainer,
            {justifyContent: 'space-between'},
          ]}>
          <View>
            <AppText
              fontType={SF_PRO_DISPLAY_SEMIBOLD}
              style={{...styles.serviceOrder, fontWeight: '500'}}>
              Total
            </AppText>
          </View>

          <View style={styles.rightContainer}>
            <AppText
              fontType={SF_PRO_DISPLAY_SEMIBOLD}
              style={{...styles.serviceOrder, fontWeight: '500'}}>
              Rs. {item.orderData.amountTotal}
            </AppText>
          </View>
        </View>

        {item.orderData.refundStatus === 1 ? (
          <>
            <View style={{alignItems: 'center'}}>
              <View style={styles.divider} />
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingHorizontal: HORIZONTALMARGIN,
                  top: 7,
                }}>
                <AppIcon
                  iconType={IconType.fontAwsome}
                  name="redo-alt"
                  color="#868686"
                  size={18}
                />
                <AppText fontType={SF_PRO_DISPLAY} style={styles.return}>
                  Refund of Rs. {item.orderData.refundValue} was processed.
                  {/* need to change to refundValue ,once refundValue gets captured */}
                </AppText>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingHorizontal: HORIZONTALMARGIN,
                  top: 7,
                  marginTop: 10,
                }}>
                <AppIcon
                  iconType={IconType.fontAwsome}
                  name="redo-alt"
                  color="#868686"
                  size={18}
                />
                <AppText fontType={SF_PRO_DISPLAY} style={styles.return}>
                  Refund of Loyalty cash {item.orderData.loyaltyRefund}{' '}
                  processed
                  {/* need to change to refundValue ,once refundValue gets captured */}
                </AppText>
              </View>
              <View style={styles.divider} />
            </View>
          </>
        ) : (
          <></>
        )}

        <View style={[styles.viewDetails]}>
          <TouchableOpacity
            onPress={() => {
              this.setState({
                serviceDetailsVisible: false,
                currentServiceId: item.orderData.id,
              });
              var servicehistory = this.state.oderHistory;
              servicehistory[index].isOpen = false;
              this.setState({servicehistory});
            }}>
            <AppText
              fontType={SF_PRO_DISPLAY_MEDIUM}
              style={{
                ...styles.serviceViewDetails,
                fontSize: 16,
              }}>
              <Image
                style={{height: 18, width: 18}}
                source={require('../../../assets/minus.png')}
                resizeMode="contain"
              />{' '}
              View Less
            </AppText>
          </TouchableOpacity>
        </View>
      </>
    );
  }

  refressControll() {
    this.setState({isOrderLoading: true});
    this.getUserOrder();
  }

  renderServiceItem({item, index}) {}

  startWebSocket() {
    let token = this.state.token;
    var wsURL = wsBaseUri + token;
    console.log('WSURL', wsURL);

    var ws = new WebSocket(wsURL);
    ws.binaryType = 'blob';

    ws.onopen = () => {
      console.log('CONNECTED');
    };

    ws.onmessage = (data) => {
      var res = JSON.parse(data.data);
      console.log('WSONMSGGG', res);
      if (res.event === 'order.updated') {
        let updatedOrders = res.payload.data.data.splicedData;
        this.setState({
          oderHistory: updatedOrders,
        });
      }
    };

    ws.onerror = (e) => {
      ws.close();
    };

    ws.onclose = (e) => {
      ws.onopen = () => {};
    };

    // return (
    //   <WS
    //     ref={(ref) => {
    //       this.ws = ref;
    //     }}
    //     url={wsURL}
    //     onOpen={() => {
    //       console.log('Open!WSSS');
    //       this.ws.send('Hello');
    //     }}

    //     onMessage={(msg) => console.log('WSonMessage', msg)}
    //     onError={(err) => console.log('WSonError', err)}
    //     onClose={console.log}
    //     reconnect // Will try to reconnect onClose
    //   />
    // );
  }

  render() {
    const {currentUser} = this.props.context;

    const isNotRetail = currentUser?.communityId?.nonRetail;
    return (
      <>
        <MasterView>
          <Header
            title={
              this.state.user.communityId
                ? this.state.user.communityId.name
                : ''
            }
            headerTitle={styles.headerTitle}
            isDropdown
            leftIconColor={YELLOW_COLOR}
            leftAction={LeftActionType.location}
            navigation={this.props.navigation}
            rightActions={[{type: RightActionType.search}]}
          />
          {this.state.isLoading ? (
            <View style={[styles.progrssBar, {marginTop: '50%'}]}>
              <Progressbar color={PRIMARY_COLOR} size="small" />
            </View>
          ) : (
            <>
              {this.startWebSocket()}
              <ScrollView
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}

                // refreshControl={
                //   <RefreshControl onRefresh={() => this.refressControll()} />
                // }
              >
                <View style={styles.userContainer}>
                  <AppText
                    fontType={SF_PRO_DISPLAY_BOLD}
                    style={styles.username}>
                    {this.state.user.name}
                  </AppText>
                  <AppText fontType={SF_PRO_DISPLAY} style={styles.text}>
                    {this.state.user.mobile} {'\u2022'} {this.state.user.email}
                  </AppText>
                  <AppButton
                    style={styles.btnEdit}
                    textStyle={styles.editText}
                    text="Edit"
                    onPress={() => this.onEditPress()}
                  />
                  <AppText
                    fontType={SF_PRO_DISPLAY_BOLD}
                    style={styles.address}>
                    Address
                  </AppText>
                  <AppText
                    fontType={SF_PRO_DISPLAY}
                    style={[styles.address, styles.addressLine1]}>
                    {this.state.user.name}, {this.state.user.mobile}
                  </AppText>
                  <AppText
                    fontType={SF_PRO_DISPLAY}
                    style={[styles.address, styles.addressLine2]}>
                    {this.state.user.addressWing}, {this.state.user.addressFlat}
                    ,{' '}
                    {this.state.user.communityId
                      ? this.state.user.communityId.name
                      : ''}
                  </AppText>
                </View>
                {/* <TouchableOpacity
                  style={styles.refereContainer}
                  onPress={() => {
                    this.goRefer();
                  }}>
                  <AppIcon name="phone" size={20} />
                  <Refer width={25} height={23} />
                  <View style={styles.referContainer}>
                    <AppText
                      style={styles.refer}
                      fontType={SF_PRO_DISPLAY_BOLD}>
                      Refer your neighbor
                    </AppText>
                    <AppText style={styles.invite} fontType={SF_PRO_DISPLAY}>
                      Invite and earn discounts
                    </AppText>
                  </View>
                  <AppIcon
                    iconType={IconType.materialIcons}
                    name="keyboard-arrow-right"
                    size={28}
                    color="#5F5F5F"
                  />
                </TouchableOpacity> */}

                <TouchableOpacity
                  style={[styles.refereContainer, styles.helpContainer]}
                  onPress={() => this.goHelpCenter()}>
                  {/* <AppIcon name="phone" size={20} /> */}
                  <HelpCenter width={24} height={24} />
                  <View style={styles.referContainer}>
                    <AppText
                      style={styles.refer}
                      fontType={SF_PRO_DISPLAY_BOLD}>
                      Help Center
                    </AppText>
                    <AppText style={styles.invite} fontType={SF_PRO_DISPLAY}>
                      Contact us for any queries
                    </AppText>
                  </View>
                  <AppIcon
                    iconType={IconType.materialIcons}
                    name="keyboard-arrow-right"
                    size={28}
                    color="#5F5F5F"
                  />
                </TouchableOpacity>

                {this.state.ordersCounts?.niflrOrders > 0 && (
                  <TouchableOpacity
                    style={[styles.refereContainer, styles.helpContainer]}
                    onPress={() =>
                      this.props.navigation.navigate('DMOrderHistory')
                    }>
                    <AppIcon size={22} name="qrcode" />
                    <View style={styles.referContainer}>
                      <AppText
                        style={styles.refer}
                        fontType={SF_PRO_DISPLAY_BOLD}>
                        DM 24x7 Orders
                      </AppText>
                      <AppText style={styles.invite} fontType={SF_PRO_DISPLAY}>
                        Here you'll see all the DM 24x7 Orders
                      </AppText>
                    </View>
                    <AppIcon
                      iconType={IconType.materialIcons}
                      name="keyboard-arrow-right"
                      size={28}
                      color="#5F5F5F"
                    />
                  </TouchableOpacity>
                )}

                <TouchableOpacity
                  style={[styles.refereContainer, styles.helpContainer]}
                  onPress={() => this.goRewards()}>
                  <Image
                    source={require('./../../images/reward.png')}
                    style={{width: 30, height: 30}}
                  />
                  <View style={styles.referContainer}>
                    <AppText
                      style={styles.refer}
                      fontType={SF_PRO_DISPLAY_BOLD}>
                      My Rewards
                    </AppText>
                    <AppText style={styles.invite} fontType={SF_PRO_DISPLAY}>
                      Unlock & win exciting rewards
                    </AppText>
                  </View>
                  <AppIcon
                    iconType={IconType.materialIcons}
                    name="keyboard-arrow-right"
                    size={28}
                    color="#5F5F5F"
                  />
                </TouchableOpacity>

                {/* {global.isNiflr ? ( */}
                <>
                  <TouchableOpacity
                    style={[styles.refereContainer, styles.helpContainer]}
                    onPress={() => this.goSubscriptionScreen()}>
                    {/* <AppIcon name="phone" size={20} /> */}
                    <SubIcon width={24} height={24} />
                    <View style={styles.referContainer}>
                      <AppText
                        style={styles.refer}
                        fontType={SF_PRO_DISPLAY_BOLD}>
                        My Subscriptions
                      </AppText>
                      <AppText style={styles.invite} fontType={SF_PRO_DISPLAY}>
                        For daily hassle free deliveries
                      </AppText>
                    </View>
                    <View style={styles.rightContainer}>
                      <View style={{flexDirection: 'row'}}>
                        <View style={{marginTop: 5}}>
                          {this.state.mySubscriptionsCount < 1 ? (
                            <AppText
                              style={styles.walletred}
                              fontType={SF_PRO_DISPLAY_BOLD}>
                              {this.state.mySubscriptionsCount} Active
                            </AppText>
                          ) : (
                            <AppText
                              style={styles.walletgreen}
                              fontType={SF_PRO_DISPLAY_BOLD}>
                              {this.state.mySubscriptionsCount} Active
                            </AppText>
                          )}
                        </View>
                        <AppIcon
                          iconType={IconType.materialIcons}
                          name="keyboard-arrow-right"
                          size={28}
                          color="#5F5F5F"
                        />
                      </View>
                    </View>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.refereContainer, styles.helpContainer]}
                    onPress={() => this.goWalletScreen()}>
                    {/* <AppIcon name="phone" size={20} /> */}
                    <WalletIcon width={22} height={22} />
                    <View style={styles.referContainer}>
                      <AppText
                        style={styles.refer}
                        fontType={SF_PRO_DISPLAY_BOLD}>
                        My Wallet & Loyalty Cash
                      </AppText>
                      <AppText style={styles.invite} fontType={SF_PRO_DISPLAY}>
                        Recharge Amount and Check Transactions
                      </AppText>
                    </View>

                    <View style={styles.rightContainer}>
                      <View style={{flexDirection: 'row'}}>
                        <View style={{marginTop: 5}}>
                          {this.state.walletBalance < 300 ? (
                            <AppText
                              style={styles.walletred}
                              fontType={SF_PRO_DISPLAY_BOLD}>
                              Rs {this.state.walletBalance}
                            </AppText>
                          ) : (
                            <AppText
                              style={styles.walletgreen}
                              fontType={SF_PRO_DISPLAY_BOLD}>
                              Rs {this.state.walletBalance}
                            </AppText>
                          )}
                        </View>
                        <AppIcon
                          iconType={IconType.materialIcons}
                          name="keyboard-arrow-right"
                          size={28}
                          color="#5F5F5F"
                        />
                      </View>
                    </View>
                  </TouchableOpacity>
                </>
                {/* ) : null} */}

                <View style={styles.userContainer}></View>

                {!isNotRetail && !this.state.isOrderLoading ? (
                  <>
                    <TouchableOpacity
                      style={[styles.refereContainer, styles.helpContainer]}
                      onPress={() =>
                        this.setState({
                          isOrdersVisible: !this.state.isOrdersVisible,
                        })
                      }>
                      {/* <AppIcon name="phone" size={20} /> */}
                      <AppIcon
                        iconType={IconType.fontAwsome}
                        name="clipboard-list"
                        color="#323b4c"
                        size={24}
                      />
                      <View style={styles.referContainer}>
                        <AppText
                          style={styles.refer}
                          fontType={SF_PRO_DISPLAY_BOLD}>
                          Orders
                        </AppText>
                        <AppText
                          style={styles.invite}
                          fontType={SF_PRO_DISPLAY}>
                          Past Orders
                        </AppText>
                      </View>

                      <View style={styles.rightContainer}>
                        <View style={{flexDirection: 'row'}}>
                          <AppIcon
                            iconType={IconType.materialIcons}
                            name={
                              this.state.isOrdersVisible
                                ? 'keyboard-arrow-right'
                                : 'keyboard-arrow-down'
                            }
                            size={28}
                            color="#5F5F5F"
                          />
                        </View>
                      </View>
                    </TouchableOpacity>
                    <Collapsible collapsed={this.state.isOrdersVisible}>
                      {/* <AppText fontType={SF_PRO_DISPLAY} style={styles.order}>
      {!this.state.isOrderLoading && !this.state.isServiceLoading
        ? 'Orders'
        : 'No Orders Yet'}
    </AppText> */}
                      <FlatList
                        contentContainerStyle={{
                          paddingBottom: HORIZONTALMARGIN,
                        }}
                        data={this.state.oderHistory}
                        renderItem={this.renderItem}
                        initialNumToRender={2}
                        keyExtractor={(item) =>
                          item.type === 'services'
                            ? item.orderData._id.toString()
                            : item._id.toString()
                        }
                        // ListFooterComponent={
                        //   this.state.oderHistory.length != 0
                        //     ? this.renderFotter
                        //     : null
                        // }
                      />
                      {this.state.oderHistory.length != 0 ? (
                        <>
                          <View
                            style={[
                              {
                                alignItems: 'center',
                                justifyContent: 'center',
                                backgroundColor: PRODUC_COLOR,
                              },
                            ]}>
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={styles.viewOrders}
                              onPress={() =>
                                this.props.navigation.push('OrderHistory')
                              }>
                              View more orders
                            </AppText>
                          </View>
                        </>
                      ) : (
                        <>
                          <View
                            style={[
                              {
                                alignItems: 'center',
                                justifyContent: 'center',
                                backgroundColor: PRODUC_COLOR,
                              },
                            ]}>
                            <AppText
                              fontType={SF_PRO_DISPLAY}
                              style={styles.viewOrders}>
                              No orders to display
                            </AppText>
                          </View>
                        </>
                      )}
                    </Collapsible>
                  </>
                ) : (
                  <View
                    style={{
                      alignContent: 'center',
                      alignItems: 'center',
                      paddingVertical: 10,
                    }}>
                    <Progressbar color={PRIMARY_COLOR} size="small" />
                    <AppText
                      fontType={SF_PRO_DISPLAY}
                      style={styles.loadingOrders}>
                      Fetching your orders
                    </AppText>
                  </View>
                )}
                <View style={styles.userContainer}></View>

                {/* <View style={styles.actionButtonContainer}>
                  <AppIcon
                    iconType={IconType.fontAwsome}
                    name="clipboard-list"
                    color="#323b4c"
                    size={24}
                  />
                  <TouchableOpacity
                    style={styles.aboutUsContainer}
                    onPress={() => this.goOldServiceOrders()}>
                    <View style={{...styles.referContainer, marginLeft: 0}}>
                      <AppText
                        style={styles.actionText}
                        fontType={SF_PRO_DISPLAY_BOLD}>
                        Old Service Orders
                      </AppText>
                      <AppText style={styles.invite} fontType={SF_PRO_DISPLAY}>
                        Here you will see service orders from old app
                      </AppText>
                    </View>
                  </TouchableOpacity>
                  <AppIcon
                    iconType={IconType.materialIcons}
                    name="keyboard-arrow-right"
                    size={24}
                    color="#5F5F5F"
                  />
                </View> */}
                <TouchableOpacity
                  onPress={this.aboutUsPress}
                  style={styles.actionButtonContainer}>
                  <AppIcon
                    iconType={IconType.materialCommunityIcons}
                    name="information-outline"
                    color="#323b4c"
                    size={24}
                  />

                  <TouchableOpacity
                    onPress={this.aboutUsPress}
                    style={styles.aboutUsContainer}
                    activeOpacity={TOUCHABLE_ACTIVE_OPACITY}>
                    <AppText
                      fontType={SF_PRO_DISPLAY_BOLD}
                      style={styles.actionText}>
                      About Us
                    </AppText>
                  </TouchableOpacity>
                  <AppIcon
                    iconType={IconType.materialIcons}
                    name="keyboard-arrow-right"
                    color="#323b4c"
                    size={24}
                  />
                </TouchableOpacity>
                <View style={[styles.divider, {marginTop: 0}]} />
                <TouchableOpacity
                  style={[styles.actionButtonContainer, styles.lastButton]}
                  onPress={() => this.logout()}>
                  <AppIcon
                    iconType={IconType.materialCommunityIcons}
                    name="power-standby"
                    color="#d93737"
                    size={24}
                  />
                  <AppText
                    fontType={SF_PRO_DISPLAY_BOLD}
                    style={[styles.actionText, styles.logout]}>
                    Logout
                  </AppText>
                </TouchableOpacity>
              </ScrollView>
            </>
          )}
          <CustomAlert
            isShow={
              this.state.alertVisible && this.state.cancelReasons.length > 0
            }
            title="Cancel Order"
            cancelButton="No"
            okButton="Yes"
            okButtonClick={this.okButtonClick.bind(this)}
            cancelButtonClick={this.cancelButtonClick.bind(this)}
            reason={true}
            onChangeReason={this.onChangeReason.bind(this)}
            cancelReasons={this.state.cancelReasons}
          />
          <CustomAlert
            isShow={this.state.alertMarketVisible}
            title="Cancel Order"
            description={`Are you sure? Click Yes to continue`}
            cancelButton="No"
            okButton="Yes"
            okButtonClick={this.okButtonMarketClick.bind(this)}
            cancelButtonClick={this.cancelButtonClick.bind(this)}
          />
          <CustomAlert
            isShow={this.state.reorderDialog}
            title="Re-Order"
            description={`Some products might be out of stock.\n Do you wish to continue?`}
            cancelButton="No"
            okButton="Yes"
            okButtonClick={this.reOrderokClick.bind(this)}
            cancelButtonClick={this.reOrderCancelClick.bind(this)}
          />
          <CustomAlert
            isShow={this.state.errorDialog}
            title="Uh-oh! "
            description={`Looks like we are unable to cancel this order at the moment. Kindly raise a ticket through "Need Help" & our support team would be able to assist you.`}
            okButton="OK"
            okButtonClick={this.errorOkClick.bind(this)}
          />
          <Modal
            animationType={'fade'}
            transparent={true}
            visible={this.state.isCancel}>
            <View style={styles.outerContainer}>
              <View style={styles.progressContainer}>
                <Progressbar color={PRODUC_COLOR} />
              </View>
            </View>
          </Modal>
        </MasterView>
      </>
    );
  }
}

export default withContext()(Profile);
