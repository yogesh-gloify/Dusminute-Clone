import React, {Component, createRef} from 'react';
import {
  Animated,
  AppState,
  DeviceEventEmitter,
  FlatList,
  Image,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  AppSlider,
  AppText,
  Header,
  MasterView,
  Progressbar,
} from '../../shared';
import {
  GRADIENT_PRIMARY,
  GRADIENT_TRANS,
  PRIMARY_COLOR,
  SF_PRO_DISPLAY,
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY_MEDIUM,
  TOUCHABLE_ACTIVE_OPACITY,
  YELLOW_COLOR,
} from '../../shared/AppTheme';
import {
  ANALYTICS,
  COMMUNITY_CHANGE,
  LeftActionType,
  RightActionType,
  logEvent,
} from '../../shared/SharedType';
import styles from './style';
// import LinearGradient from 'react-native-linear-gradient';
import LinearGradient from 'react-native-linear-gradient';
import defaultImage from '../../../images/launchlogo.png';
import {getUser} from '../../../utilities/AppStorage';
import Service from '../../../utilities/Service';
import CardSnakbar from '../../shared/components/cardSnakbar';

import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
const dafaultImageUri = Image.resolveAssetSource(defaultImage).uri;
const scrollY = new Animated.Value(0);
export default class Essentials extends Component {
  constructor(props) {
    super(props);
    this.state = {
      sliderImages: [],
      sliderImagesBottom1: [],
      sliderImagesBottom2: [],
      grocery: [],
      search: '',
      user: {},
      isLoading: true,
      activeindex: 0,
      specialCats: [],
      regularCats: [],
    };
    this.fruitsOrVegRenderItem = this.fruitsOrVegRenderItem.bind(this);
    this.expandList = this.expandList.bind(this);
    this.fruitsVegetablesClick = this.fruitsVegetablesClick.bind(this);
    this.goCart = this.goCart.bind(this);
    this.flatListRef = createRef();
    this.handleAppStateChange = this.handleAppStateChange.bind(this);
  }

  componentDidMount() {
    logEvent(ANALYTICS.Essentials, ANALYTICS.Essentials);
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
    // if(this.focustPageListner) this.focustPageListner.remove();
    AppState.removeEventListener('change', this.handleAppStateChange);
  }

  handleAppStateChange(nextAppState) {
    if (nextAppState === 'active') {
      this.initPage();
    }
  }

  initPage() {
    getUser().then((dbuser) => {
      if (dbuser != null) {
        var user = JSON.parse(dbuser);
        this.setState({user: user, title: user.communityId.name});
      }
    });
    //TOP banner
    let params = {
      screenType: 'essentials',
    };

    Service.publishBannerList(params).then((response) => {
      if (response.success) {
        this.setState({sliderImages: response.data});
      }
    });

    //bottom 1
    let paramsBottom1 = {
      screenType: 'groceryBottom1',
    };

    Service.publishBannerList(paramsBottom1).then((response) => {
      if (response.success) {
        this.setState({sliderImagesBottom1: response.data});
      }
    });

    //bottom 2
    let paramsBottom2 = {
      screenType: 'groceryBottom2',
    };

    Service.publishBannerList(paramsBottom2).then((response) => {
      if (response.success) {
        this.setState({sliderImagesBottom2: response.data});
      }
    });

    this.getCategory();
  }

  onChangeCommunity() {
    this.initPage();
  }

  extractAndRemove(array, count) {
    if (count >= array.length) {
      return array;
    }

    const extracted = array.slice(0, count);
    array.splice(0, count);
    return extracted;
  }

  getCategory() {
    var search = this.state.search;
    Service.getCatgories({search}).then((response) => {
      if (response.success) {
        const normalCategories = [...response.data];
        normalCategories.splice(0, 2);

        const specialCategories = this.extractAndRemove(response.data, 2);

        console.log('====================================');
        console.log('specialCategoriesww', specialCategories);
        console.log('====================================');

        this.setState({
          grocery: response.data,
          isLoading: false,
          regularCats: normalCategories,
          specialCats: specialCategories,
        });
      }
    });
  }

  fruitsVegetablesClick(item) {
    this.props.navigation.push('FruitsVegetables');
  }

  expandList(item, index) {
    this.setState({activeindex: index});
    this.flatListRef.current?.scrollToIndex({animated: true, index: index});
    var grocery = this.state.grocery;
    var isTrue = item.isExpand;
    grocery.map((x) => (x.isExpand = false));
    item.isExpand = isTrue ? false : true;
    grocery[index] = item;
    this.setState({grocery});
  }

  productList(item, title, subCategories) {
    this.props.navigation.push('ProductList', {
      productDetail: item,
      title: title,
      user: this.state.user,
      subCategoriesList: subCategories,
    });
  }

  goCart() {
    this.props.navigation.push('Cart');
  }

  getWidth(catLength) {
    switch (catLength) {
      case 1:
        return styles.width100;
      case 2:
        return styles.width50;
      default:
        return styles.width30;
    }
  }

  fruitsOrVegRenderItem(item) {
    return (
      <View colors={['#FFFFFF', '#FFFFFF', '#E2F3EF']} style={styles.cardView}>
        <TouchableOpacity
          activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
          onPress={() => this.fruitsVegetablesClick()}>
          <Image
            style={styles.prdImage}
            source={require('../../../images/fruits.png')}
            resizeMode="contain"
          />
          <AppText fontType={SF_PRO_DISPLAY} style={styles.prdName}>
            {item.name}
          </AppText>
        </TouchableOpacity>
      </View>
    );
  }

  groceryRenderItem(catItem, index, isSpecial = false) {
    return (
      <TouchableOpacity
        onPress={() =>
          this.props.navigation.push('ProductList', {
            productDetail: catItem.subCategories[0],
            title: catItem.category.name,
            user: this.state.user,
            subCategoriesList: catItem.subCategories,
          })
        }
        activeOpacity={0.6}
        style={styles.groceryCollapseTitle}>
        <LinearGradient
          style={{
            width: isSpecial ? wp('42%') : wp('21%'),
            height: isSpecial ? wp('40%') : wp('35%'),
            borderRadius: 10,
            alignItems: 'center',
            marginVertical: 5,
          }}
          colors={[GRADIENT_PRIMARY, GRADIENT_TRANS]}>
          <Image
            source={{uri: catItem?.category?.image}}
            style={{
              width: isSpecial ? 80 : 70,
              height: isSpecial ? 80 : 70,
              marginVertical: 10,
            }}
          />
          <AppText style={styles.groceryName} fontType={SF_PRO_DISPLAY_BOLD}>
            {catItem.category.name}
          </AppText>
        </LinearGradient>

        {/* <TouchableOpacity
          activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
          onPress={() => {
            console.log('INDEXSC', index);
            this.expandList(catItem, index);
          }}>
          <View style={styles.groceryItem}>
            <AppText style={styles.groceryName} fontType={SF_PRO_DISPLAY_BOLD}>
              {catItem.category.name}
            </AppText>
            <AppIcon
              style={styles.drowdowArrow}
              iconType={IconType.materialIcons}
              name={
                catItem.isExpand ? 'keyboard-arrow-up' : 'keyboard-arrow-down'
              }
              size={20}
            />
          </View>
        </TouchableOpacity> */}
      </TouchableOpacity>
    );
  }

  grocerySubItemRenderItem(item, title, subCategories) {
    let widthStyle = this.getWidth(subCategories.length);
    return (
      <View style={widthStyle}>
        <TouchableOpacity
          style={{marginRight: 11}}
          onPress={() => this.productList(item, title, subCategories)}>
          <View
            colors={['#FFFFFF', '#FFFFFF', '#E2F3EF']}
            style={[styles.cardView, styles.perCarItemCon]}>
            <Image
              style={[styles.prdImage]}
              source={{
                uri:
                  item.image == 'default.jpg' || item.image == ''
                    ? dafaultImageUri
                    : item.image,
              }}
              resizeMode="contain"
            />
            <AppText
              fontType={SF_PRO_DISPLAY_MEDIUM}
              style={styles.prdName}
              numberOfLines={2}>
              {item.name}
            </AppText>
          </View>
        </TouchableOpacity>
      </View>
    );
  }

  cleanHouseRenderItem(item) {
    return (
      <View
        colors={['#FFFFFF', '#FFFFFF', '#E2F3EF']}
        style={[styles.cardView, styles.cleanHouseItemCon]}>
        <Image
          style={[styles.prdImage]}
          source={require('../../../images/fruits.png')}
          resizeMode="contain"
        />
        <AppText fontType={SF_PRO_DISPLAY} style={styles.prdName}>
          {item.name}
        </AppText>
      </View>
    );
  }

  personalCarRenderItem(item) {
    return (
      <View style={styles.width30}>
        <TouchableOpacity style={{marginRight: 11}}>
          <View
            colors={['#FFFFFF', '#FFFFFF', '#E2F3EF']}
            style={[styles.perCardView, styles.perCarItemCon]}>
            <Image
              style={[styles.prdImage]}
              source={require('../../../images/fruits.png')}
              resizeMode="contain"
            />
            <AppText fontType={SF_PRO_DISPLAY} style={styles.prdName}>
              {item.name}
            </AppText>
          </View>
        </TouchableOpacity>
      </View>
    );
  }

  render() {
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
            <View style={styles.container}>
              <View
                style={[
                  styles.sliderContainer,
                  {marginTop: this.state.sliderImages.length > 0 ? 22 : 0},
                ]}>
                <AppSlider
                  images={this.state.sliderImages}
                  navigation={this.props.navigation}
                />
              </View>

              <View>
                <AppText
                  fontType={SF_PRO_DISPLAY_BOLD}
                  style={[styles.title, styles.grocery]}>
                  Shop by category
                </AppText>

                {!this.state.isLoading && (
                  <View style={styles.groceryListContainer}>
                    <FlatList
                      ref={(ref) => (this.flatListRef = ref)}
                      data={this.state.specialCats}
                      renderItem={({item, index}) =>
                        this.groceryRenderItem(item, index, true)
                      }
                      numColumns={2}
                      initialScrollIndex={this.state.activeindex}
                      keyExtractor={(item) => item.category._id.toString()}
                    />

                    <FlatList
                      ref={(ref) => (this.flatListRef = ref)}
                      data={this.state.regularCats}
                      renderItem={({item, index}) =>
                        this.groceryRenderItem(item, index)
                      }
                      numColumns={4}
                      initialScrollIndex={this.state.activeindex}
                      keyExtractor={(item) => item.category._id.toString()}
                      onScrollToIndexFailed={(info) => {
                        const wait = new Promise((resolve) =>
                          setTimeout(resolve, 500),
                        );
                        wait.then(() => {
                          this.flatListRef.current?.scrollToIndex({
                            index: info.index,
                            animated: true,
                          });
                        });
                      }}
                    />
                  </View>
                )}
              </View>

              {(this.state.sliderImagesBottom1.length > 0 ||
                this.state.sliderImagesBottom2.length > 0) && (
                <AppText
                  fontType={SF_PRO_DISPLAY_BOLD}
                  style={[styles.title, styles.grocery]}>
                  Explore by brands
                </AppText>
              )}

              <View
                style={[
                  styles.sliderContainer,
                  {
                    marginTop:
                      this.state.sliderImagesBottom1.length > 0 ? 22 : 0,
                  },
                ]}>
                <AppSlider
                  images={this.state.sliderImagesBottom1}
                  navigation={this.props.navigation}
                />
              </View>

              <View
                style={[
                  styles.sliderContainer,
                  {
                    marginTop:
                      this.state.sliderImagesBottom2.length > 0 ? 22 : 0,
                  },
                ]}>
                <AppSlider
                  images={this.state.sliderImagesBottom2}
                  navigation={this.props.navigation}
                />
              </View>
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
      </MasterView>
    );
  }
}
