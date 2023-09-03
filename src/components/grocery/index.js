import React, {Component} from 'react';
import {
  View,
  TouchableOpacity,
  FlatList,
  Image,
  ScrollView,
} from 'react-native';
import {
  MasterView,
  Header,
  AppSlider,
  AppIcon,
  AppText,
  LeftActionType,
  RightActionType,
  TOUCHABLE_ACTIVE_OPACITY,
  IconType,
  PopuplarInSocity,
  GroceryItems,
  Progressbar,
  logEvent,
  ANALYTICS,
  bannerType,
} from '../shared';
import Collapsible from 'react-native-collapsible';
import styles from './style';
import LinearGradient from 'react-native-linear-gradient';
import {
  SF_PRO_DISPLAY,
  SF_PRO_DISPLAY_BOLD,
  YELLOW_COLOR,
  PRIMARY_COLOR,
} from '../shared/AppTheme';
import {getBanner, setBanner} from '../../utilities/AppStorage';
import Service from '../../utilities/Service';
import CardSnakbar from '../shared/components/cardSnakbar';
import withContext from '../hocs/withContext';

const grocery = [
  {
    id: 1,
    name: 'Foodgrains, oil and masala',
    subItem: [
      {id: 1, name: 'Aata, flours and sooji'},
      {id: 2, name: 'Rice and Rice products'},
      {id: 3, name: 'Dals/Pulses'},
      {id: 4, name: 'Fruits'},
      {id: 5, name: 'Vegetables'},
      {id: 6, name: 'Vegetables'},
    ],
  },
  {
    id: 2,
    name: 'Snacks and branded food',
    subItem: [{id: 1, name: 'Rice and Rice products'}],
  },
  {id: 3, name: 'Beverages', subItem: [{id: 1, name: 'Dals/Pulses'}]},
  {id: 4, name: 'Fruits', subItem: [{id: 1, name: 'Vegetables'}]},
  {
    id: 5,
    name: 'Eggs, dairy and frozen',
    subItem: [{id: 1, name: 'Vegetables'}],
  },
];

const popular = [{key: 'One'}, {key: 'Two'}, {key: 'Three'}, {key: 'Four'}];

var pageProps = {};
class Grocery extends Component {
  constructor(props) {
    super(props);
    pageProps = props.route.params;
    this.state = {
      sliderImages: [],
      grocery: grocery,
      isLoading: true,
    };
    this.goCart = this.goCart.bind(this);
  }

  componentDidMount() {
    logEvent(ANALYTICS.Grocery, ANALYTICS.Home);
    this.getbannerList();
  }

  getbannerList() {
    var masterCategoryId = pageProps
      ? pageProps.masterCategoryList._id
      : '6049ddd474195d3794281a15';
    console.log('pageProps#', pageProps);
    let params = {
      screenType: 'essentials' + '-' + masterCategoryId,
    };

    Service.publishBannerList(params).then((response) => {
      if (response.success) {
        this.setState({sliderImages: response.data, isLoading: false});
      }
    });
  }

  goCart() {
    this.props.navigation.push('Cart');
  }

  render() {
    const {currentUser} = this.props.context;
    return (
      <MasterView>
        <Header
          title="Grocery"
          headerTitle={styles.headerTitle}
          leftAction={LeftActionType.back}
          navigation={this.props.navigation}
          rightActions={[{type: RightActionType.search}]}
        />
        {this.state.isLoading ? (
          <View style={styles.progrssBar}>
            <Progressbar color={PRIMARY_COLOR} size="small" />
          </View>
        ) : (
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.container}>
              <AppSlider
                images={this.state.sliderImages}
                navigation={this.props.navigation}
              />
              <View style={styles.groceryListContainer}>
                {/* <GroceryItems
                  navigation={this.props.navigation}
                  fromMasterCat={pageProps ? pageProps.fromMasterCat : false}
                  masterCategoryList={
                    pageProps ? pageProps.masterCategoryList : []
                  } */}
                />
              </View>
              <View style={styles.popContainer}>
                <PopuplarInSocity
                  data={popular}
                  navigation={this.props.navigation}
                  fromMasterCat={pageProps ? pageProps.fromMasterCat : false}
                  masterCategoryList={
                    pageProps ? pageProps.masterCategoryList : []
                  }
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

export default withContext()(Grocery);
