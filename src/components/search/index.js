import React, {Component} from 'react';
import {FlatList, Image, TouchableOpacity, View} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import Highlighter from 'react-native-highlight-words';
import {
  getCart,
  getRecentSearch,
  getUser,
  setRecentSearch,
} from '../../utilities/AppStorage';
import Service from '../../utilities/Service';
import {
  AppIcon,
  AppText,
  AppTextInput,
  CardView,
  GroceryRecommended,
  IconType,
  MasterView,
  ProductListView,
  Progressbar,
  SCREEN_WIDTH,
  priceFormat,
} from '../shared';
import {
  HORIZONTALMARGIN,
  NUNITO_SANS_BOLD,
  PRIMARY_COLOR,
  PRODUC_COLOR,
  SF_PRO_DISPLAY,
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY_MEDIUM,
  YELLOW_COLOR,
} from '../shared/AppTheme';
import styles from './style';

import Recent from '../../images/icons/recent.svg';
import CardSnakbar from '../shared/components/cardSnakbar';
import {FrequentlyBoughtStd} from '../shared/components/frequentlyBought/frequentlyBoughtStd';

const search = [
  {id: 1, name: 'Cheese in Dairy'},
  {id: 2, name: 'Cheese in Sanack & Namkeen'},
  {id: 3, name: 'Cheese apple'},
  {id: 4, name: 'Cheese balls'},
  {id: 5, name: 'Cheese bites'},
  {id: 6, name: 'Cheddar Cheese'},
  {id: 7, name: 'blue Cheese'},
];
const maxLength = 8;
var pageProps = {};
export default class Search extends Component {
  constructor(props) {
    super(props);
    pageProps = props.route.params;
    this.state = {
      search: '',
      user: {},
      searchProduct: [],
      isLoading: false,
      searchProductList: [],
      recentSearch: [], // { text: 'cheese' }, { text: 'cheese' }, { text: 'cheese' }, { text: 'cheese' }
      popluarEssentials: [],
      // { id: 1, name: 'Eggs & Dairy' }, { id: 2, name: 'Bread & Bakery' }, { id: 3, name: 'Beverages' }, { id: 4, name: 'Fresh Fruits' }, { id: 5, name: 'Fresh Fruits' }, { id: 6, name: 'Fresh Fruits' }, { id: 7, name: 'Fresh Fruits' }, { id: 8, name: 'Fresh Fruits' }
      popluarService: [],
      searchService: [],
      autoSearch: [],
      connection: true,

      cartItem: {},

      recommandItem: [],
    };
    this.popEsseRenderItem = this.popEsseRenderItem.bind(this);
    this.popService = this.popService.bind(this);
    this.changeText = this.changeText.bind(this);
    this.debounceSearch = this.debounceSearch.bind(this);
    this.searchHandling = this.searchHandling.bind(this);
    this.debounceRes = this.debounceSearch(this.searchHandling, 500);
    this.onRecentPress = this.onRecentPress.bind(this);
  }

  componentDidMount() {
    getUser().then((dbUser) => {
      if (dbUser != null) {
        var user = JSON.parse(dbUser);
        this.setState({user});
        let param = {
          storeId: user.communityId._id,
          tag: ['pop'],
        };
        this.getPopularPorductList(param);
        this.getPopularService();
      }
    });
    this.getRecentSearch();

    this.getCartItems();
  }

  getCartItems() {
    getCart().then((dbCartItem) => {
      if (dbCartItem != null) {
        var cartItem = JSON.parse(dbCartItem);
        console.log('CARTTT@@@', cartItem);
        if (cartItem.items && Object.keys(cartItem.items).length > 0) {
          console.log('Cart#$', cartItem);

          // product
          var cartItemLIst = Object.entries(cartItem.items);
          var grocerList = this.state.grocerList;
          var serviceList = [];
          var productIds = [];
          var subProducts = [];
          var dc_productIds = [];
          var countTotal = 0;
          var amountTotal = 0;
          var discountTotal = 0;
          var grandTotal = 0;
          var groceryDCproduct = this.state.groceryDCproduct;
          var groceryStoreProductList = this.state.groceryStoreProductList;
          var outOfStockProduct = this.state.outOfStockProduct;
          var isMarketPlace;

          console.log('SSCARTTYPE', cartItemLIst[0][1]);
          if (cartItemLIst[0][1].product) {
            isMarketPlace =
              cartItemLIst[0][1].product.isMarketPlace === undefined
                ? false
                : true;
            // products
            cartItemLIst.map((prd) => {
              var isArray = Array.isArray(prd[1].product.unitSellQuantity);
              var selectedQty = prd[1].product.selectedQtyIndex || 0;
              console.log('hell#', selectedQty);
              countTotal += prd[1].count;
              // amountTotal =  (prd[1].product.priceDiscounted || prd[1].product.price) * prd[1].count ;
              amountTotal += !prd[1].product.isFraction
                ? (prd[1].product.priceDiscounted || prd[1].product.price) *
                  prd[1].count
                : isArray
                ? priceFormat(
                    prd[1].product.unitSellQuantity[selectedQty] *
                      prd[1].product.priceDiscounted,
                  ) * prd[1].count
                : priceFormat(
                    prd[1].product.unitSellQuantity *
                      prd[1].product.priceDiscounted,
                  ) * prd[1].count;
              // discountTotal += prd[1].product.priceDiscount * prd[1].count;
              grandTotal += prd[1].product.price * prd[1].count;
              var index = this.state.grocerList.findIndex(
                (x) => x.product._id == prd[0],
              );
              var isOutOfStock = this.state.outOfStock.find((x) => x == prd[0]);
              if (isOutOfStock) {
                if (
                  outOfStockProduct.product &&
                  outOfStockProduct.product[prd[0]]
                ) {
                  outOfStockProduct.product[list.product._id] = list;
                }
                // if (prd[1].product.procurement || prd[1].product.trueProduct) {
                //   dc_productIds.push(prd[0]);
                // } else {
                //   productIds.push(prd[0]);
                // }
              }
              if (prd[1].product.procurement || prd[1].product.trueProduct) {
                dc_productIds.push(prd[0]);
                if (index > -1 && this.state.outOfStockProduct.length == 0) {
                  groceryDCproduct[index] = prd[1];
                } else if (index == -1) groceryDCproduct.push(prd[1]);
              } else {
                productIds.push(prd[0]);
                if (index > -1 && this.state.outOfStock.length == 0) {
                  groceryStoreProductList[index] = prd[1];
                } else if (index == -1 && this.state.outOfStock.length == 0)
                  groceryStoreProductList.push(prd[1]);
              }
              // if(!this.state.outOfStock.includes(prd[0].toString())){
              if (index > -1) grocerList[index] = prd[1];
              else grocerList.push(prd[1]);

              // }
            });
            console.log('cart3', outOfStockProduct);
            groceryDCproduct = groceryDCproduct.flat();
            groceryStoreProductList = groceryStoreProductList.flat();

            let isLoyApplied = true;
            // console.log('adasdasd', this.state.loyaltyCash);
            // if (this.state.loyaltyCash > 0) {
            //   isLoyApplied = true;
            // }

            console.log('amountTotalcalllll', amountTotal);
            this.setState(
              {
                isLoyaltyAppplied:
                  isLoyApplied & this.state.isLoyaltyAppplied ? true : false,
                subProducts: [],
                isSubProduct: false,
                grocerList,
                groceryDCproduct,
                groceryStoreProductList,
                outOfStockProduct,
                productIds,
                dc_productIds,
                isMarketPlace,
                cartItem,
                countTotal,
                amountTotal,
                grandTotal,
                isService: false,
                isLoading: false,
                isPay: true,
              },

              () => {
                this.checkAvailability(grocerList);
              },
            );
          } else if (cartItemLIst[0][1].service) {
            console.log('cartItemLIstSERVRRRRT', cartItem);
            // services
            cartItemLIst.map((srv) => {
              var priceDetail = this.getCurrrentStorePrice(
                srv[1].service.price,
              );
              var type =
                Object.keys(priceDetail)[srv[1].service.selectedSizeIndex || 0];
              var isBhkService =
                srv[1].service.type.toLowerCase() == 'bhk' ||
                srv[1].service.type.toLowerCase() == 'exact';
              countTotal += srv[1].count;
              amountTotal +=
                (isBhkService
                  ? priceDetail[type].discountedPrice
                  : priceDetail[0].discountedPrice) * srv[1].count;

              grandTotal +=
                (isBhkService
                  ? priceDetail[type].maxPrice
                  : priceDetail[0].maxPrice) * srv[1].count;
              discountTotal += priceDetail[type].discountedPrice
                ? priceDetail[type].discountedPrice * srv[1].count
                : 0;
              serviceList.push(srv[1]);
            });

            let isLoyApplied = true;
            // if (amountTotal > 100) {
            //   isLoyApplied = true;
            // }

            this.setState({
              isLoyaltyAppplied:
                isLoyApplied & this.state.isLoyaltyAppplied ? true : false,
              serviceList,
              // discountTotal,
              subProducts: [],
              isSubProduct: false,
              cartItem,
              countTotal,
              amountTotal,
              grandTotal,
              isService: true,
              isLoading: false,
              isPay: false,
            });

            this.serviceOrdeCalculation(false, this.state.firstRender);

            if (cartItem?.isCouponApplied) {
              console.log('CALLLEDDPPPPP');
              this.onApplyCoupon(
                cartItem.couponDetails.couponName,
                cartItem.couponDetails,
              );
            }
          } else if (cartItemLIst[0][1].subProduct) {
            cartItemLIst.map((prd) => {
              console.log('PRDDDDDD', prd);
              var isArray = Array.isArray(prd[1].subProduct.unitSellQuantity);
              var selectedQty = prd[1].subProduct.selectedQtyIndex || 0;
              console.log('hell#', selectedQty);
              countTotal += prd[1].count;
              // amountTotal =  (prd[1].subProduct.priceDiscounted || prd[1].subProduct.price) * prd[1].count ;
              amountTotal += !prd[1].subProduct.isFraction
                ? (prd[1].subProduct.priceDiscounted ||
                    prd[1].subProduct.price) *
                  prd[1].count *
                  prd[1].subProduct.selectedDeliveries
                : isArray
                ? priceFormat(
                    prd[1].subProduct.unitSellQuantity[selectedQty] *
                      prd[1].subProduct.priceDiscounted,
                  ) *
                  prd[1].count *
                  prd[1].subProduct.selectedDeliveries
                : priceFormat(
                    prd[1].subProduct.unitSellQuantity *
                      prd[1].subProduct.priceDiscounted,
                  ) *
                  prd[1].count *
                  prd[1].subProduct.selectedDeliveries;
              discountTotal +=
                prd[1].subProduct.priceDiscount *
                prd[1].count *
                prd[1].subProduct.selectedDeliveries;
              grandTotal +=
                prd[1].subProduct.price *
                prd[1].count *
                prd[1].subProduct.selectedDeliveries;

              subProducts.push(prd[1]);

              // }
            });

            this.setState(
              {
                subProducts,
                isSubProduct: true,
                isService: false,
                cartItem,
                countTotal,
                amountTotal,
                grandTotal,
                isLoading: false,
                isPay: false,
              },
              () => this.subProductOrderCalculation(),
            );

            console.log('subProducts => ', subProducts);

            // this.serviceOrdeCalculation(false, this.state.firstRender);
          }
        }
      } else {
        this.setState({
          serviceList: [],
          cartItem: {},
          grocerList: [],
          groceryDCproduct: [],
          groceryStoreProductList: [],
          subProducts: [],
          isSubProduct: false,
          isService: false,
          isLoading: false,
          isPay: false,
        });
      }
    });
  }

  getUniqueListBy(arr) {
    return [...new Map(arr.map((item) => [item._id, item])).values()];
  }

  getRecentSearch() {
    getRecentSearch().then((dbRecent) => {
      if (dbRecent != null) {
        var recent = JSON.parse(dbRecent);
        const uniqueNames = this.getUniqueListBy(recent.serach);
        this.setState({recentSearch: uniqueNames});
      }
    });
  }

  setRecentSearch(searchText) {
    getRecentSearch().then((dbRecent) => {
      if (dbRecent != null) {
        var recent = JSON.parse(dbRecent);

        var search = recent.serach;
        search.push(searchText);
        search = this.getUniqueListBy(search);

        if (search.length > maxLength) {
          search = search.slice(Math.max(search.length - maxLength, 0));
        }
        setRecentSearch({serach: search});

        this.setState({recentSearch: search});
      } else {
        var recent = [];
        recent.push(searchText);
        setRecentSearch({serach: recent});
        this.setState({recentSearch: search});
      }
    });
  }
  debounceSearch = (callback, delay) => {
    let timeOutId;
    return (...args) => {
      clearTimeout(timeOutId);
      timeOutId = setTimeout(() => callback(...args), delay);
    };
  };

  changeText(text) {
    this.setState({search: text});
    this.debounceRes(text);
  }

  searchHandling(text) {
    var search = text;

    var storeId = this.state.user.communityId._id;
    this.setState({isLoading: true}, () => {
      Service.fetchSearchNew(search, storeId).then((response) => {
        if (response.success) {
          console.log('search', response);
          this.setState({
            searchProduct: response.data.products,
            searchService: response.data.services,
            searchProductList: response.data.products,
            isLoading: false,
          });
        } else {
          this.setState({
            searchProduct: response.data.products,
            searchService: response.data.services,
            message: response.message,
            isLoading: false,
          });
        }
      });
    });
  }

  onResultPress(item, place = 'default') {
    if (place === 'service') {
      this.props.navigation.push('ServiceSearch', {
        serviceId: item._id,
      });
    } else {
      if (item.name) this.setRecentSearch(item);

      this.props.navigation.push('SearchProductList', {
        prdList: item.name ? this.state.searchProductList : [],
        user: this.state.user,
        searchText: this.state.search,
        category: item,
      });
    }
  }
  onRecentPress(item) {
    this.props.navigation.push('SearchProductList', {
      prdList: this.state.recentSearch,
      user: this.state.user,
      searchText: item.name,
      category: item,
    });
  }

  getPopularService() {
    console.log('service list feature');
    Service.getPopularService().then((response) => {
      if (response.success) {
        console.log('popular services search', response);
        this.setState({popluarService: response.data});
      } else {
        console.log('popular service not available');
      }
    });
  }

  getPopularPorductList(param) {
    Service.popularProdcutList(param).then((response) => {
      console.log('USER1', response);
      if (response.success) {
        this.setState({popluarEssentials: response.data.data});
      } else {
      }
    });
  }

  onEssPress(item) {
    // this.props.navigation.push("ProductList",{ productDetail: item, title: item.parentCategory, user: this.state.user, subCategoriesList: [], hideTopTab: true})
    this.props.navigation.push('SearchProductList', {
      prdList: this.state.popluarEssentials,
      user: this.state.user,
      searchText: '',
      category: item,
    });
  }

  onPopServicePress(serviceId) {
    this.props.navigation.push('ServiceSearch', {
      serviceId: serviceId,
    });
  }

  searchRender(item) {
    console.log('SEARCHPPP', item);
    return (
      // <TouchableOpacity
      //   key={item.id}
      //   style={styles.searchItem}
      //   onPress={() => {
      //     this.onResultPress(item);
      //   }}>
      //   {item.description ? (
      //     <View
      //       style={{
      //         flex: 1,
      //         flexDirection: 'row',
      //         alignItems: 'stretch',
      //         alignItems: 'center',
      //       }}>
      //       <View style={{width: '20%'}}>
      //         <Image
      //           source={{
      //             uri: item.image,
      //           }}
      //           alt={'image'}
      //           style={{
      //             marginVertical: 2,
      //             width: 65,
      //             height: 65,
      //             borderRadius: 70,
      //             resizeMode: 'center',
      //             marginLeft: 8,
      //           }}
      //         />
      //       </View>
      //       <View style={{width: '80%'}}>
      //         <Highlighter
      //           style={styles.searchtitle}
      //           highlightStyle={{color: YELLOW_COLOR}}
      //           searchWords={[this.state.search]}
      //           textToHighlight={item.description}
      //           numberOfLines={2}
      //         />
      //       </View>
      //     </View>
      //   ) : (
      //     <View style={styles.searchCategory}>
      //       <AppText style={styles.serchValue}>{this.state.search} in </AppText>
      //       <AppText style={styles.serchCategory}>{item} </AppText>
      //     </View>
      //   )}
      // </TouchableOpacity>

      <ProductListView
        data={[item]}
        contentContainerStyle={{paddingBottom: 40}}
        pageProps={undefined}
      />
    );
  }
  searchRenderService(item) {
    return (
      <TouchableOpacity
        key={item.id}
        style={styles.searchItem}
        onPress={() => {
          this.onResultPress(item, 'service');
        }}>
        {item.serviceName ? (
          <Highlighter
            style={styles.searchtitle}
            highlightStyle={{color: YELLOW_COLOR}}
            searchWords={[this.state.search]}
            textToHighlight={item.serviceName}
            numberOfLines={1}
          />
        ) : (
          <View style={styles.searchCategory}>
            <AppText style={styles.serchValue}>{this.state.search} in </AppText>
            <AppText style={styles.serchCategory}>{item}</AppText>
          </View>
        )}
      </TouchableOpacity>
    );
  }

  popEsseRenderItem({item}) {
    return (
      <TouchableOpacity
        style={styles.listContainer}
        onPress={() => {
          this.onEssPress(item);
        }}>
        <Image style={styles.productImg} source={{uri: item.image}} />
        <AppText style={styles.itemName} numberOfLines={2}>
          {item.name}
        </AppText>
      </TouchableOpacity>
    );
  }
  getCurrrentStorePrice(prices) {
    return prices;
  }

  popService({item}) {
    console.log('POP1', item);

    var isArray = Array.isArray(item?.unitSellQuantity);
    let isFreeDelivery = item?.tag2 != null ? true : false;
    return (
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => this.onPopServicePress(item._id)}
        style={{flex: 1, marginHorizontal: 8}}>
        <CardView style={styles.popServiceListConWrap}>
          <View style={styles.addBorder}>
            <Image
              style={styles.productImgPop}
              resizeMode="center"
              source={{
                uri: item.image,
              }}
            />
          </View>

          <View
            style={{
              marginHorizontal: HORIZONTALMARGIN,
              marginTop: true ? 13 : 4,
            }}>
            <AppText
              numberOfLines={1}
              adjustSpacing={true}
              fontType={SF_PRO_DISPLAY_MEDIUM}
              style={[styles.productNamePop]}>
              {item?.brand}
            </AppText>
            <AppText
              adjustSpacing={true}
              fontType={SF_PRO_DISPLAY_MEDIUM}
              style={[styles.productDecPop, {textTransform: 'capitalize'}]}
              numberOfLines={2}>
              {item?.description}
            </AppText>

            <View style={styles.priceContainer}>
              <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.price}>
                ₹{' '}
                {!item?.isFraction
                  ? priceFormat(item?.priceDiscounted)
                  : isArray
                  ? priceFormat(
                      item?.unitSellQuantity[selectedQty] *
                        item?.priceDiscounted,
                    )
                  : priceFormat(item?.unitSellQuantity * item?.priceDiscounted)}
              </AppText>
              {item.priceDiscount > 0 ? (
                <AppText
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={styles.offerPrice}>
                  ₹
                  {!item.isFraction
                    ? item.price
                    : isArray
                    ? priceFormat(
                        item.unitSellQuantity[selectedQty] * item.price,
                      )
                    : priceFormat(item.unitSellQuantity * item.price)}
                </AppText>
              ) : null}
            </View>
          </View>
        </CardView>
      </TouchableOpacity>
    );
  }

  renderRecentSearchs(recentSearch = []) {
    return (
      <>
        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            marginHorizontal: 5,
          }}>
          {recentSearch.length > 0 ? (
            recentSearch.map((item, index) => (
              <TouchableOpacity
                key={item._id}
                style={styles.searchItem}
                onPress={() => {
                  this.onRecentPress(item);
                }}>
                <View key={index} style={styles.recentList}>
                  <AppText style={styles.rcsText}>{item.name}</AppText>
                  <Recent color={'#8B8B8B'} height={13} width={13} />
                </View>
              </TouchableOpacity>
            ))
          ) : (
            <AppText style={styles.rcsText}>No recent searches found</AppText>
          )}
        </View>
      </>
    );
  }
  render() {
    return (
      <MasterView style={{width: SCREEN_WIDTH, backgroundColor: PRODUC_COLOR}}>
        <View style={styles.searchContainer}>
          <AppTextInput
            autoFocus
            style={styles.searchInput}
            leftIconUri={
              <AppIcon
                iconType={IconType.materialIcons}
                color={'#989898'}
                size={30}
                name={'search'}
              />
            }
            placeholder={
              pageProps.searchCategory
                ? `Searching in "${pageProps.searchCategory}`
                : 'Search  for any product or service'
            }
            placeholderTextColor="#989898"
            onChangeText={this.changeText}
          />

          <TouchableOpacity
            style={{marginRight: HORIZONTALMARGIN}}
            onPress={() => this.props.navigation.goBack()}>
            <AppIcon
              iconType={IconType.materialCommunityIcons}
              name="close"
              size={22}
            />
          </TouchableOpacity>
        </View>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{flexGrow: 1}}>
          <View style={styles.container}>
            {this.state.search === '' && (
              <View>
                <>
                  <AppText
                    style={[styles.title, styles.recentTitle]}
                    fontType={SF_PRO_DISPLAY_BOLD}>
                    Recent Searches
                  </AppText>
                  <ScrollView
                    style={styles.recentSearchContainer}
                    showsVerticalScrollIndicator={false}>
                    {typeof this.state.recentSearch === 'object' && (
                      <>{this.renderRecentSearchs(this.state.recentSearch)}</>
                    )}
                  </ScrollView>
                </>

                <FrequentlyBoughtStd
                  title={'Frequently Bought'}
                  navigation={this.props.navigation}
                />

                <AppText
                  style={{
                    marginTop: 0,
                    fontSize: 19,
                    marginHorizontal: HORIZONTALMARGIN,
                  }}
                  fontType={SF_PRO_DISPLAY_BOLD}>
                  {'Trending Products'}
                </AppText>

                <GroceryRecommended
                  data={this.state.popluarEssentials}
                  cartItem={this.state.cartItem}
                  handleReRender={this.handleReRender}
                  hideTitle
                />

                {/* <View style={styles.popularSrvSection}>
                  <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <AppText
                      style={{
                        fontSize: 19,
                        marginHorizontal: HORIZONTALMARGIN,
                      }}
                      fontType={SF_PRO_DISPLAY_BOLD}>
                      Trending Services
                    </AppText>
                    <Image
                      source={require('../../../assets/trend.png')}
                      resizeMode={'contain'}
                      style={{width: 23, height: 23, marginLeft: -8}}
                    />
                  </View>
                  <FlatList
                    style={styles.fltListPopular}
                    horizontal={true}
                    data={this.state.popluarService}
                    showsHorizontalScrollIndicator={false}
                    renderItem={this.popService}
                    keyExtractor={(item) => item._id.toString()}
                  />
                </View> */}
              </View>
            )}

            {this.state.isLoading && (
              <View style={styles.progrssBar}>
                <Progressbar color={PRIMARY_COLOR} size="small" />
              </View>
            )}

            {this.state.search !== '' &&
              !this.state.isLoading &&
              this.state.searchProduct.length > 0 && (
                <View>
                  <AppText style={styles.title} fontType={NUNITO_SANS_BOLD}>
                    Products
                  </AppText>
                  <View style={[styles.searchItem, styles.fltSearch]} />
                  <TouchableOpacity
                    style={styles.searchItem}
                    onPress={() => {
                      this.onResultPress(this.state.searchProduct[0]);
                    }}>
                    <View style={styles.relatedProduct}>
                      <AppText
                        style={
                          styles.searchtitle
                        }>{`See all the products related to "${this.state.search}"`}</AppText>
                      <AppIcon
                        style={{
                          transform: [{rotate: '45deg'}],
                          marginHorizontal: HORIZONTALMARGIN,
                        }}
                        size={18}
                        name="arrow-up"
                        iconType={IconType.materialCommunityIcons}
                      />
                    </View>
                  </TouchableOpacity>
                  <FlatList
                    keyboardShouldPersistTaps={'handled'}
                    data={this.state.searchProduct}
                    showsHorizontalScrollIndicator={false}
                    renderItem={({item}) => this.searchRender(item)}
                    keyExtractor={(item) =>
                      item._id ? item._id.toString() : item
                    }
                  />
                </View>
              )}

            {this.state.search != '' &&
              !this.state.isLoading &&
              this.state.searchService.length > 0 && (
                <View>
                  <AppText style={styles.title} fontType={NUNITO_SANS_BOLD}>
                    Services
                  </AppText>
                  <View style={[styles.searchItem, styles.fltSearch]} />
                  <FlatList
                    keyboardShouldPersistTaps={'handled'}
                    data={this.state.searchService}
                    showsHorizontalScrollIndicator={false}
                    renderItem={({item}) => this.searchRenderService(item)}
                    keyExtractor={(item) =>
                      item._id ? item._id.toString() : item
                    }
                  />
                </View>
              )}

            {this.state.search !== '' &&
              !this.state.isLoading &&
              !(
                this.state.searchService?.length ||
                this.state.searchProduct?.length
              ) && (
                <View style={styles.noProducContainer}>
                  <AppText fontType={SF_PRO_DISPLAY}>
                    {this.state.message}
                  </AppText>
                </View>
              )}
          </View>
        </ScrollView>
        {this.state.search.length > 0 && (
          <CardSnakbar
            navigation={this.props.navigation}
            message="Proceed to pay"
            icon="cart-outline"
            onPress={() => this.props.navigation.push('Cart')}
            isCart={true}
          />
        )}
      </MasterView>
    );
  }
}
