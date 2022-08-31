import React, {Component,createRef} from 'react';
import {View, FlatList, Image, TouchableOpacity, AppState} from 'react-native';
import {
  MasterView,
  AppText,
  CardView,
  AppButton,
  AppIcon,
  IconType,
  TOUCHABLE_ACTIVE_OPACITY,
} from '../../../shared';
import styles from './style';
import {
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY,
  HORIZONTALMARGIN,
  PRIMARY_COLOR,
  SF_PRO_DISPLAY_MEDIUM,
} from '../../AppTheme';
import Collapsible from 'react-native-collapsible';
import Service from '../../../../utilities/Service';
// import LinearGradient from 'react-native-linear-gradient';
import defaultImage from '../../../../images/launchlogo.png';
import {getDeliverable, getUser} from '../../../../utilities/AppStorage';
import {Progressbar} from '../../Progressbar';

var pageProps = {};
class GroceryItems extends Component {
  constructor(props) {
    super(props);
    pageProps = props || {};
    this.state = {
      grocery: [],
      user: {},
      isLoading: true,
      search: '',
      outOfDeliverable: false,
    };
    this.handleAppStateChange = this.handleAppStateChange.bind(this);
    this.flatListRef = createRef();
  }

  componentDidMount() {
    this.initPage();
    AppState.addEventListener('change', this.handleAppStateChange);
  }

  componentWillUnmount() {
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
        getDeliverable().then((response) => {
          var outDelivery = JSON.parse(response);
           this.setState({outOfDeliverable: outDelivery});
        });
      }
    });
    this.getCategory();
  }

  getCategory() {
    if (pageProps.fromMasterCat) {
      var masterCategoryId = pageProps.masterCategoryList._id;
      Service.getMasterCategory({masterCategoryId}).then((response) => {
        if (response.success) {
          this.setState({grocery: response.data, isLoading: false});
        } else {
          this.setState({isLoading: false, isProgress: false});
        }
      });
    } else {
      var search = this.state.search;
      this.setState({isLoading: true}, () => {
        Service.getCatgories({search}).then((response) => {
          if (response.success) {
            this.setState({grocery: response.data, isLoading: false});
          } else {
            this.setState({isLoading: false});
          }
        });
      });
    }
  }

  productList(item, title, subCategories) {
    pageProps.navigation.push('ProductList', {
      productDetail: item,
      title: title,
      user: this.state.user,
      subCategoriesList: subCategories,
    });

 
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

  expandList(item, index) {
    this.setState({activeindex: index});
    this.flatListRef.scrollToIndex({animated: true, index: 0});
    var grocery = this.state.grocery;
    var isTrue = item.isExpand;
    grocery.map((x) => (x.isExpand = false));
    item.isExpand = isTrue ? false : true;
    grocery[index] = item;
    this.setState({grocery});
  }

  groceryRenderItem(catItem, index) {
    return (
      <View style={styles.groceryCollapseTitle}>
        <TouchableOpacity
          activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
          onPress={() => {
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
        </TouchableOpacity>
        <Collapsible collapsed={!catItem.isExpand}>
          <View>
            <FlatList
              data={catItem.subCategories}
              style={styles.grocerySubList}
              showsHorizontalScrollIndicator={false}
              renderItem={({item}) =>
                this.grocerySubItemRenderItem(
                  item,
                  catItem.category.name,
                  catItem.subCategories,
                )
              }
              keyExtractor={(item) => item._id.toString()}
              numColumns={3}
            />
          </View>
        </Collapsible>
      </View>
    );
  }

  grocerySubItemRenderItem(item, title, subCategories) {
    let widthStyle = this.getWidth(subCategories.length);

    return (
      <View style={[widthStyle]}>
        <TouchableOpacity
          style={{marginRight: 11}}
          onPress={() => this.productList(item, title, subCategories)}>
          <View
            colors={['#FFFFFF', '#FFFFFF', '#e9f7f2']}
            style={[styles.cardView, styles.perCarItemCon]}
          >
            <Image
              style={styles.prdImage}
              source={item.image == 'default.jpg' || !item.image ? defaultImage : { uri: item.image }}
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

  render() {
    return (
      <View>
        {this.state.isLoading ? (
          <View>
            <Progressbar color={PRIMARY_COLOR} size="small" />
          </View>
        ) : (<>
          <FlatList
            ref={(ref) => (this.flatListRef = ref)}
            data={this.state.grocery}
            renderItem={({item, index}) => this.groceryRenderItem(item, index)}
            showsVerticalScrollIndicator={false}
            keyExtractor={(item) => item.category._id.toString()}
            initialScrollIndex={this.state.activeindex}
            onScrollToIndexFailed={(info) => {
              const wait = new Promise((resolve) => setTimeout(resolve, 500));
              wait.then(() => {
                this.flatListRef.current?.scrollToIndex({
                  index: info.index,
                  animated: true,
                });
              });
            }}
          />
          </>
        )}
      </View>
    );
  }
}

export {GroceryItems};
