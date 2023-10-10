import React, {Component, createRef} from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  Animated,
  ScrollView,
  AppState,
  DeviceEventEmitter,
} from 'react-native';
import {
  MasterView,
  Header,
  AppText,
  LeftActionType,
  RightActionType,
  ProductListView,
  Progressbar,
  ANALYTICS,
  logEvent,
  AppSlider,
  CART_CHANGE,
  bannerType,
} from '../shared';
import styles from './style';
import {
  HORIZONTALMARGIN,
  SF_PRO_DISPLAY,
  TOUCHABLE_ACTIVE_OPACITY,
  SF_PRO_DISPLAY_MEDIUM,
  PRIMARY_COLOR,
} from '../shared/AppTheme';
import Service from '../../utilities/Service';
import analytics from '@react-native-firebase/analytics';
import CardSnakbar from '../shared/components/cardSnakbar';
import {setBanner} from '../../utilities/AppStorage';

var pageProps = {};
const scrollY = new Animated.Value(0);
var translateY = scrollY.interpolate({
  inputRange: [0, 145],
  outputRange: [0, -145],
});

export default class ProductList extends Component {
  constructor(props) {
    super(props);
    pageProps = this.props.route.params || {};

    var activeCateName = pageProps?.productDetail?.productId
      ? pageProps?.productDetail?.productId?.category
      : pageProps?.productDetail?.name;
    var activeCatId = pageProps.productDetail._id;
    var categoryList = pageProps.subCategoriesList || [];
    if (activeCateName) {
      var tempCat = pageProps.subCategoriesList;
      tempCat = categoryList.filter((cat) => cat.name != activeCateName);
      categoryList = [pageProps?.productDetail, ...tempCat];
    }

    this.state = {
      activeCateName: activeCateName || pageProps?.title,
      activeCatId: activeCatId,
      categoryList: categoryList,
      prdList: [],
      isLoading: true,
      shouldShow: false,
      sliderImages: [],
      activeindex: 0,
      goFromProduct: false,
    };
    this._scrollOffset = 0;
    this.goCart = this.goCart.bind(this);
    this.flatListRef = createRef();
    this.handleAppStateChange = this.handleAppStateChange.bind(this);
  }

  componentDidMount() {
    this.logEvent();
    this.initPage();
    console.log('cat#', this.state.categoryList);
    this.changeCartEvent = DeviceEventEmitter.addListener(
      CART_CHANGE,
      this.onCartChange.bind(this),
    );
    AppState.addEventListener('change', this.handleAppStateChange);
  }

  onCartChange() {
    this.initPage();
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
    console.log('initpagecalleddd');
    this.getProduct();
    this.getbannerList();
  }
  getbannerList() {
    let params = {
      screenType: 'essentials' + '-' + this.state.activeCatId,
    };
    Service.publishBannerList(params).then(async (response) => {
      if (response.success) {
        setBanner(response.data);

        this.setState({
          sliderImages: response.data,
        });
      }
    });
  }
  async logEvent() {
    logEvent(pageProps.title, ANALYTICS.Essentials);
  }

  goCart() {
    this.props.navigation.push('Cart');
  }

  goSearch() {
    this.props.navigation.push('SearchProductList', {
      prdList: this.state.prdList,
      user: pageProps.user,
      searchText: '',
      filter: this.state.activeCateName,
      productsByBrandName: pageProps?.productsByBrandName || undefined,
      productsByTagName: pageProps?.productsByTagName || undefined,
    });
  }

  getProduct() {
    if (pageProps?.productsByBrandName) {
      Service.listAllProductByBrand(
        pageProps?.productsByBrandName,
        pageProps.user.communityId._id,
      ).then((response) => {
        if (response.success) {
          var prdList = response.data?.data;
          this.setState({prdList, isLoading: false, goFromProduct: true});
        }
      });
    } else if (pageProps?.productsByTagName) {
      let param = {
        storeId: pageProps.user.communityId._id,
        tag: [pageProps?.productsByTagName],
      };

      Service.recommendProdcutList(param).then((response) => {
        if (response.success) {
          var prdList = response.data?.data;
          this.setState({prdList, isLoading: false, goFromProduct: true});
        }
      });
    } else {
      var category = this.state.activeCateName;
      var storeId = pageProps.user.communityId._id;
      var search = '';
      console.log('getting ptoducts catttt', category);
      Service.getProdcuctByCategory(category, storeId, search).then(
        (response) => {
          if (response.success) {
            console.log('repsonse#', response.data);
            var prdList = response.data;
            this.setState({prdList, isLoading: false, goFromProduct: true});
          }
        },
      );
    }
  }

  selectProduct(item, index) {
    this.setState({activeindex: index});

    this.flatListRef.scrollToIndex({animated: true, index: index});
    this.setState(
      {
        activeCateName: item.name,
        isLoading: true,
      },
      () => {
        this.getProduct();
      },
    );
  }

  onScrollList(event) {
    const currentOffset = event.nativeEvent.contentOffset.y;
    let shouldShow;
    if (currentOffset < 100) {
      // scroll down or on top of ScrollView
      shouldShow = false;
    } else {
      // scroll up
      shouldShow = true;
    }

    if (
      shouldShow !== this.state.shouldShow &&
      (!shouldShow || currentOffset > 100)
    ) {
      this._scrollOffset = currentOffset;
      this.setState({shouldShow});
    }

    this._scrollOffset = currentOffset;
  }

  productRenderItem(item, index) {
    return (
      <TouchableOpacity
        activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
        onPress={() => {
          this.selectProduct(item, index);
        }}>
        <View
          style={[
            styles.catItemView,
            item.name == this.state.activeCateName ? styles.activeCat : null,
          ]}>
          <AppText
            style={[
              styles.cartName,
              item.name == this.state.activeCateName
                ? {color: '#0C7D63'}
                : null,
            ]}
            fontType={SF_PRO_DISPLAY_MEDIUM}>
            {item.name}
          </AppText>
        </View>
      </TouchableOpacity>
    );
  }

  render() {
    let rightActions = [
      {
        type: RightActionType.search,
        onPress: this.goSearch.bind(this),
      },
    ];

    return (
      <MasterView>
        <Header
          title={this.state.activeCateName || ''}
          headerTitle={styles.headerTitle}
          leftAction={LeftActionType.back}
          navigation={this.props.navigation}
          rightActions={rightActions}
        />

        {this.state.isLoading ? (
          <View style={styles.progrssBar}>
            <Progressbar color={PRIMARY_COLOR} size="small" />
          </View>
        ) : (
          <View style={[styles.container]}>
            {/* <AppSlider
              images={this.state.sliderImages}
              navigation={this.props.navigation}
            /> */}

            {this.state.categoryList.length > 0 && !pageProps.hideTopTab ? (
              <View style={styles.horizontalContainer}>
                <FlatList
                  contentContainerStyle={{paddingStart: HORIZONTALMARGIN}}
                  horizontal={true}
                  ref={(ref) => (this.flatListRef = ref)}
                  data={this.state.categoryList}
                  showsHorizontalScrollIndicator={false}
                  renderItem={({item, index}) =>
                    this.productRenderItem(item, index)
                  }
                  keyExtractor={(item) => item._id.toString()}
                  initialScrollIndex={this.state.activeindex}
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
            ) : null}

            {!this.state.isLoading ? (
              <View style={styles.productContainer}>
                {this.state.prdList.length > 0 ? (
                  <>
                    <ProductListView
                      data={this.state.prdList}
                      contentContainerStyle={{paddingBottom: 40}}
                      onScroll={(e) => {
                        this.onScrollList(e);
                      }}
                      pageProps={undefined}
                      navigation={this.props.navigation}
                    />
                  </>
                ) : (
                  <View>
                    <AppText style={styles.noItem} fontType={SF_PRO_DISPLAY}>
                      Sorry, no products found!
                    </AppText>
                  </View>
                )}
              </View>
            ) : null}
          </View>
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
