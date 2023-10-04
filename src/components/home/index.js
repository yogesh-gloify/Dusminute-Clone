import React, {Component, useContext} from 'react';
import {
  View,
  Image,
  FlatList,
  BackHandler,
  ScrollView,
  TouchableOpacity,
  DeviceEventEmitter,
  Alert,
  Platform,
  AppState,
  Modal,
  Linking,
  TouchableWithoutFeedback,
  Text,
} from 'react-native';
import {
  MasterView,
  AppText,
  Header,
  CardView,
  AppAlert,
  AppButton,
  AppIcon,
  AppSlider,
  ServicePopularInSocity,
  PopuplarInSocity,
  Progressbar,
  sectionLocation,
  sectionTitle,
  Recommendations,
  Subscriptions,
  ANALYTICS,
  logEvent,
  AppProgressModal,
  FrequentlyBought,
} from '../shared';
import TimeIcon from './../../images/icons/time.svg';
import {
  LeftActionType,
  RightActionType,
  IconType,
  RECOMMENDATIONS,
  COMMUNITY_CHANGE,
  bannerType,
} from '../shared/SharedType';
import styles from './style';
import {
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY,
  TOUCHABLE_ACTIVE_OPACITY,
  SF_PRO_DISPLAY_MEDIUM,
  SECONDRY_COLOR,
  SF_PRO_DISPLAY_SEMIBOLD,
  PRIMARY_COLOR,
  HORIZONTALMARGIN,
  DIVIDER_COLOR,
  YELLOW_COLOR,
} from '../shared/AppTheme';
import AppIntroSlider from 'react-native-app-intro-slider';
import Service, {enums} from '../../utilities/Service';
import messaging from '@react-native-firebase/messaging';

import {
  getUser,
  setBanner,
  setCart,
  getFCM,
  setDeliverable,
  setFCMRefreshCount,
  getFCMRefrehCount,
  clearFCMRefresh,
  setFCM,
} from '../../utilities/AppStorage';
import CardSnakbar from '../shared/components/cardSnakbar';
import Slider from 'react-native-slider';
import moment from 'moment';

import AsyncStorage from '@react-native-async-storage/async-storage';
import AppContext from '../contexts/AppContext';
import {fcmListner} from '../../utilities/fcm';
import {TextInput} from 'react-native-gesture-handler';
import {SuggestProduct} from '../shared/components/suggestProduct';

const gridData = [{key: 'One'}, {key: 'Two'}, {key: 'Three'}, {key: 'Four'}];

const popular = [{key: 1}, {key: 2}];

class Home extends Component {
  constructor(props) {
    super(props);
    this.state = {
      user: [],
      userName: 'Akshansh',
      title: '',
      msg: 'HDFC experience high failure rate today',
      images: [],
      homeDeatil: [],
      pageItems: [],
      isLoading: true,
      isActive: true,
      isProgress: false,
      orders: [],
      showSnackbar: true,
      communityid: '',
      outOfDeliverable: false,
      outOfDeliverableModal: false,
      outOfDeliverableMsg: '',
      masterCategory: [],
      fcmToken: '',
      topBarOrderStatus: null,
      topBarRewardsStatus: null,
      isSubscribeEnabled: false,
    };
    this.renderItem = this.renderItem.bind(this);
    this.renderGridItem = this.renderGridItem.bind(this);
    this.renderMasterGridItem = this.renderMasterGridItem.bind(this);
    this.renderOrderScank = this.renderOrderScank.bind(this);
    this.goCart = this.goCart.bind(this);
    this.onBackPress = this.onBackPress.bind(this);
    this.closeSnackbar = this.closeSnackbar.bind(this);
    this.handleAppStateChange = this.handleAppStateChange.bind(this);
    this.handleOrderSnackNaviagation =
      this.handleOrderSnackNaviagation.bind(this);

    this.isSubscribeableStatus = this.isSubscribeableStatus.bind(this);
  }

  componentWillUnmount() {
    if (this.changeCommunity) this.changeCommunity.remove();
    if (Platform.OS == 'android')
      BackHandler.removeEventListener('hardwareBackPress', this.onBackPress);
    AppState.removeEventListener('change', this.handleAppStateChange);
  }

  componentDidMount() {
    this.focustPageListner = this.props.navigation.addListener('focus', () => {
      this.isSubscribeableStatus();
    });

    this.refreshFCMTokenForOldUser();

    getFCM().then((fcmToken) => {
      // alert(fcmToken);
      this.setState({fcmToken: fcmToken});
      console.log('FCMMMMM', JSON.parse(fcmToken));
    });

    fcmListner();

    logEvent(ANALYTICS.Home, ANALYTICS.Home);
    logEvent(ANALYTICS.CustomCHECKKK, ANALYTICS.CustomCHECKKK);

    this.changeCommunity = DeviceEventEmitter.addListener(
      COMMUNITY_CHANGE,
      this.onChangeCommunity.bind(this),
    );
    if (Platform.OS == 'android')
      BackHandler.addEventListener('hardwareBackPress', this.onBackPress);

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
        // this.initPage();
      });
    });
  }

  async isSubscribeableStatus() {
    try {
      await Service.getStatus().then(async (res) => {
        console.log('RESSSSSSSS', res);
        if (res.success) {
          this.setState({
            isSubscribeEnabled: res.data.isSubscribeable,
          });
        } else {
          this.setState({
            isSubscribeEnabled: false,
          });
        }
      });
    } catch (error) {
      this.setState({
        isSubscribeEnabled: false,
      });
    }
  }

  refreshFCMTokenForOldUser() {
    // clearFCMRefresh();

    getFCMRefrehCount().then((isTrue) => {
      let isTruee = JSON.parse(isTrue);
      console.log('isTruee', isTruee);
      if (isTruee === null) {
        this.checkTokenAndRefresh();
        setFCMRefreshCount(true);
      }
    });
  }

  async checkTokenAndRefresh() {
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    // const enabled = await messaging().hasPermission();
    console.log('fcmSTATUS##', enabled);

    if (enabled) {
      const fcmToken = await messaging().getToken();
      setFCM(fcmToken);
      console.log('fcmTOKEN##', fcmToken);
      let params = {
        userId: this.state.user._id,
        deviceToken: fcmToken,
      };
      Service.refreshDeviceToken(params).then((response) => {
        console.log('ressss', response);
      });
    }
  }

  handleAppStateChange(nextAppState) {
    if (nextAppState === 'active') {
      this.initPage();
    }
  }

  onBackPress() {
    if (this.state.isActive) {
      Alert.alert('Exit App', 'Are you sure you want to exit the app?', [
        {
          text: 'No',
          onPress: () => null,
          style: 'cancel',
        },
        {text: 'YES', onPress: () => BackHandler.exitApp()},
      ]);
      return true;
    }
  }

  initPage() {
    console.log('CALLLEDDDTTTT');
    var comId = '';
    getUser().then((dbuser) => {
      if (dbuser != null) {
        var user = JSON.parse(dbuser);
        console.log('USERDATAAA', user);
        this.setState({
          user: user,
          title: user.communityId.name,
          communityid: user.communityId._id,
        });
        console.log('COMMMMID', user.communityId._id);
        comId = user.communityId._id;
        if (!user.communityId && !user.communityId.name) {
          this.props.navigation.push('SelectSociety');
        } else {
          this.getCommunityDeliverable(user.communityId._id); //to check the delivery available or not
        }
      } else {
        this.props.navigation.push('SelectSociety');
      }
    });
    this.getbannerList();

    this.getUserOrder();
    this.getAllMaster();
    this.getOrderStatusTopBar();
    this.getRewardsStatusTopBar();
  }

  onChangeCommunity() {
    this.initPage();
  }

  getAllMaster() {
    Service.getAllMasterCategory().then((response) => {
      if (response.success) {
        var masterCategories = response.data;
        this.setState({masterCategory: masterCategories});
      }
    });
  }

  getOrderStatusTopBar() {
    Service.getOrderStatusTopBar().then((response) => {
      console.log('getOrderStatusTopBar', response);
      if (response.success) {
        this.setState({topBarOrderStatus: response.data});
      }
    });
  }

  getRewardsStatusTopBar() {
    Service.getRewardsStatusTopBar().then((response) => {
      console.log('getRewardsStatusTopBar', response);
      if (response.success) {
        this.setState({topBarRewardsStatus: response.message});
      }
    });
  }

  async getCommunityDeliverable(comId) {
    var communityId = comId;

    Service.getCommunityDeliverable({communityId}).then(async (response) => {
      if (response.success) {
        if (!response.data.isDeliverable) {
          // console.log('pk#', response);
          this.setState({
            outOfDeliverable: true,
            outOfDeliverableModal: true,
            outOfDeliverableMsg: response.message,
          });
          setDeliverable(false);
          this.getHomeDetail();
        } else {
          // console.log('pk##', response.data);
          setDeliverable(true);
          this.setState({
            outOfDeliverable: false,
            outOfDeliverableModal: false,
            outOfDeliverableMsg: '',
          });
          this.getHomeDetail();
        }
      }
    });
  }

  getbannerList() {
    let params = {
      screenType: 'homepage',
    };
    Service.publishBannerList(params).then((response) => {
      if (response.success) {
        setBanner(response.data);

        this.setState({images: response.data});
      }
    });
  }

  getHomeDetail() {
    Service.homeDetail(this.state.communityid).then((response) => {
      if (response.success) {
        console.log('homesss', response.data);
        this.setState({homeDeatil: response.data, isLoading: false}, () => {
          this.preparePage();
        });
      }
    });
  }

  viewDetail(item) {
    if (item.navLink == 'Grocery') {
      // && item.filter == "Grocery & Household"
      this.grocery();
    } else if (item.navLink == 'Rewards') {
      this.props.navigation.push('Rewards');
    } else if (item.navLink == 'HomeService') {
      this.serviceList();
    } else if (item.navLink == 'WebScreen') {
      this.props.navigation.push('SectionScreen', {title: item.name, item});
    } else if (item.navLink == 'HouseAudit') {
      this.serviceList();
    } else if (item.navLink == 'MoveInOut') {
      this.serviceList();
    } else if (item.navLink == 'FRUITS & VEGETABLEs') {
      this.fruitsVegetables(item);
    } else if (item.title == 'Market Place') {
      this.goToMarketPlace(item);
    } else if (item.navLink == 'SALE') {
      this.getSaleData();
    } else {
      if (item.title === 'Cleaning and household') {
        item['title'] = 'Cleaning Household';
      }

      let finalItem = this.state.masterCategory.filter(
        (cat) => cat.name === item.title,
      )[0];

      this.otherMaster(finalItem);
    }
  }

  getSaleData() {
    this.props.navigation.push('ViewAll', {
      title: 'Sale',
      sales: true,
    });
  }

  viewVendorDetail(item) {
    this.props.navigation.push('ViewAll', {
      title: item.name,
      vendorId: item._id,
      market: true,
    });
  }

  viewMasterCategoryDetail(item) {
    //(masterCategoryList){
    if (item.categories.length == 1) {
      this.props.navigation.push('HomeFruitsVegetables', {
        fruitsVegetables: item,
        fromMasterCat: true,
      });
    } else {
      this.props.navigation.push('Grocery', {
        fromMasterCat: true,
        masterCategoryList: item,
      });
    }
  }

  fruitsVegetables(item) {
    this.props.navigation.push('HomeFruitsVegetables', {
      fruitsVegetables: item,
    });
  }

  otherMaster(item) {
    this.props.navigation.push('HomeFruitsVegetables', {
      fruitsVegetables: item,
      fromMasterCat: true,
    });
  }

  goToMarketPlace(item) {
    this.props.navigation.push('MarketPlace', {
      fruitsVegetables: item,
    });
  }

  grocery() {
    this.props.navigation.push('Grocery');
  }

  serviceList() {
    this.props.navigation.push('ServiceList');
  }

  preparePage() {
    var pageItems = [];
    var pageRenderIndex = 0;
    console.log('WWWWWWW', this.state.homeDeatil);
    this.state.homeDeatil.map((list, index) => {
      console.log('list.sectionTitle', list.sectionTitle);
      if (list.sectionLocation == sectionLocation.retailHomepage) {
        if (
          (list.tile != null && list.tilePerRow == 1) ||
          list.tilePerRow == 0
        ) {
          pageItems.push(this.renderOfferes(list, index));
          pageRenderIndex++;
        } else if (list.sort == 3) {
          pageItems.push(this.subRenderItemView(index));
          pageRenderIndex++;
        } else if (list.sectionTitle == sectionTitle.popularInYourSociety) {
          //frequently bought products
          pageItems.push(this.subFrequentBoughtProductsView(index));
          pageRenderIndex++;
        } else if (list.sectionTitle == sectionTitle.recommendations) {
          pageItems.push(this.recommandRenderItemView(index));
          pageRenderIndex++;
        } else if (list.sectionTitle == sectionTitle.popularInYourSociety) {
          pageItems.push(this.popularSocityRenderItemView(list, index));
          pageRenderIndex++;
        } else if (list.tile) {
          if (
            list.sectionTitle == sectionTitle.bookService ||
            list.style == 'style3'
          ) {
            pageItems.push(this.renderBookService(list, index));
            pageRenderIndex++;
          } else if (list.style == 'style2' && list.tag == 'master-category') {
            this.getAllMasterCategories(list, pageRenderIndex);
            pageItems.push(this.renderMasterCategory(list, index));
            pageRenderIndex++;
          } else if (list.style == 'style2') {
            pageItems.push(this.renderGridView(list, index));
            pageRenderIndex++;
          } else {
            pageItems.push(this.renderGridView(list, index));
            pageRenderIndex++;
          }
        }
      }
    });
    this.setState({pageItems});
  }

  onRewardPress() {
    this.props.navigation.navigate('Rewards');
  }

  getAllMasterCategories(list, index) {
    Service.getVendorList().then((response) => {
      if (response.success) {
        var masterCategories = response.data.vendorList;
        var pageItems = [...this.state.pageItems];
        pageItems[index] = this.renderMasterCategory(
          list,
          index,
          masterCategories,
        );
        this.setState({masterCategories, pageItems});
      }
    });
  }

  goCart() {
    this.props.navigation.push('Cart', {
      outOfDeliverable: this.state.outOfDeliverable,
    });
  }

  getUserOrder() {
    Service.getUserOrders().then((response) => {
      // console.log('respOrders#', response);
      this.setState({orders: response.data.splicedData});
    });
  }

  closeSnackbar() {
    this.setState({showSnackbar: false});
  }

  homeService(lst) {
    var item = lst;
    item._id = lst.sectionId;
    this.props.navigation.navigate('Services', {
      screen: 'Services',
      params: {service: item},
    });
    // NavigationActions.navigate({
    //     routeName: 'ServicesStackNavgation',
    //     action: NavigationActions.navigate({
    //       routeName: 'Services'
    //    })
    // });
  }

  onOfferClick(list) {
    if (list.sectionTag == 'Services') {
      this.props.navigation.navigate('Services');
    } else if (list.sectionTag == 'Events') {
      this.props.navigation.navigate('Events');
    }
  }

  getValueByKey(object, row) {
    return object[row];
  }

  handleOrderSnackNaviagation(item) {
    this.props.navigation.navigate('Profile', {
      screen: 'Profile',
      params: {orderSnack: item._id},
    });
  }
  renderOrderScank({item, index}) {
    // console.log('itemsnack', item);
    if (item.orderType !== undefined) {
      if (item.orderType === 'retail') {
        var perishability = item.nonPerishableId
          ? 'nonPerishableId'
          : 'perishableId';
        // var cartPerishability=item.nonPerishableId && item.perishableId?'Both' : (item.nonPerishableId?'nonPerishable':'perishable')
        if (!item.isCancelled && !item.isDelivered) {
          return (
            <TouchableOpacity
              style={styles.snackItemContainer}
              onPress={() => this.handleOrderSnackNaviagation(item)}>
              <View style={styles.snackHeader}>
                <AppIcon
                  iconType={IconType.materialCommunityIcons}
                  name="toolbox-outline"
                  color="#8e908f"
                  size={20}
                />
                <AppText style={styles.orderId} fontType={SF_PRO_DISPLAY_BOLD}>
                  Order ID #{item.id.toUpperCase()}
                </AppText>
                <AppText
                  style={styles.orderStatus}
                  fontType={SF_PRO_DISPLAY_BOLD}>
                  {/* {!item.isCancelled && !item.isDelivered
                    ? 'In-transit'
                    : !item.isCancelled && item.isDelivered
                    ? 'Delivered'
                    : 'Cancel'} */}
                  {item[perishability].orderStatus}
                </AppText>
              </View>
              <View style={styles.orderStatusContainer}>
                <View>
                  <AppText
                    style={styles.orderStatusLbl}
                    fontType={SF_PRO_DISPLAY}>
                    Ordered
                  </AppText>
                </View>
                <View style={styles.sliderContainer}>
                  <Slider
                    style={{width: '100%', height: 10}}
                    minimumValue={0}
                    value={1}
                    maximumValue={2}
                    disabled={true}
                    minimumTrackTintColor={SECONDRY_COLOR}
                    thumbTintColor={SECONDRY_COLOR}
                    maximumTrackTintColor="#d8d8d8"
                    thumbStyle={{height: 8, width: 8}}
                  />
                </View>
                <View>
                  <AppText
                    style={styles.orderStatusLbl}
                    fontType={SF_PRO_DISPLAY_SEMIBOLD}>
                    Expected
                  </AppText>
                </View>
                <TouchableOpacity
                  style={[styles.closeContainer, {bottom: '1.2%'}]}
                  onPress={this.closeSnackbar}
                  activeOpacity={TOUCHABLE_ACTIVE_OPACITY}>
                  <AppIcon
                    iconType={IconType.materialCommunityIcons}
                    name="close"
                    color="black"
                    size={18}
                  />
                </TouchableOpacity>
              </View>

              <View
                style={[
                  styles.orderStatusContainer,
                  {justifyContent: 'space-between', marginTop: 0},
                ]}>
                <View>
                  <AppText
                    style={styles.orderStatusDate}
                    fontType={SF_PRO_DISPLAY_BOLD}>
                    {moment(item.createdAt).format('DD MMM, hh:mm a')}
                  </AppText>
                </View>

                <View style={styles.rightContainer}>
                  <AppText
                    style={styles.orderStatusDate}
                    fontType={SF_PRO_DISPLAY_BOLD}>
                    {moment(item[perishability].shipmentDeliveryDate).format(
                      'DD MMM, hh:mm a',
                    ) === 'Invalid date'
                      ? item[perishability].shipmentDeliveryDate
                      : moment(item[perishability].shipmentDeliveryDate).format(
                          'DD MMM, hh:mm a',
                        )}
                  </AppText>
                </View>
              </View>
            </TouchableOpacity>
          );
        } else if (item.orderType === 'marketplace') {
          return (
            <View style={styles.snackItemContainer}>
              <View style={styles.snackHeader}>
                <AppIcon
                  iconType={IconType.materialCommunityIcons}
                  name="toolbox-outline"
                  color="#8e908f"
                  size={20}
                />
                <AppText style={styles.orderId} fontType={SF_PRO_DISPLAY_BOLD}>
                  Order ID #{item.id.toUpperCase()}
                </AppText>
                <AppText
                  style={styles.orderStatus}
                  fontType={SF_PRO_DISPLAY_BOLD}>
                  {/* {!item.isCancelled && !item.isDelivered
                ? 'In-transit'
                : !item.isCancelled && item.isDelivered
                ? 'Delivered'
                : 'Cancel'} */}
                  {this.getValueByKey(enums.statusEnum, `${item.statusCode}`)}
                </AppText>
              </View>
              <View style={styles.orderStatusContainer}>
                <View>
                  <AppText
                    style={styles.orderStatusLbl}
                    fontType={SF_PRO_DISPLAY}>
                    Ordered
                  </AppText>
                </View>
                <View style={styles.sliderContainer}>
                  <Slider
                    style={{width: '100%', height: 10}}
                    minimumValue={0}
                    value={item.statusCode}
                    maximumValue={2}
                    disabled={true}
                    minimumTrackTintColor={SECONDRY_COLOR}
                    thumbTintColor={SECONDRY_COLOR}
                    maximumTrackTintColor="#d8d8d8"
                    thumbStyle={{height: 8, width: 8}}
                  />
                </View>
                <View>
                  <AppText
                    style={styles.orderStatusLbl}
                    fontType={SF_PRO_DISPLAY_SEMIBOLD}>
                    Expected
                  </AppText>
                </View>
                <TouchableOpacity
                  style={[styles.closeContainer, {bottom: '1.2%'}]}
                  onPress={this.closeSnackbar}
                  activeOpacity={TOUCHABLE_ACTIVE_OPACITY}>
                  <AppIcon
                    iconType={IconType.materialCommunityIcons}
                    name="close"
                    color="black"
                    size={18}
                  />
                </TouchableOpacity>
              </View>

              <View
                style={[
                  styles.orderStatusContainer,
                  {justifyContent: 'space-between', marginTop: 0},
                ]}>
                <View>
                  <AppText
                    style={styles.orderStatusDate}
                    fontType={SF_PRO_DISPLAY_BOLD}>
                    {moment(item.createdAt).format('DD MMM, hh:mm a')}
                  </AppText>
                </View>

                <View style={styles.rightContainer}>
                  <AppText
                    style={styles.orderStatusDate}
                    fontType={SF_PRO_DISPLAY_BOLD}>
                    {moment(item.sellerExpectedDelivery).format(
                      'DD MMM, hh:mm a',
                    )}
                  </AppText>
                </View>
              </View>
            </View>
          );
        }
      } else if (item.orderType === 'event') {
      } else {
      }
    }
  }

  renderSlider() {
    return (
      <View style={styles.styleSlider}>
        <AppSlider
          images={this.state.images}
          navigation={this.props.navigation}
        />
      </View>
    );
  }

  renderOfferes(list, index) {
    console.log('OFFERRRRR', list);
    if (list.sectionTitle === 'Explore events in your community') {
      return (
        <TouchableOpacity
          key={`offer${index}`}
          style={[styles.offerContainer, {marginTop: HORIZONTALMARGIN}]}
          onPress={() => this.onOfferClick(list)}>
          {/* <Image style={styles.offerImage} source={require('../../images/offer.png')}/> */}
          <Image
            style={[styles.offerImage, {backgroundColor: list.bgColor}]}
            source={{uri: list.bgImg}}
            resizeMode="cover"
          />
          <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.offerTitle}>
            {list.sectionTitle}
          </AppText>
          <AppText fontType={SF_PRO_DISPLAY} style={styles.offerDec}>
            {list.sectionDescription}
          </AppText>
        </TouchableOpacity>
      );
    } else {
      return (
        <TouchableOpacity
          key={`offer${index}`}
          style={[styles.offerContainer, {marginTop: HORIZONTALMARGIN}]}
          onPress={() => this.onOfferClick(list)}>
          {/* <Image style={styles.offerImage} source={require('../../images/offer.png')}/> */}
          <Image
            style={[styles.offerImage, {backgroundColor: list.bgColor}]}
            source={{uri: list.bgImg}}
            resizeMode="cover"
          />
          <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.offerTitle}>
            {list.sectionTitle}
          </AppText>
          <AppText fontType={SF_PRO_DISPLAY} style={styles.offerDec}>
            {list.sectionDescription}
          </AppText>
        </TouchableOpacity>
      );
    }
  }

  renderMasterCategory(tilesValue = [], index, masterCategory = []) {
    return (
      <>
        {masterCategory.length > 0 ? (
          <CardView key={index} style={styles.essentialContainer}>
            <AppText
              fontType={SF_PRO_DISPLAY_BOLD}
              style={styles.essentialsText}>
              {tilesValue.sectionTitle}
            </AppText>
            <View style={styles.gridMainContainer}>
              <FlatList
                data={masterCategory}
                renderItem={this.renderMasterGridItem}
                numColumns={tilesValue.tilePerRow}
                keyExtractor={(item) => item._id}
              />
            </View>
          </CardView>
        ) : null}
      </>
    );
  }

  renderGridView(tilesValue = [], index) {
    // =>GET ESSENTIALS HOME DELIVERED
    return (
      <CardView key={index} style={styles.essentialContainer}>
        <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.essentialsText}>
          {tilesValue.sectionTitle}
        </AppText>
        <View style={styles.gridMainContainer}>
          <FlatList
            data={tilesValue.tile}
            renderItem={({item, index}) => this.renderGridItem(item, index)}
            numColumns={tilesValue.tilePerRow} //2
            keyExtractor={(item) => item._id}
          />
        </View>
      </CardView>
    );
  }

  renderBookService(list, index) {
    return (
      <CardView key={index} style={styles.bookServiceContainer}>
        <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.bookServiceText}>
          {list.sectionTitle}
        </AppText>
        <AppText style={styles.bookServiceContainerMsg}>
          {list.sectionDescription}
        </AppText>
        <View style={styles.divider} />
        <View style={styles.srvImageContainer}>
          {list.tile.map((lst, index) => (
            <TouchableOpacity
              key={index}
              style={styles.serviceContainer}
              activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
              onPress={() => {
                this.homeService(lst);
              }}>
              {/* <Image style={styles.serviceImage} source={require('../../images/service.png')} resizeMode="contain"/> */}
              <Image style={[styles.serviceImage]} source={{uri: lst.bgImg}} />
              <View style={styles.tileTextContainer}>
                <AppText
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={styles.titleTile}>
                  {lst.title}
                </AppText>
                <AppText fontType={SF_PRO_DISPLAY} style={styles.descTile}>
                  {lst.description}
                </AppText>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </CardView>
    );
  }

  renderGridItem(item, index) {
    return (
      <TouchableOpacity
        style={styles.GridViewBlockStyle}
        onPress={() => this.viewDetail(item)}>
        <Image
          style={[styles.gridImage, {backgroundColor: item.bgColor}]}
          source={{uri: item.bgImg}}
          resizeMode="cover"
        />
        <AppText style={styles.gridName} fontType={SF_PRO_DISPLAY_BOLD}>
          {item.title}
        </AppText>
      </TouchableOpacity>
    );
  }

  renderMasterGridItem({item, index}) {
    // console.log('it#', item);
    return (
      <TouchableOpacity
        style={styles.GridViewBlockStyle}
        onPress={() => this.viewVendorDetail(item)}>
        <Image
          style={[
            styles.gridImage,
            {backgroundColor: item.bgColor, height: 160},
          ]}
          source={{uri: item.image}}
          resizeMode="cover"
        />
        <AppText style={styles.gridName} fontType={SF_PRO_DISPLAY_BOLD}>
          {item.name}
        </AppText>
      </TouchableOpacity>
    );
  }

  recommandRenderItemView(index) {
    return (
      <>
        <View style={styles.popContainer} key={index}>
          <Recommendations navigation={this.props.navigation} />
        </View>
      </>
    );
  }

  subRenderItemView(index) {
    return (
      <>
        <View style={styles.popContainer} key={index}>
          <Subscriptions navigation={this.props.navigation} />
        </View>
      </>
    );
  }

  subFrequentBoughtProductsView(index) {
    return (
      <>
        <View style={styles.popContainer} key={index}>
          <FrequentlyBought navigation={this.props.navigation} />
        </View>
      </>
    );
  }

  popularSocityRenderItemView(list, index) {
    return (
      <View style={styles.popContainer} key={index}>
        <PopuplarInSocity data={list} navigation={this.props.navigation} />
      </View>
    );
  }

  renderItem({item}) {
    return (
      <View style={styles.slide}>
        <Image
          style={styles.sliderImage}
          source={item.image}
          resizeMode="contain"
        />
      </View>
    );
  }

  render() {
    const AlertMessages = () => {
      let statusCode = this.state.topBarOrderStatus.code;
      return (
        <View style={{justifyContent: 'center', alignContent: 'center'}}>
          <View style={styles.alertMessageWrapper}>
            <View style={styles.alertMessageIcon}>
              <TimeIcon width={20} height={20} />
            </View>
            <View
              style={{
                justifyContent: 'center',
                alignContent: 'center',
                width:
                  statusCode == 1 ||
                  statusCode == 2 ||
                  statusCode == 3 ||
                  statusCode == 4
                    ? '62%'
                    : '80%',
              }}>
              <AppText numberOfLines={3} style={{fontSize: 15}}>
                {this.state.topBarOrderStatus.status}
              </AppText>
            </View>

            {statusCode == 1 ||
            statusCode == 2 ||
            statusCode == 3 ||
            statusCode == 4 ? (
              <TouchableOpacity
                onPress={() =>
                  statusCode == 1
                    ? this.props.navigation.push('Subscription')
                    : statusCode == 2
                    ? this.props.navigation.push('OrderHistory')
                    : statusCode == 3
                    ? this.props.navigation.navigate('ManageSubscription', {
                        subId: this.state.topBarOrderStatus.expireId,
                      })
                    : statusCode == 4
                    ? this.props.navigation.navigate('Rewards')
                    : null
                }
                style={styles.alertMessageView}>
                <AppText
                  fontType={SF_PRO_DISPLAY_SEMIBOLD}
                  style={{
                    fontSize: 15,
                  }}>
                  View
                </AppText>
              </TouchableOpacity>
            ) : null}
          </View>
        </View>
      );
    };

    const RewardMessage = () => {
      return (
        <>
          {this.state.topBarRewardsStatus !== null &&
          this.state.topBarRewardsStatus !== '' ? (
            <View style={{justifyContent: 'center', alignContent: 'center'}}>
              <View style={styles.alertMessageWrapper}>
                <View style={styles.alertMessageIcon}>
                  <Image
                    source={require('./../../images/reward.png')}
                    style={{width: 22, height: 22}}
                  />
                </View>
                <View
                  style={{
                    justifyContent: 'center',
                    alignContent: 'center',
                    width: '62%',
                  }}>
                  <AppText numberOfLines={3} style={{fontSize: 15}}>
                    {this.state.topBarRewardsStatus}
                  </AppText>
                </View>
                <TouchableOpacity
                  onPress={() => this.props.navigation.navigate('Rewards')}
                  style={[styles.alertMessageView, {flexDirection: 'row'}]}>
                  <AppText
                    fontType={SF_PRO_DISPLAY_SEMIBOLD}
                    style={{
                      fontSize: 15,
                    }}>
                    View
                  </AppText>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => this.setState({topBarRewardsStatus: null})}
                  style={{
                    width: 20,
                    height: 20,
                    position: 'absolute',
                    top: -8,
                    right: -8,
                    backgroundColor: '#D3D3D3',
                    borderRadius: 10,
                    justifyContent: 'center',
                    alignSelf: 'center',
                  }}>
                  <AppText
                    fontType={SF_PRO_DISPLAY_SEMIBOLD}
                    style={{
                      fontSize: 18,
                      textAlign: 'center',
                      marginTop: -4,
                    }}>
                    x
                  </AppText>
                </TouchableOpacity>
              </View>
            </View>
          ) : null}
        </>
      );
    };

    let rightActions = [
      {
        type: RightActionType.qr,
      },
      {
        type: RightActionType.search,
      },
    ];
    return (
      <MasterView>
        <Header
          title={this.state.title}
          headerTitle={styles.headerTitle}
          isDropdown={true}
          leftIconColor={YELLOW_COLOR}
          leftAction={LeftActionType.location}
          navigation={this.props.navigation}
          rightActions={rightActions}
        />

        {this.state.isLoading ? (
          <View style={styles.progrssBar}>
            <Progressbar color={PRIMARY_COLOR} size="small" />
          </View>
        ) : (
          <ScrollView
            keyboardShouldPersistTaps={'handled'}
            showsVerticalScrollIndicator={false}>
            <View style={[styles.container]}>
              {this.state.topBarOrderStatus != null &&
              this.state.isSubscribeEnabled ? (
                <>
                  <AlertMessages />
                </>
              ) : null}

              <RewardMessage />
              <View style={styles.topContainer}>
                <AppText
                  fontType={SF_PRO_DISPLAY_BOLD}
                  style={styles.wlcText}>{`Hello${
                  this.state.user
                    ? `${this.state.user.name ? ', ' : ''}${
                        this.state.user.name || ''
                      }`
                    : ''
                }!`}</AppText>
                <AppText
                  adjustSpacing={true}
                  fontType={SF_PRO_DISPLAY}
                  style={styles.helpText}>
                  Anything I can help you with?
                </AppText>
              </View>
              {this.renderSlider()}
              {this.state.pageItems}

              <SuggestProduct navigation={this.props.navigation} />
            </View>
          </ScrollView>
        )}

        <CardSnakbar
          navigation={this.props.navigation}
          message="Proceed to pay"
          icon="cart-outline"
          onPress={this.goCart}
          isCart={true}
        />
        {/* <TextInput multiline style={styles.input} value={this.state.fcmToken} /> */}
        <AppProgressModal isShow={this.state.isProgress} />
        {this.state.showSnackbar ? (
          <View>
            <FlatList
              contentContainerStyle={styles.orderSnackContainer}
              data={this.state.orders}
              horizontal={true}
              showsHorizontalScrollIndicator={false}
              renderItem={this.renderOrderScank}
              keyExtractor={(item) => item._id}
            />
          </View>
        ) : null}

        <Modal
          animationType={'fade'}
          transparent={true}
          visible={this.state.outOfDeliverableModal}
          onRequestClose={() => {}}>
          <View style={styles.outStockOuterContainer}>
            <View style={styles.outStockModalInContainer}>
              <TouchableOpacity
                style={styles.close}
                onPress={() => {
                  this.setState({outOfDeliverableModal: false});
                }}>
                <AppIcon
                  iconType={IconType.materialCommunityIcons}
                  name="close"
                  size={20}
                  color={PRIMARY_COLOR}
                />
              </TouchableOpacity>
              <AppText fontType={SF_PRO_DISPLAY} style={styles.outStockMsg}>
                {this.state.outOfDeliverableMsg}
              </AppText>
            </View>
          </View>
        </Modal>
      </MasterView>
    );
  }
}

export default Home;
