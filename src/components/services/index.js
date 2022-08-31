import React, {Component, createRef} from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  Image,
  ScrollView,
  DeviceEventEmitter,
  AppState,
  Text,
} from 'react-native';
import {
  MasterView,
  Header,
  LeftActionType,
  RightActionType,
  AppSlider,
  CardView,
  AppText,
  AppIcon,
  IconType,
  ServicePopularInSocity,
  sectionLocation,
  logEvent,
  ANALYTICS,
  Progressbar,
  COMMUNITY_CHANGE,
  bannerType,
  serviceType,
} from '../shared';
import styles from './style';
import {
  YELLOW_COLOR,
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY_MEDIUM,
  SF_PRO_DISPLAY_SEMIBOLD,
  HORIZONTALMARGIN,
  PRIMARY_COLOR,
  DIVIDER_COLOR,
  SF_PRO_DISPLAY,
} from '../shared/AppTheme';
import Service from '../../utilities/Service';
import {setBanner, getUser} from '../../utilities/AppStorage';
import CardSnakbar from '../shared/components/cardSnakbar';

const gridData = [{key: 'One'}, {key: 'Two'}, {key: 'Three'}, {key: 'Four'}];

var scrollContainer = [];
var pageProps = {};
export default class Services extends Component {
  constructor(props) {
    super(props);
    pageProps = props.route.params || {};
    this.state = {
      images: [],
      pageItems: [],
      isLoading: true,
      title: '',
      user: {},
      isDropdown: false,
      masterCategories: [],
      popularData: [],

      bookHouseService: [],
    };
    this.goCart = this.goCart.bind(this);
    this.renderPersonalItem = this.renderPersonalItem.bind(this);
    this.renderGridItem = this.renderGridItem.bind(this);
    this.handleAppStateChange = this.handleAppStateChange.bind(this);
    this.scrollViewRef = createRef();
  }

  getHomeDetail() {
    console.log('COMMIDDD', this.state.user.communityId._id);
    Service.homeDetail(this.state.user.communityId._id).then((response) => {
      if (response.success) {
        this.setState({homeDeatil: response.data}, () => {
          this.preparePage();
        });
      }
    });
  }

  getUser() {
    getUser().then((dbuser) => {
      if (dbuser != null) {
        var user = JSON.parse(dbuser);

        this.setState({
          user: user,
          title: user.communityId.name,
          isDropdown: user.communityId.nonRetail,
        });

        this.getHomeDetail();
        // this.checkUpdate();
      }
    });
  }

  // getAllMasterCategories(list, index) {
  //   Service.serviceCategoryListParent().then((response) => {
  //     if (response.success) {
  //       var masterCategories = response.data;
  //       var pageItems = [...this.state.pageItems];
  //       pageItems[index] = this.gridContainer(list, index, masterCategories);
  //       this.setState({ masterCategories, pageItems });
  //     }
  //   });
  // }

  getPopularData(route) {
    let param = {
      page: 'home',
    };
    Service.getPopularListServices(param)
      .then((response) => {
        this.setState({popularData: response.data});
      })
      .catch((err) => {
        console.log('popular Data', err);
      });
  }

  preparePage() {
    var pageItems = [];
    var pageItemsGrid = [];

    // Service.serviceCategoryListParent.then((response)=>{
    //     if(response.success){
    //         pageItemsGrid = response.data
    //     }
    // })

    this.state.homeDeatil.map(async (list, index) => {
      console.log('HSSSFFF', list);

      if (list.sectionTitle === 'Book a house service') {
        this.setState({bookHouseService: list});
      } else if (list.sectionLocation == sectionLocation.serviceHomepage) {
        if (
          (list.tile.length == 0 && list.tag == null && list.tilePerRow == 1) ||
          list.tilePerRow == 0
        ) {
          pageItems.push(this.renderOfferes(list, index));
        } else if (list.tag == 'popular') {
          await this.getPopularData('home');
          pageItems.push(
            <ServicePopularInSocity
              key={index}
              navigation={this.props.navigation}
              user={this.state.user}
              data={this.state.popularData}
            />,
          );
        } else if (list.style == 'style5') {
          //personal Service

          pageItems.push(this.renderPersonalService(list, index));
        } else {
          if (list.sectionTitle == 'Home Service')
            // this.getAllMasterCategories(list, index);
            Service.serviceCategoryListParent().then((response) => {
              if (response.success) {
                console.log('HHHHHHH', response.data);
                var masterCategories = response.data;
                var pageItems = [...this.state.pageItems];
                pageItems[0] = this.gridContainer(
                  list,
                  index,
                  masterCategories,
                );
                this.setState({masterCategories, pageItems});
              }
            });

          pageItems.push(this.gridContainer(list, index));
        }
      }
    });
    this.setState({pageItems, isLoading: false});
    if (pageProps.service) this.scrollToSection(pageProps.service.title);
  }

  scrollToSection(tag) {
    if (tag.toLowerCase() == serviceType.homeServices) {
      tag = 'home service';
    }
    setTimeout(() => {
      scrollContainer.map((x) => {
        if (x[tag.toUpperCase()]) {
          console.log('REFFFF', this.scrollViewRef);
          if (this.scrollViewRef != null && this.scrollViewRef !== undefined) {
            if (typeof this.scrollViewRef.current !== 'undefined') {
              this.scrollViewRef.current.scrollTo({
                y: x[tag.toUpperCase()].y,
                animated: true,
              });
            }
          }
        }
      });
    }, 400);
  }

  serviceclick(item, name) {
    if (item.navLink == 'Move-in/Move-out') {
      this.props.navigation.push('MoveInOut', {service: [], name: name});
    } else {
      // item._id = item._id;

      // item._id = "601ef05b113455605f144c16";
      this.props.navigation.push('ServiceList', {service: item, name: name});
    }
  }

  goMedicineDelivery() {
    this.props.navigation.push('MedicineDeLivery');
  }

  componentDidMount() {
    logEvent(ANALYTICS.Services, ANALYTICS.Services);
    this.initPage();
    this.changeCommunity = DeviceEventEmitter.addListener(
      COMMUNITY_CHANGE,
      this.onChangeCommunity.bind(this),
    );
    this.focustPageListner = this.props.navigation.addListener('focus', () => {
      this.initPage();
    });
    AppState.addEventListener('change', this.handleAppStateChange);
  }

  componentWillUnmount() {
    if (this.changeCommunity) this.changeCommunity.remove();
    AppState.removeEventListener('change', this.handleAppStateChange);
  }

  componentWillReceiveProps(nextProps) {
    if (pageProps != nextProps.route.params) {
      this.scrollToSection(nextProps.route.params.service.title);
    }
  }

  handleAppStateChange(nextAppState) {
    if (nextAppState === 'active') {
      this.initPage();
    }
  }

  initPage() {
    this.getUser();
    //  this.getHomeDetail();
    this.getbannerList();
    this.getPopularData();
  }

  onChangeCommunity() {
    this.initPage();
  }

  getbannerList() {
    let params = {
      screenType: 'services',
    };
    Service.publishBannerList(params).then((response) => {
      if (response.success) {
        setBanner(response.data);
        this.setState({images: response.data});
      }
    });
  }

  goCart() {
    this.props.navigation.push('Cart');
  }

  onOfferClick(list) {
    if (list.sectionTag == 'Events') {
      this.props.navigation.navigate('Events');
    }
  }

  personalServiceClickitem(item) {
    this.props.navigation.push('ServiceSection', {service: item});
  }

  renderGridItem({item, index}) {
    return (
      <View key={index} style={styles.GridViewBlockStyle}>
        <TouchableOpacity
          style={{flex: 1}}
          onPress={() => {
            this.serviceclick(item, item.name.toLowerCase());
          }}>
          <Image
            style={[styles.gridImage]}
            source={{uri: item.image}}
            resizeMode="cover"
          />
          <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.gridText}>
            {item.name}
          </AppText>
          {/* <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.gridText}>{item._id}</AppText> */}
        </TouchableOpacity>
      </View>
    );
  }

  gridContainer(list, index, masterCategory) {
    return (
      <View
        key={index}
        onLayout={(event) => {
          scrollContainer.push({
            [list.sectionTitle.toUpperCase()]: {...event.nativeEvent.layout},
          });
        }}>
        <CardView style={styles.homeContainer}>
          <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.homeText}>
            {list.sectionTitle.toUpperCase()}
          </AppText>
          <View style={styles.gridMainContainer}>
            <FlatList
              data={masterCategory}
              renderItem={this.renderGridItem}
              numColumns={list.tilePerRow}
              keyExtractor={(item) => item._id}
            />
          </View>
        </CardView>
      </View>
    );
  }

  renderPersonalItem({item, index}) {
    return (
      <View key={index} style={styles.GridViewBlockStyle}>
        <TouchableOpacity
          style={styles.iconContaner}
          onPress={() => this.personalServiceClickitem(item)}>
          {/* <AppIcon iconType={IconType.materialCommunityIcons} name="hospital-box-outline" color="#FA9334" size={32} /> */}
          <Image
            style={[styles.personalImage, {backgroundColor: item.bgColor}]}
            source={{uri: item.bgImg}}
            resizeMode="cover"
          />
          <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.personText}>
            {item.title}
          </AppText>
        </TouchableOpacity>
      </View>
    );
  }

  renderPersonalService(list, index) {
    // style5
    return (
      <View
        key={index}
        onLayout={(event) => {
          scrollContainer.push({
            [list.sectionTitle.toUpperCase()]: {...event.nativeEvent.layout},
          });
        }}>
        <CardView style={styles.personalServiceCon}>
          <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.personalTxt}>
            {list.sectionTitle.toUpperCase()}
          </AppText>
          <View style={styles.personalContainer}>
            {list.tile.length <= 1 ? (
              <FlatList
                data={list.tile}
                renderItem={this.renderPersonalItem}
                numColumns={1}
                keyExtractor={(item) =>
                  (Math.random() + 1).toString(36).substring(7)
                }
              />
            ) : (
              <FlatList
                data={list.tile}
                renderItem={this.renderPersonalItem}
                numColumns={2}
                keyExtractor={(item) =>
                  (Math.random() + 1).toString(36).substring(7)
                }
              />
            )}
          </View>
        </CardView>
      </View>
    );
  }

  renderOfferes(list, index) {
    if (list.sectionTitle === 'Explore events in your community') {
      return (
        <TouchableOpacity
          key={`offer${index}`}
          style={[styles.offerContainer]}
          onPress={() => this.onOfferClick(list)}>
          {/* <Image style={styles.offerImage} source={require('../../images/offer.png')}/> */}
          <Image
            style={[styles.offerImage, {backgroundColor: list.bgColor}]}
            source={{uri: list.bgImg}}
            resizeMode="cover"
          />
          <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.offerTitle}>
            {list.sectionTitle.toUpperCase()}
          </AppText>
          <AppText fontType={SF_PRO_DISPLAY} style={styles.offerDec}>
            {list.sectionDescription}
          </AppText>
        </TouchableOpacity>
      );
    } else if (list.sectionTitle === 'Book a house service') {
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

  render() {
    let rightActions = [
      {
        type: RightActionType.search,
      },
    ];
    return (
      // "Salapuria Greenage"
      <MasterView>
        <Header
          title={this.state.title}
          headerTitle={styles.headerTitle}
          isDropdown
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
            style={[
              styles.container,
              {paddingTop: this.state.images.length > 0 ? 12 : 0},
            ]}
            ref={this.scrollViewRef}
            contentContainerStyle={styles.scrollContain}>
            <View style={{paddingTop: '2%'}} />

            <AppSlider
              images={this.state.images}
              navigation={this.props.navigation}
            />

            {Object.keys(this.state.bookHouseService).length > 0 && (
              <TouchableOpacity
                style={[
                  styles.offerContainer,
                  {marginBottom: HORIZONTALMARGIN},
                ]}
                onPress={() => this.onOfferClick(this.state.bookHouseService)}>
                {/* <Image style={styles.offerImage} source={require('../../images/offer.png')}/> */}
                <Image
                  style={[
                    styles.offerImage,
                    {backgroundColor: this.state.bookHouseService.bgColor},
                  ]}
                  source={{uri: this.state.bookHouseService.bgImg}}
                  resizeMode="cover"
                />
                <AppText
                  fontType={SF_PRO_DISPLAY_BOLD}
                  style={styles.offerTitle}>
                  {this.state.bookHouseService.sectionTitle}
                </AppText>
                <AppText fontType={SF_PRO_DISPLAY} style={styles.offerDec}>
                  {this.state.bookHouseService.sectionDescription}
                </AppText>
              </TouchableOpacity>
            )}

            {this.state.pageItems}
          </ScrollView>
        )}
        <CardSnakbar
          navigation={this.props.navigation}
          message="Proceed to pay"
          icon="cart-outline"
          onPress={this.goCart}
          isCart={true}
        />
      </MasterView>
    );
  }
}
