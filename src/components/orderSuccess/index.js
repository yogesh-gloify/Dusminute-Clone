import React, {Component} from 'react';
import {
  View,
  Image,
  FlatList,
  ScrollView,
  TouchableOpacity,
  DeviceEventEmitter,
} from 'react-native';
import {
  MasterView,
  Header,
  AppText,
  AppIcon,
  IconType,
  AppButton,
  CardView,
  CART_CHANGE,
} from '../shared';
import styles from './style';
import {
  SF_PRO_DISPLAY_MEDIUM,
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY,
  HORIZONTALMARGIN,
  PRODUC_COLOR,
} from '../shared/AppTheme';
import {clearCart} from '../../utilities/AppStorage';
import {StackActions} from '@react-navigation/native';
import {PROFILE_TAB} from '../navigations/constants';
import Confetti from '../rewards/confetti';

var pageProps = {};
export default class OrderSuccess extends Component {
  constructor(props) {
    super(props);
    pageProps = props.route.params || {};
    this.state = {
      recommandItem: [{id: 1}, {id: 2}, {id: 3}, {id: 4}],
      orderItem: '',
      fromEvent: pageProps.fromEvent || false,
      rewardVisible: false,
    };
  }

  componentDidMount() {
    console.log('pagePropsssadasd', pageProps);
    if (pageProps.orderHistory && pageProps.orderHistory.cartrequest) {
      var orderList = Object.entries(pageProps.orderHistory.cartrequest.items);
      var orderItem = '';
      orderList.map((prd, index) => {
        orderItem += `${prd[1].product.name} (${prd[1].product.unit}) x ${
          prd[1].count
        }${orderList.length - 1 == index ? '' : ','}`;
      });
      this.setState({orderItem});
    }
    if (!this.state.fromEvent) {
      clearCart();
      DeviceEventEmitter.emit(CART_CHANGE);
    }
    if (pageProps?.showConfetti === true) {
      setTimeout(
        function () {
          this.setState({rewardVisible: true});
        }.bind(this),
        100,
      );
    }
  }

  close() {
    if (!this.state.fromEvent) {
      clearCart();
      DeviceEventEmitter.emit(CART_CHANGE);
      this.props.navigation.reset({
        routes: [{name: 'Home'}],
      });
    } else {
      this.props.navigation.dispatch(StackActions.popToTop());
    }
  }

  onProfileClick() {
    this.props.navigation.navigate(PROFILE_TAB);
  }

  onAddSubscription() {
    // this.props.navigation.push("PaymentFail");
  }

  recommandRenderItem(item) {
    return (
      <CardView style={styles.cardView}>
        <View style={styles.itemRecContainer}>
          <View>
            <Image
              style={[styles.prdImage, {marginRight: 12}]}
              source={require('../../images/serviceprd.png')}
            />
            <AppText
              fontType={SF_PRO_DISPLAY_MEDIUM}
              style={[styles.offerText]}>
              5% OFF
            </AppText>
          </View>
          <View style={{flex: 1}}>
            <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.prdName}>
              DM
            </AppText>
            <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.prdDes}>
              Ramen cup noodles mazedar masala
            </AppText>
            <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.qty}>
              70 gm
            </AppText>
            <View style={styles.bookContainer}>
              <AppText
                fontType={SF_PRO_DISPLAY_MEDIUM}
                style={styles.offerPriceRec}>
                ₹ 190
              </AppText>
              <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.price}>
                ₹ 200
              </AppText>
            </View>
            <AppButton
              text="Add"
              style={styles.bookNowButton}
              textStyle={styles.btnBook}
            />
          </View>
        </View>
      </CardView>
    );
  }

  onRewardPress() {
    this.setState({rewardVisible: false});
    this.props.navigation.navigate('Rewards');
  }

  render() {
    {
      /* Tomato (1kg) x 2, Onion (1kg) x 1, Cabbage (1kg) x 1*/
    }
    return (
      <MasterView>
        <View style={styles.container}>
          <Confetti
            onRewardPress={() => this.onRewardPress()}
            onClose={() => this.setState({rewardVisible: false})}
            isVisible={this.state.rewardVisible}
          />
          <TouchableOpacity
            style={styles.close}
            onPress={() => {
              this.close();
            }}>
            <AppIcon
              iconType={IconType.materialIcons}
              name="close"
              color="#000"
              size={24}
            />
          </TouchableOpacity>
          <Image
            style={styles.orderImage}
            source={require('../../images/order_success.png')}
            resizeMode="cover"
          />

          <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.orderSuccess}>
            {pageProps.fromEvent
              ? 'This event is completely booked'
              : 'Order Placed Successfully'}
          </AppText>

          <AppText fontType={SF_PRO_DISPLAY} style={styles.itemList}>
            {this.state.orderItem.split(',').length > 5
              ? this.state.orderItem.split(',').slice(0, 5).join('\n') +
                '\n' +
                'and more .....'
              : this.state.orderItem.split(',').join('\n')}
          </AppText>
          <AppText fontType={SF_PRO_DISPLAY} style={styles.showProfileMsg}>
            Please check the order status at
          </AppText>

          <TouchableOpacity
            style={{...styles.profileContainer, marginTop: 10}}
            onPress={() => this.onProfileClick()}>
            <AppText
              fontType={SF_PRO_DISPLAY_BOLD}
              style={[styles.showProfileMsg, styles.profile]}>
              Profile
            </AppText>
            <AppText
              fontType={SF_PRO_DISPLAY}
              style={[styles.showProfileMsg, styles.profile]}>
              {' '}
              page
            </AppText>
          </TouchableOpacity>

          {/* <AppButton style={styles.addSubscription} textStyle={styles.btnAddSub} text="Add subscription" onPress={()=>{this.onAddSubscription()}}/>
                        <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.recommanText}>Recommended for you</AppText>
                         <View style={styles.recomandListContainer}>
                            <FlatList 
                                contentContainerStyle={{ paddingLeft: HORIZONTALMARGIN }}
                                horizontal={true}
                                data={ this.state.recommandItem }
                                showsHorizontalScrollIndicator={false}
                                renderItem={({item}) => this.recommandRenderItem(item) }
                                keyExtractor={item => item.id.toString()}/>
                        </View> */}
        </View>
      </MasterView>
    );
  }
}
