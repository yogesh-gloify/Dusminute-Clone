import React, {Component, createRef} from 'react';
import {
  View,
  TouchableOpacity,
  FlatList,
  Image,
  ScrollView,
  DeviceEventEmitter,
  Dimensions,
  AppState,
  Linking,
} from 'react-native';
import {
  MasterView,
  AppText,
  Header,
  LeftActionType,
  RightActionType,
  AppButton,
  AppSlider,
  fromatDiscount,
  CART_CHANGE,
  Progressbar,
  convertKg,
  logEvent,
  ANALYTICS,
  CustomAlert,
  AppIcon,
  convertGKG,
  IconType,
  priceFormat,
  AppActionSheet,
  OutOfStockAlert,
  bannerType,
  CardView,
  calculateDicount,
} from '../shared';
import styles from './style';
import {
  HORIZONTALMARGIN,
  SF_PRO_DISPLAY,
  TOUCHABLE_ACTIVE_OPACITY,
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY_MEDIUM,
  SF_PRO_DISPLAY_SEMIBOLD,
  PRIMARY_COLOR,
} from '../shared/AppTheme';
// import LinearGradient from 'react-native-linear-gradient';
import Service from '../../utilities/Service';
import {
  getUser,
  setBanner,
  getCart,
  setCart,
  clearCart,
  getDeliverable,
} from '../../utilities/AppStorage';

import {VENDORPRODUCTS} from '../shared/SharedType';
import defaultImage from '../../images/launchlogo.png';
const dafaultImageUri = Image.resolveAssetSource(defaultImage).uri;
import moment from 'moment';
import CardSnakbar from '../shared/components/cardSnakbar';
var pageProps = {};


const HeaderBar = ({ navigation }) => (
  <Header
    title={" Live Cart"}
    headerTitle={styles.headerTitle}
    leftAction={LeftActionType.back}
    navigation={navigation}
    value={'livecart'}
  />
)

const CART_TYPE = Object.freeze({ PURCHASE: 'PURCHASE', RETURN: 'RETURN'})


export default class MarketPlace extends Component{
    constructor(props) {
        super(props);
        pageProps = props.route.params || {};
        this.state = {
          isLoading : false,
          cartItems : [],
          cartAmount : 0,
          tax : 0,
          totalAmount : 0,
          visible : true,
          count : 0
        };
    this.renderCartItems=this.renderCartItems.bind(this);

}

getUserData() {
    getUser().then((dbUser) => {
      if (dbUser != null) {
        var user = JSON.parse(dbUser);
        this.setState({user, currentStoreId: user.communityId._id});
        this.getCommunityDeliverable(user.communityId._id);
      }
    });
  }

getLiveCartItems(){
  this.setState({isLoading : true});
    Service.fetchNiflrLiveCart().then(res =>{
      const { cartItems } = this.state

        const purchaseCartInActivity = cartItems.length > 0 && res.data.cartItems.length === 0 && this.state.count > 7

        if(purchaseCartInActivity){
          this.props.navigation.navigate('OrderSuccess');
        }

        const totalReturnTax = res.data.returnItems.map(({ cgst,  sgst, cess }) => cgst + sgst + cess)
        const totalReturnAamount = res.data.returnItems.map(({ sellingPrice }) => sellingPrice)

        this.setState({
          cartItems : res.data.cartItems,
          cartAmount  : res.data.subTotalAmount,
          tax : Math.round(res.data.cgstAmount + res.data.sgstAmount + res.data.cessAmount),
          totalAmount : res.data.totalAmount,
          returnItems: res.data.returnItems
        })
        this.setState({isLoading : false, count : this.state.count + 1});
       })
}

componentDidMount(){
    this.props.navigation.addListener('focus', () => {
        this.initPage();
      });
      this.interval = setInterval(() => this.getLiveCartItems(), 15 * 1000);
    //   this.newInterval = setInterval(() =>  {this.setState((state, props) => {
    //     return {
    //       visible: !state.visible,
    //     };
    //   });
    // }, 500)
}


initPage(){
    this.getUserData();
    this.getLiveCartItems();
}

componentWillUnmount() {
    clearInterval(this.interval);
    // clearInterval(this.newInterval);
  }

renderCartItems({item,index}){
    return (
        <View>
          <View style={styles.prdContainer}>
            <View style={styles.groceryImageView}>
              <Image
                style={styles.groceryImage}
                source={{uri: item.primaryImageUrl}}
              />
            </View>
            <View style={{flex: 1}}>
              <AppText fontType={SF_PRO_DISPLAY} style={styles.groceryName}>
                {item.title}
              </AppText>
              
               
                <AppText
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={[styles.unitText, styles.unit]}>
                  {item.sellingType}
                </AppText>
              
              
            </View>
          </View>
          <View style={styles.priceContainer}>
            
              <AppText
                fontType={SF_PRO_DISPLAY_SEMIBOLD}
                style={styles.offerPrice}>
                ₹ {item.sellingPrice}
              </AppText>
              {
                item.price > item.sellingPrice ?  <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.price}>
                ₹ {item.product.price}
              </AppText> : null
              }
              {item.price > item.sellingPrice ? (
              <View>
                <AppText
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={styles.offerText}>
                  {calculateDicount(
                    item.price,
                    item.sellingPrice,
                  )}
                  % OFF
                </AppText>
              </View>
            ) : null}
            
            {/* {item.product.priceDiscount > 0 ? (
              item.product.isFraction ? (
                <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.price}>
                  ₹{' '}
                  {isArray
                    ? item.product.unitSellQuantity[
                        item.selectedQtyIndex || 0
                      ] * item.product.price
                    : item.product.unitSellQuantity * item.product.price}
                </AppText>
              ) : (
                <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.price}>
                  ₹ {item.product.price}
                </AppText>
              )
            ) : null} */}
            {/* {item.product.priceDiscount > 0 ? (
              <View>
                <AppText
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={styles.offerText}>
                  {calculateDicount(
                    item.product.price,
                    item.product.priceDiscounted,
                  )}
                  % OFF
                </AppText>
              </View>
            ) : null} */}
            <View style={styles.addButtonContainer}>
              <AppButton
                style={[styles.leftButton]}
                disable={
                  true
                }
                textStyle={styles.btnAddSub}
                text="-"
                onPress={() => this.addSubItem(item, index, false)}
              />
              <AppText
                fontType={SF_PRO_DISPLAY_BOLD}
                style={[styles.btnText, styles.qty]}>
                {item.qty}
              </AppText>
              <AppButton
                style={[styles.rightButton]}
                textStyle={styles.btnAddSub}
                disable={ true }
                text="+"
                onPress={() => this.addSubItem(item, index, true)}
              />
            </View>
          </View>
        </View>
      );
}

  
  render(){
    let rightActions = [
        {
          type:
            
               RightActionType.none
              
        //   onPress: this.clearCartPress.bind(this),
        },
      ];

    if (this.state.isLoading) {
      return (
        <>
          <HeaderBar navigation={this.props.navigation} />
          <View style={styles.progressbar}>
              <Progressbar color={PRIMARY_COLOR} size="small" />
          </View>  
        </>
      )
    }

    const ItemList = ({ items, type }) => (
      <View style={styles.subItemContainer}>
        <FlatList
          data={items}
          style={{ flex: 1}}
          contentContainerStyle={{
            paddingBottom: HORIZONTALMARGIN,
          }}
          renderItem={this.renderCartItems}
          keyExtractor={(item) => item.id.toString()}
          ItemSeparatorComponent={() => (
            <View style={styles.dividerGrocery} />
          )}
        />
         {type === CART_TYPE.RETURN && (
           <>
           <View style={styles.spertor} />
           <View style={styles.returnItemContainer}>
            <View style={[styles.items]}>
              <AppText fontType={SF_PRO_DISPLAY} style={styles.returnProcess}>
                {`Return of articles is not accepted. For any queries, please raise a ticket through 'Need Help' or write a mail to `}
                <AppText fontType={SF_PRO_DISPLAY} style={styles.returnProcess} onPress={() => Linking.openURL('mailto:support@dusminute.com')}>support@dusminute.com</AppText>
              </AppText>
            </View>
           </View>
           </>
         )}
      </View>
    )

    const PriceBrackupView = ({ tax, totalAmount }) => (
      <View style={styles.prdList}>
        <View style={styles.items}>
          <AppText fontType={SF_PRO_DISPLAY} style={styles.prdText}>
            Item total
          </AppText>
          <AppText fontType={SF_PRO_DISPLAY} style={styles.prdText}>
            ₹{' '} {totalAmount}
          </AppText>
        </View>
        <View style={[styles.items, styles.marginTop8]}>
          <AppText fontType={SF_PRO_DISPLAY} style={styles.prdText}>
            Tax
          </AppText>
          <AppText
            fontType={SF_PRO_DISPLAY}
            style={[styles.prdText, styles.dicPrice]}
          >
            ₹{' '} {tax}
          </AppText>
        </View>
        <View style={styles.dividerT} />
          <View style={[styles.items, styles.marginTop8]}>
            <AppText
              fontType={SF_PRO_DISPLAY_BOLD}
              style={[styles.prdText, styles.toPay]}
            >
              To Pay
            </AppText>
            <AppText
              fontType={SF_PRO_DISPLAY_BOLD}
              style={[styles.prdText, styles.toPay]}
            >
              ₹{' '} {tax + totalAmount}
            </AppText>
        </View>
      </View>
    )

    return(
        <MasterView>
          <HeaderBar navigation={this.props.navigation} />
          <ScrollView>
            <View style={styles.mainContainer}>
              {this.state.cartItems && this.state.cartItems.length === 0 ? 
                (
                  <View style={styles.emptyCartContainer}>
                    <AppText fontType={SF_PRO_DISPLAY} style={styles.empty}>
                      Your cart is empty!
                    </AppText>
                  </View>
                ) : (
                  <>
                  <ItemList items={this.state.cartItems} />
                  <PriceBrackupView totalAmount={this.state.totalAmount} tax={this.state.tax}  />
                  </>
                )
              }
              {!!this.state?.returnItems?.length && (
                <>
                  <View style={styles.returnItemTitle}>
                    <AppText fontType={SF_PRO_DISPLAY_SEMIBOLD}>
                      Returned Articles
                    </AppText>
                  </View>
                  <ItemList items={this.state.returnItems} type={CART_TYPE.RETURN} />
                </>
              )}

              <View style={styles.prdList}>
                <View style={styles.items}>
                  <View style={[styles.items, styles.marginTop8]}>
                    <AppText fontType={SF_PRO_DISPLAY} style={styles.prdText}>Note : Your cart gets refreshed every 15 seconds & order automatically gets billed after 10 minutes of inactivity</AppText>
                  </View>
                </View>
              </View>                        
            </View>
          </ScrollView>
          
          <View style={styles.checkoutButton}>
            <TouchableOpacity
              activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
              style={styles.checkoutTextContainer}
              onPress={() => this.props.navigation.navigate('Home')}>
              <AppText fontType={SF_PRO_DISPLAY} style={styles.checkoutText}>
                I Am Done!
              </AppText>
              <AppIcon
                iconType={IconType.materialCommunityIcons}
                name="toolbox-outline"
                size={24}
                color="white"
              />
            </TouchableOpacity>
          </View>
        </MasterView>
    )
  }

}
