import React, {Component} from 'react';
import {SliderBox} from 'react-native-image-slider-box';
import {View, Dimensions, Linking} from 'react-native';
import styles from './style';
import {SECONDRY_COLOR} from '../AppTheme';
import {getUser} from '../../../utilities/AppStorage';
const {width, height} = Dimensions.get('window');

class AppSlider extends Component {
  constructor(props) {
    super(props);
    this.state = {user: {}};
    this.onBannerImageClick = this.onBannerImageClick.bind(this);
  }

  componentDidMount() {
    getUser().then((dbUser) => {
      if (dbUser != null) {
        var user = JSON.parse(dbUser);
        this.setState({user});
      }
    });
  }

  onBannerImageClick(index) {
    var item = this.props.images[index];
    if (item.redirect.url != null && item.redirect.url != '') {
      var url = item.redirect.url;
      if (url.indexOf('http://') == 0 || url.indexOf('https://') == 0) {
        Linking.openURL(url);
      } else {
        Linking.openURL('http://' + url);
      }
    } else if (item.redirect.screen != null && item.redirect.screen != '') {
      if (item.redirect.screen == 'Referral') {
        this.props.navigation.push('ReferScreen');
      } else if (item.redirect.screen == 'Grocery') {
        this.props.navigation.navigate('Essentials');
      }
    } else if (
      item.redirect.brandName != null &&
      item.redirect.brandName != ''
    ) {
      this.props.navigation.push('ProductList', {
        productDetail: item.redirect.brandName,
        productsByBrandName: item.redirect.brandName,
        title: item.name,
        user: this.state.user,
        subCategoriesList: [],
        hideTopTab: true,
      });
    } else if (item.redirect.tagName != null && item.redirect.tagName != '') {
      this.props.navigation.push('ProductList', {
        productDetail: item.redirect.tagName,
        productsByTagName: item.redirect.tagName,
        title: item.name,
        user: this.state.user,
        subCategoriesList: [],
        hideTopTab: true,
      });
    } else if (
      item.redirect.categoryId != null &&
      item.redirect.categoryId != ''
    ) {
      this.props.navigation.push('ProductList', {
        productDetail: item.redirect.categoryId,
        title: item.redirect.categoryId.name,
        user: this.state.user,
        subCategoriesList: [],
        hideTopTab: true,
      });
    } else if (
      item.redirect.productId != null &&
      item.redirect.productId != ''
    ) {
      this.props.navigation.push('ProductList', {
        productDetail: item.redirect,
        title: item.redirect.productId.name,
        user: this.state.user,
        subCategoriesList: [],
      });
    } else if (item.name != null && item.name != '' && item.type == 'product') {
      this.props.navigation.navigate('Essentials');
    } else if (item.name != null && item.name != '' && item.type == 'service') {
      this.props.navigation.navigate('Services');
    } else if (item.name != null && item.name != '') {
      this.props.navigation.push('ProductList', {
        productDetail: item,
        title: item.name,
        user: this.state.user,
        subCategoriesList: [],
      });
    }
    // else{
    //     this.props.navigation.push("HomeFruitsVegetables", {fruitsVegetables: item, fromMasterCat: true } );
    // }
  }

  render() {
    return (
      <View
        style={[
          styles.sliderContainer,
          {paddingBottom: this.props.images.length > 0 ? 16 : 0},
        ]}>
        <SliderBox
          images={this.props.images.map((banner) => banner.image)}
          sliderBoxHeight={140}
          autoplayInterval={5000}
          // resizeMethod={'container'}
          resizeMode={'stretch'}
          ImageComponentStyle={{borderRadius: 8}}
          autoplay
          circleLoop
          onCurrentImagePressed={this.onBannerImageClick}
          dotStyle={styles.dotstyle}
          dotColor={SECONDRY_COLOR}
          parentWidth={width - 32}
          inactiveDotColor="#BBBBBB"
        />
      </View>
    );
  }
}

export {AppSlider};
