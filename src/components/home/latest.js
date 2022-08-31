import React, {Component} from 'react';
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
  ANALYTICS,
  logEvent,
  AppProgressModal,
} from '../shared';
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

import {
  getUser,
  setBanner,
  setCart,
  setDeliverable,
} from '../../utilities/AppStorage';
import CardSnakbar from '../shared/components/cardSnakbar';
import Slider from 'react-native-slider';
import moment from 'moment';
import AsyncStorage from '@react-native-async-storage/async-storage';

const gridData = [{key: 'One'}, {key: 'Two'}, {key: 'Three'}, {key: 'Four'}];

const popular = [{key: 1}, {key: 2}];

class Home extends Component {
  constructor(props) {
    super(props);
    this.state = {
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
      outOfDeliverable: true,
      outOfDeliverableModal: false,
      outOfDeliverableMsg: '',
    };
    this.renderItem = this.renderItem.bind(this);
    this.renderGridItem = this.renderGridItem.bind(this);
    this.renderMasterGridItem = this.renderMasterGridItem.bind(this);
    this.renderOrderScank = this.renderOrderScank.bind(this);
    this.goCart = this.goCart.bind(this);
    this.onBackPress = this.onBackPress.bind(this);
    this.closeSnackbar = this.closeSnackbar.bind(this);
    this.handleAppStateChange = this.handleAppStateChange.bind(this);
  }

  componentWillUnmount() {
    if (this.changeCommunity) this.changeCommunity.remove();
    if (Platform.OS == 'android')
      BackHandler.removeEventListener('hardwareBackPress', this.onBackPress);
    AppState.removeEventListener('change', this.handleAppStateChange);
  }

  async componentDidMount() {
    logEvent(ANALYTICS.Home, ANALYTICS.Home);
    this.initPage();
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
    var comId = '';
    getUser().then((dbuser) => {
      if (dbuser != null) {
        var user = JSON.parse(dbuser);
        this.setState({
          user: user,
          title: user.communityId.name,
          communityid: user.communityId._id,
        });
        // this.checkUpdate();
        console.log('user community id', user.communityId._id);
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
    this.getHomeDetail();
    this.getUserOrder();
  }

  onChangeCommunity() {
    this.initPage();
  }

  async getCommunityDeliverable(comId) {
    var communityId = comId;

    Service.getCommunityDeliverable({communityId}).then(async (response) => {
      console.log('response community ==>', response);
      if (response.success) {
        console.log(
          'check the is diliverable or not',
          response.data.isDeliverable,
        );
        if (!response.data.isDeliverable) {
          this.setState({
            outOfDeliverable: true,
            outOfDeliverableModal: true,
            outOfDeliverableMsg: response.data.app_close_msg,
          });
          setDeliverable(false);
        } else {
          setDeliverable(true);
          this.setState({
            outOfDeliverable: false,
            outOfDeliverableModal: false,
            outOfDeliverableMsg: '',
          });
        }
      }
    });
  }

  getbannerList() {
    Service.publishBannerList().then((response) => {
      console.log('response banner==>', response);
      if (response.success) {
        setBanner(response.data);
        var images = [];
        response.data.map((x) => {
          if (x.screenType) {
            var index = x.screenType.find(
              (screenType) => screenType == bannerType.homepage,
            );
            if (index) images.push(x);
          }
        });
        this.setState({images: images});
      }
    });
  }

  getHomeDetail() {
    Service.homeDetail().then((response) => {
      console.log('rensponse home', response);
      if (response.success) {
        this.setState({homeDeatil: response.data, isLoading: false}, () => {
          this.preparePage();
        });
      }
    });
  }

  checkUpdate() {
    Service.checkAppUpdate({userData: user}).then((response) => {
      if (response.success) {
        // update app
      }
    });
  }

  viewDetail(item) {
    if (item.navLink == 'Grocery') {
      // && item.filter == "Grocery & Household"
      this.grocery();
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
      console.log('THIS ITEM', item);
    } else if (item.navLink == 'SALE') {
      // this.goToMarketPlace(item);

      // console.log('THIS ITEM', item);
      this.getSaleData();
    } else {
      this.props.navigation.push('ProductList', {
        productDetail: item,
        title: item.title,
        user: this.state.user,
        subCategoriesList: [],
      });
    }
  }

  getSaleData() {
    this.props.navigation.push('ViewAll', {
      title: 'Sale',
      sales: true,
    });
  }

  getMastertCat(item) {
    this.setState({isProgress: true}, () => {
      var masterCategoryId = item._id;
      Service.getMasterCategory({masterCategoryId}).then((response) => {
        if (response.success) {
          var masterCategoryList = response.data;
          this.setState({isProgress: false}, () => {
            this.viewMasterCategoryDetail(masterCategoryList);
          });
        } else {
          this.setState({isLoading: false, isProgress: false});
        }
      });
    });
  }

  viewVendorDetail(item){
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
    // if(masterCategoryList.length == 1){
    //     this.props.navigation.push("HomeFruitsVegetables", { masterCategoryList } );
    // }else{
    //     this.props.navigation.push("Grocery", { masterCategoryList });
    // }
  }

  fruitsVegetables(item) {
    this.props.navigation.push('HomeFruitsVegetables', {
      fruitsVegetables: item,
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
    this.state.homeDeatil.map((list, index) => {
      console.log('home Details list', list.tile);
      if (list.sectionLocation == sectionLocation.retailHomepage) {
        if (
          (list.tile.length == 0 && list.tilePerRow == 1) ||
          list.tilePerRow == 0
        ) {
          pageItems.push(this.renderOfferes(list, index));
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
        // sectionTitle

        // if(list.types == "tiles"){
        //
        // }
        // else if(list.types == "featured"){
        //     pageItems.push(this.popularSocityRenderItemView(list, index))
        // }else if(list.types == "services"){
        //     pageItems.push(<ServicePopularInSocity key={index} data={list}/>)
        // }
      }
    });
    this.setState({pageItems});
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
    this.props.navigation.push('Cart');
  }

  getUserOrder() {
    Service.getUserOrders().then((response) => {
      // console.log('check the response order1', response.data)
      console.log('check the response order1 0', response.data[0]);
      this.setState({orders: response.data});
    });
  }

  closeSnackbar() {
    this.setState({showSnackbar: false});
  }

  homeService(lst) {
    console.log(lst);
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
  renderOrderScank({item, index}) {
    // console.log('!item.isCancelled)',!item.isCancelled )
    // console.log('item.isDelivered)',!item.isDelivered)
    // console.log('!item.isCancelled && !item.isDelivered)',!item.isCancelled && !item.isDelivered)
    console.log(item.orderType);
    if (item.orderType !== undefined) {
      if (item.orderType === 'retail') {
        if (!item.isCancelled && !item.isDelivered) {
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
                  {item.nonPerishableId.orderStatus}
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
                    {moment(item.nonPerishableId.shipmentDeliveryDate).format(
                      'DD MMM, hh:mm a',
                    ) === 'Invalid date'
                      ? item.nonPerishableId.shipmentDeliveryDate
                      : moment(
                          item.nonPerishableId.shipmentDeliveryDate,
                        ).format('DD MMM, hh:mm a')}
                  </AppText>
                </View>
              </View>
            </View>
          );
        }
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
    if (list.sectionTitle === 'Explore events in your community') {
      return <></>;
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
      <CardView key={index} style={styles.essentialContainer}>
        <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.essentialsText}>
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
    console.log('gridItekms', item);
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
    console.log('recomment', index);
    return (
      <View style={styles.popContainer} key={index}>
        <Recommendations navigation={this.props.navigation} />
      </View>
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
    // {
    //     type: RightActionType.qr,
    // },
    let rightActions = [
      {
        type: RightActionType.qr,
      },
      {
        type: RightActionType.search,
      },
    ];
    // console.log('check the modal', this.state.outOfDeliverable)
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
            {/* <View style={styles.overlay}/> */}
            <View style={[styles.container]}>
              <View style={styles.topContainer}>
                {/* <AppAlert style={styles.alert} msg={this.state.msg} /> */}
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
              {/* slider */}
              {/* <View style={styles.styleSlider}>
                            <AppIntroSlider
                                activeDotStyle={styles.activeDotStyle} 
                                dotStyle={styles.dotstyle}
                                renderItem={this.renderItem} 
                                data={slides}
                                showPrevButton={false}
                                showNextButton={false}
                                showDoneButton={false}/>
                        </View> */}
              {this.renderSlider()}
              {this.state.pageItems}

              {/* offers */}
              {/* {this.renderOfferes()} */}
              {/* get essentials home delivered */}
              {/* {this.renderGridView()} */}
              {/* book service container */}
              {/* {this.renderBookService()} */}
              {/* offers */}
              {/* {this.renderOfferes} */}
              {/* recommandationView */}
              {/* {this.recommandRenderItemView()} */}
              {/* popular in socity */}
              {/* {this.popularSocityRenderItemView()} */}
            </View>
          </ScrollView>
        )}
        {/* <View style={styles.snakbarContainer}>
                    <TouchableOpacity activeOpacity={TOUCHABLE_ACTIVE_OPACITY} style={styles.snakbarView}>
                        <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.scankText}>2 items | ₹ 200</AppText>
                        <AppText fontType={SF_PRO_DISPLAY} style={styles.payText}>Select payment</AppText>
                        <AppIcon iconType={IconType.materialIcons} name="credit-card" size={24} color="white" />
                    </TouchableOpacity>
                </View> */}

        <CardSnakbar
          navigation={this.props.navigation}
          message="Proceed to pay"
          icon="cart-outline"
          onPress={this.goCart}
          isCart={true}
        />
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
          onRequestClose={() => {
            console.log('Modal has been closed.');
          }}>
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
              <AppText
                fontType={SF_PRO_DISPLAY_SEMIBOLD}
                style={styles.outStockTitlt}>
                Not Deliverable
              </AppText>
              <AppText fontType={SF_PRO_DISPLAY} style={styles.outStockMsg}>
                {this.state.outOfDeliverableMsg}
              </AppText>
            </View>
          </View>
        </Modal>
        {/* <Modal animationType={"fade"} transparent={true} visible={this.state.outOfDeliverable} onRequestClose={() => { console.log("Modal has been closed.") }}>
                    <View style={styles.outStockOuterContainer}>
                      
                    </View>
                </Modal> */}
      </MasterView>
    );
  }
}

export default Home;
