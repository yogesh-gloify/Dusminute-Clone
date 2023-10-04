import React, {Component} from 'react';
import {View, FlatList, Image, TouchableOpacity} from 'react-native';
import {
  MasterView,
  AppTextInput,
  AppText,
  AppIcon,
  IconType,
  Progressbar,
  SCREEN_WIDTH,
  FrequentlyBought,
  ProductListView,
} from '../shared';
import styles from './style';
import {
  NUNITO_SANS_BOLD,
  SF_PRO_DISPLAY,
  YELLOW_COLOR,
  SF_PRO_DISPLAY_BOLD,
  PRIMARY_COLOR,
  HORIZONTALMARGIN,
  SF_PRO_DISPLAY_SEMIBOLD,
  PRODUC_COLOR,
} from '../shared/AppTheme';
import Highlighter from 'react-native-highlight-words';
import Service from '../../utilities/Service';
import {
  getUser,
  setRecentSearch,
  getRecentSearch,
} from '../../utilities/AppStorage';
import {ScrollView} from 'react-native-gesture-handler';

import Recent from '../../images/icons/recent.svg';
import CardSnakbar from '../shared/components/cardSnakbar';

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
        console.log('popular services', response);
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

  popService({item}) {
    console.log('POP1', item);
    return (
      <TouchableOpacity
        style={styles.popServiceListCon}
        onPress={() => this.onPopServicePress(item._id)}>
        <View key={item.id} style={styles.popServiceImage}>
          {/* <AppIcon iconType={IconType.materialIcons} size={30} name="pest-control" color={YELLOW_COLOR}/> */}
          <Image style={styles.productImg} source={{uri: item.image}} />
        </View>
        <AppText style={styles.itemName}>{item.serviceName}</AppText>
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
                {this.state.recentSearch.length > 0 && (
                  <>
                    <AppText
                      style={[styles.title, styles.recentTitle]}
                      fontType={SF_PRO_DISPLAY_SEMIBOLD}>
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
                )}

                <FrequentlyBought
                  mode={'serach'}
                  navigation={this.props.navigation}
                />

                <View style={styles.popularSection}>
                  <AppText
                    style={styles.title}
                    fontType={SF_PRO_DISPLAY_SEMIBOLD}>
                    Popular Essentials
                  </AppText>
                  <FlatList
                    contentContainerStyle={{paddingRight: HORIZONTALMARGIN}}
                    style={styles.fltListPopular}
                    horizontal={true}
                    data={this.state.popluarEssentials}
                    showsHorizontalScrollIndicator={false}
                    renderItem={this.popEsseRenderItem}
                    keyExtractor={(item) => item._id.toString()}
                  />
                </View>
                <View style={styles.popularSrvSection}>
                  <AppText
                    style={styles.title}
                    fontType={SF_PRO_DISPLAY_SEMIBOLD}>
                    Popular Services
                  </AppText>
                  <FlatList
                    style={styles.fltListPopular}
                    horizontal={true}
                    data={this.state.popluarService}
                    showsHorizontalScrollIndicator={false}
                    renderItem={this.popService}
                    keyExtractor={(item) => item._id.toString()}
                  />
                </View>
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
