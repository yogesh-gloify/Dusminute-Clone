import React, {Component, createRef} from 'react';
import {
  View,
  FlatList,
  Image,
  TouchableOpacity,
  Animated,
  ScrollView,
  Dimensions,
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
  RECOMMENDATIONS,
  VENDORPRODUCTS,
  POPULARINYOURSOCIETY,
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
import {getUser} from '../../utilities/AppStorage';
import defaultImage from '../../images/launchlogo.png';
const dafaultImageUri = Image.resolveAssetSource(defaultImage).uri;
const {width} = Dimensions.get('window');
var pageProps = {};
const SaleCategories = [
  {id: 1, name: 'Fruits'},
  {id: 2, name: 'Vegetables'},
  {id: 3, name: 'Herbs and flowers'},
  {id: 4, name: 'Herbs and flowers'},
];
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
    this.state = {
      prdList: [],
      prdData: [],
      categoryList: [],
      activeCateName: '',
      activeCatId: '',
      isLoading: true,
      activeindex: 0,
      shouldShow: false,
      filteredData: null,
      user: null,
    };
    this._scrollOffset = 0;
    this.flatListRef = createRef();
    this.goCart = this.goCart.bind(this);
    this.saleCategoryRenderItem = this.saleCategoryRenderItem.bind(this);
    this.getWidth = this.getWidth.bind(this);
    this.selectProduct = this.selectProduct.bind(this);
    this.goToSubProduct = this.goToSubProduct.bind(this);
    this.onPressSubscription = this.onPressSubscription.bind(this);
  }

  componentDidMount() {
    this.logEvent();
    getUser().then((dbuser) => {
      if (dbuser != null) {
        var user = JSON.parse(dbuser);
        this.setState({user});
        this.getProduct(user);
      }
    });
    this.props.navigation.addListener('focus', () => {
      this.setState({isActive: true});
    });
    this.props.navigation.addListener('blur', () => {
      this.setState({isActive: false});
    });
  }

  componentWillMount() {
    this._subscribe = this.props.navigation.addListener('focus', () => {
      this.setState({isLoading: true}, () => {
        getUser().then((dbuser) => {
          if (dbuser != null) {
            var user = JSON.parse(dbuser);
            this.setState({user});
            this.getProduct(user);
          }
        });
      });
    });
  }
  async logEvent() {
    logEvent(ANALYTICS.ViewAll, ANALYTICS.ViewAll);
  }

  goCart() {
    this.props.navigation.push('Cart');
  }
  goToSubProduct(item) {
    log('adasdasd');
    // this.props.navigation.push('CreateSubscription', {productDetails: item});
  }

  getProduct(user) {
    if (pageProps.title == POPULARINYOURSOCIETY) {
      this.loadPopularInSocity(user);
    } else if (pageProps.title == RECOMMENDATIONS) {
      this.loadRecommendation(user);
    } else if (pageProps.market) {
      this.loadVendorList(user, pageProps.vendorId);
    } else if (pageProps.sales) {
      this.loadSalesData(user);
    }
  }

  loadSalesData(user) {
    let param = {
      storeId: `${user.communityId._id}`,
      tag: ['sale'],
    };

    Service.getAllSalesByTags(param)
      .then((response) => {
        console.log('SALLLLLSEEE', response);

        var prdList = response.data;
        let prdData = response.data;
        var categoryList = response.data?.categories;
        this.setState({
          prdList,
          prdData,
          categoryList,
          isLoading: false,
        });
      })
      .catch((err) => {
        console.log('ERror', err);
      });
  }

  loadVendorList(user, id) {
    Service.allProductsOfVendor(id).then((response) => {
      if (response.success) {
        console.log('vendor#', response);
        var prdList = response.data;
        var categoryList = response.data?.categories;
        let prdData = response.data;
        this.setState({
          prdList,
          prdData,
          categoryList,
          isLoading: false,
        });
      } else {
        this.setState({isLoading: false, isCancel: false});
      }
    });
  }

  loadRecommendation(user) {
    let param = {
      storeId: `${user.communityId._id}`,
      tag: ['rec'],
    };
    Service.getAllSalesByTags(param).then((response) => {
      if (response.success) {
        var prdList = response.data;
        var categoryList = response.data?.categories;
        let prdData = response.data;
        this.setState({prdList, prdData, categoryList, isLoading: false});
      } else {
        this.setState({isLoading: false});
      }
    });
  }

  loadPopularInSocity(user) {
    let param = {
      storeId: `${user.communityId._id}`,
      tag: ['pop'],
    };
    Service.getAllSalesByTags(param).then((response) => {
      if (response.success) {
        var prdList = response.data;
        var categoryList = response.data?.categories;
        let prdData = response.data;
        this.setState({prdList, prdData, categoryList, isLoading: false});
      } else {
        this.setState({isLoading: false});
      }
    });
  }

  getPopularByCategory(user) {
    var category = pageProps.masterCategoryList.categories;
    var storeId = user.communityId._id;
    Service.getProdcuctByMasterCategory(category, storeId).then((response) => {
      if (response.success) {
        this.setState({prdList: response.data, isLoading: false});
      } else {
        this.setState({isLoading: false});
      }
    });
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

  getProductByCat() {
    var category = this.state.activeCateName;

    const data = {
      data: this.state.prdData.data.filter((prd) => prd.category === category),
    };
    var prdList = data;
    this.setState({prdList, isLoading: false});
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
        this.getProductByCat();
      },
    );
  }

  onPressSubscription(item) {
    console.log('onPressSubscription', item);
  }

  saleCategoryRenderItem(item, index) {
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
      },
    ];
    return (
      <MasterView>
        <Header
          title={pageProps.title}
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
          <>
            <ScrollView
              keyboardShouldPersistTaps={'handled'}
              showsVerticalScrollIndicator={false}>
              <View style={[styles.container]}>
                <View style={{paddingTop: '1%'}} />
                <View style={styles.saleCont}>
                  {/* <FlatList
              contentContainerStyle={{paddingStart: HORIZONTALMARGIN}}
              horizontal={true}
              data={SaleCategories}
              showsHorizontalScrollIndicator={false}
              renderItem={({item}) => this.saleCategoryRenderItem(item)}
              keyExtractor={(item) => item.id.toString()}
            /> */}
                  {console.log('categ', this.state.categoryList)}
                  <FlatList
                    contentContainerStyle={{paddingStart: HORIZONTALMARGIN}}
                    horizontal={true}
                    ref={(ref) => (this.flatListRef = ref)}
                    data={this.state.categoryList}
                    showsHorizontalScrollIndicator={false}
                    renderItem={({item, index}) =>
                      this.saleCategoryRenderItem(item, index)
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
                {!this.state.isLoading ? (
                  <>
                    <View style={styles.productContainer}>
                      {this.state.prdList.data.length > 0 ? (
                        <>
                          <ProductListView
                            data={this.state.prdList.data}
                            contentContainerStyle={{paddingBottom: 40}}
                            pageProps={pageProps.market}
                          />
                        </>
                      ) : (
                        <View>
                          <AppText
                            style={styles.noItem}
                            fontType={SF_PRO_DISPLAY}>
                            Sorry, no products found!
                          </AppText>
                        </View>
                      )}
                    </View>
                  </>
                ) : null}
              </View>
            </ScrollView>
          </>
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
