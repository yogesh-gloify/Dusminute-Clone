import React, {Component} from 'react';
import {StyleSheet} from 'react-native';
import {View, Platform, TouchableOpacity} from 'react-native';
import {
  MasterView,
  AppText,
  ProductListView,
  Progressbar,
  AppTextInput,
  AppIcon,
  IconType,
} from '../shared';
import {
  SF_PRO_DISPLAY,
  PRIMARY_COLOR,
  HORIZONTALMARGIN,
} from '../shared/AppTheme';
import Service from '../../utilities/Service';
import CardSnakbar from '../shared/components/cardSnakbar';

var pageProps = {};
export default class SearchProductList extends Component {
  constructor(props) {
    super(props);
    pageProps = this.props.route.params || {};
    this.state = {
      prdList: [],
      isLoading: false,
      isCategorySearch: pageProps.prdList.length == 0,
      search: pageProps.searchText,
    };
    this.changeText = this.changeText.bind(this);
    this.goCart = this.goCart.bind(this);
  }

  componentDidMount() {
    this.getProdcuctByCategory();
  }

  getProdcuctByCategory() {
    if (pageProps.prdList.length == 0 && pageProps.category) {
      // search by category
      var category = pageProps.category;
      var storeId = pageProps.user.communityId._id;
      var search = pageProps.searchText; //filter
      this.setState({isLoading: true}, () => {
        Service.getProdcuctByCategory(category, storeId, search).then(
          (response) => {
            if (response.success) {
              var prdList = response.data;
              this.setState({
                isCategorySearch: false,
                isLoading: false,
                prdList,
              });
            } else {
              this.setState({
                isCategorySearch: false,
                isLoading: false,
                prdList: [],
              });
            }
          },
        );
      });
    } else {
      var products = pageProps.prdList.length > 0 ? pageProps.prdList : [];
      if (pageProps.category && pageProps.category.name) {
        products = products.filter((prd) => prd._id != pageProps.category._id);
        var prdList = [pageProps.category, ...products];
        this.setState({prdList});
      } else {
        this.setState({prdList: pageProps.prdList});
      }
    }
  }

  changeText(text) {
    this.setState({search: text});
    if (text.length > 3 && text != '' && !this.state.isCategorySearch) {
      this.searchHandling(text);
    }
  }

  searchHandling(text) {
    var storeId = pageProps.user.communityId._id;
    var search = text; //filter
    this.setState({isLoading: true}, () => {
      if (pageProps.filter) {
        if (pageProps?.productsByBrandName) {
          Service.listAllProductByBrand(
            pageProps?.productsByBrandName,
            pageProps.user.communityId._id,
            search,
          ).then((response) => {
            if (response.success) {
              var prdList = response.data?.data;
              this.setState({prdList, isLoading: false, goFromProduct: true});
            } else {
              this.setState({isLoading: false, prdList: []});
            }
          });
        }
        if (pageProps?.productsByTagName) {
          let param = {
            storeId: pageProps.user.communityId._id,
            tag: [pageProps?.productsByTagName],
            search,
          };

          Service.recommendProdcutList(param).then((response) => {
            if (response.success) {
              var prdList = response.data?.data;
              this.setState({prdList, isLoading: false, goFromProduct: true});
            } else {
              this.setState({isLoading: false, prdList: []});
            }
          });
        } else {
          var category = pageProps.filter;
          Service.getProdcuctByCategory(category, storeId, search).then(
            (response) => {
              if (response.success) {
                var prdList = response.data;
                this.setState({prdList, isLoading: false});
              } else {
                this.setState({isLoading: false, prdList: []});
              }
            },
          );
        }
      } else {
        Service.getproductListPublished(search, storeId).then((response) => {
          if (response.success) {
            var prdList = response.data.products;
            this.setState({prdList, isLoading: false});
          } else {
            this.setState({isLoading: false, prdList: []});
          }
        });
      }
    });
  }

  goCart() {
    this.props.navigation.push('Cart');
  }

  render() {
    return (
      <MasterView>
        <View style={styles.container}>
          <View style={styles.header}>
            <AppTextInput
              style={styles.searchInput}
              iconColor="#686B6F"
              placeholderTextColor="#A3A3A3"
              leftIconName="search"
              placeholder={
                pageProps.filter
                  ? `Searching in "${
                      pageProps.filter.charAt(0).toUpperCase() +
                      pageProps.filter.slice(1).toLowerCase()
                    }"`
                  : 'Search  for any product or service'
              }
              onChangeText={this.changeText}
              value={this.state.search}
            />
            <TouchableOpacity
              style={{marginRight: HORIZONTALMARGIN}}
              onPress={() => this.props.navigation.popToTop('Home')}>
              <AppIcon
                iconType={IconType.materialCommunityIcons}
                name="close"
                size={22}
              />
            </TouchableOpacity>
          </View>
          {this.state.isLoading ? (
            <View style={styles.progrssBar}>
              <Progressbar color={PRIMARY_COLOR} size="small" />
            </View>
          ) : (
            <View style={styles.container}>
              {!this.state.isLoading ? (
                <View style={styles.productContainer}>
                  {console.log('prdListwww', this.state.prdList)}
                  {this.state.prdList.length > 0 ? (
                    <ProductListView
                      data={this.state.prdList}
                      contentContainerStyle={{paddingBottom: 40}}
                      pageProps={undefined}
                    />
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
        </View>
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    // height: Platform.select({ ios: 84, android: 84 }),
    height: Platform.OS == 'ios' ? 100 : 84,
    paddingTop: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  searchInput: {
    flex: 1,
    // height: 100,
    borderRadius: 6,
    borderColor: '#E0E0E0',
    marginHorizontal: HORIZONTALMARGIN,
  },
  progrssBar: {
    flex: 1,
    backgroundColor: 'white',
  },
  noItem: {
    marginHorizontal: HORIZONTALMARGIN,
    marginVertical: HORIZONTALMARGIN,
  },
});
