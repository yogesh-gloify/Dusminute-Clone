import React, {Component, createRef, useState, useEffect} from 'react';
import {
  View,
  TouchableOpacity,
  FlatList,
  Image,
  ScrollView,
  DeviceEventEmitter,
  Dimensions,
  AppState,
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
  SUB_PRODUCT_CHANGED,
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
import {calculateDicount} from '../shared/SharedType';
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
import defaultImage from '../../images/launchlogo.png';
const dafaultImageUri = Image.resolveAssetSource(defaultImage).uri;
import moment from 'moment';
import CardSnakbar from '../shared/components/cardSnakbar';
import {NavigationContainer} from '@react-navigation/native';
const {width} = Dimensions.get('window');

const fruitsVeg = [
  {id: 1, name: 'Fruits'},
  {id: 2, name: 'Vegetables'},
  {id: 3, name: 'Herbs and flowers'},
];

const ListSubProducts = ({navigation}) => {
  const [activeCatName, setActiveCatName] = useState(null);
  const [activeindex, setActiveindex] = useState();
  const [user, setUser] = useState();
  const [products, setProducts] = useState([]);
  const [masterProducts, setMasterProducts] = useState([]);
  const [cats, setCats] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    initPage();

    // DeviceEventEmitter.addListener(CART_CHANGE, initPage());
    // return DeviceEventEmitter.removeListener(CART_CHANGE, initPage());
  }, []);

  React.useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      setIsLoading(true);

      initPage();
    });
    return unsubscribe;
  }, [navigation]);

  const initPage = async () => {
    // setProducts([]);
    setMasterProducts([]);
    await getCartItem();

    getUser().then((dbuser) => {
      if (dbuser != null) {
        let user = JSON.parse(dbuser);

        setUser(user);
        getSubscribeProducts(user.communityId._id);
      }
    });
  };
  const getSubscribeProducts = async (storeId) => {
    console.log('AGAINHIIIII');

    let param = {
      storeId: storeId,
    };

    Service.subscribeProducts(param).then((response) => {
      if (response.success) {
        let categoryList = response.category;
        let prdData = response.data;
        console.log('PRODUCTSSS', prdData);
        setMasterProducts(prdData);
        setProducts(prdData);

        const newFirstElement = {
          name: 'ALL',
          slug: 'ALL',
          _id: 'ALL',
        };

        const updatedCats = [newFirstElement].concat(categoryList);
        // console.log('updatedCats', updatedCats);

        setActiveCatName(newFirstElement.name);

        setCats(updatedCats);
        selectProduct(updatedCats[0], 0, prdData);
        setIsLoading(false);
      } else {
        console.log('err', response);
        setIsLoading(false);
      }
    });
  };

  const getCartItem = async () => {
    getCart().then((dbCart) => {
      if (dbCart != null) {
        let cartItem = JSON.parse(dbCart);
        setCartItems(cartItem);
      }
    });
  };

  const checkProductIsInCart = (prdId) => {
    // console.log('dasdasd', cartItems);

    if (cartItems.orderType == 'subscribe') {
      let items = cartItems.items;
      if (items.hasOwnProperty(prdId)) {
        return true;
      } else {
        return false;
      }
    } else {
      return false;
    }
  };

  const selectProduct = async (item, index, masterPrds = masterProducts) => {
    console.log('selectProductddd', item, index, masterProducts);
    setActiveindex(index);

    flatListRef.scrollToIndex({animated: true, index: index});
    setActiveCatName(item.name);
    if (index != 0) {
      await getProductByCat(masterPrds, item.name);
      setIsLoading(false);
    } else {
      setProducts(masterPrds);
    }
  };

  const getProductByCat = async (masterPrds, catName = activeCatName) => {
    // console.log('MASTERRRFF', masterPrds);
    setProducts(masterPrds.filter((item) => item.category === catName));

    setIsLoading(false);
  };

  const productRenderItem = (item, index) => {
    return (
      <TouchableOpacity
        activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
        onPress={() => {
          selectProduct(item, index);
        }}>
        <View
          style={[
            styles.catItemView,
            item.name == activeCatName ? styles.activeCat : null,
          ]}>
          <AppText
            style={[
              styles.cartName,
              item.name == activeCatName ? {color: '#0C7D63'} : null,
            ]}
            fontType={SF_PRO_DISPLAY_MEDIUM}>
            {item.name}
          </AppText>
        </View>
      </TouchableOpacity>
    );
  };

  const ProductCard = ({productsLength, item, navigation}) => {
    // console.log('####', productsLength);
    let isArray = Array.isArray(item.unitSellQuantity);
    console.log('PRDDDD', item.name, item.isAlreadySubscribe, item);

    return (
      <View style={{flex: 1}}>
        <CardView
          style={
            (styles.recItemCon,
            {
              width: productsLength.length == 1 ? '50%' : '95%',
              paddingBottom: 60,
            })
          }>
          <View style={styles.prdImgContainer}>
            <Image
              style={styles.productImg}
              source={{
                uri: item.image,
              }}
            />

            {item.priceDiscount > 0 ? (
              <View style={styles.offerTextContainer}>
                <AppText style={styles.offertext}>
                  {calculateDicount(item.price, item.priceDiscounted)}% OFF
                </AppText>
              </View>
            ) : null}
          </View>
          <View style={{marginLeft: 10}}>
            <AppText
              adjustSpacing={true}
              fontType={SF_PRO_DISPLAY_MEDIUM}
              style={[styles.productName]}>
              {item.brand}
            </AppText>

            <AppText
              adjustSpacing={true}
              fontType={SF_PRO_DISPLAY_BOLD}
              style={[styles.productDec, {textTransform: 'capitalize'}]}
              numberOfLines={2}>
              {item.name}
            </AppText>

            <AppText
              adjustSpacing={true}
              fontType={SF_PRO_DISPLAY_MEDIUM}
              style={styles.productName}
              numberOfLines={2}>
              {item.unit}
            </AppText>
            <View style={styles.priceContainer}>
              <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.price}>
                ₹{' '}
                {!item.isFraction
                  ? priceFormat(item.priceDiscounted)
                  : isArray
                  ? priceFormat(
                      item.unitSellQuantity[selectedQty] * item.priceDiscounted,
                    )
                  : priceFormat(item.unitSellQuantity * item.priceDiscounted)}
              </AppText>
              {item.priceDiscount > 0 ? (
                <AppText
                  fontType={SF_PRO_DISPLAY_MEDIUM}
                  style={styles.offerPrice}>
                  {`₹ ${
                    !item.isFraction
                      ? item.price
                      : isArray
                      ? priceFormat(
                          item.unitSellQuantity[selectedQty] * item.price,
                        )
                      : priceFormat(item.unitSellQuantity * item.price)
                  }`}
                </AppText>
              ) : null}
            </View>
          </View>

          <View
            style={{
              position: 'absolute',
              bottom: 5,
              alignSelf: 'center',
            }}>
            <AppButton
              style={
                checkProductIsInCart(item._id) || item.isAlreadySubscribe
                  ? styles.btnAdded
                  : styles.btn
              }
              textStyle={
                checkProductIsInCart(item._id) || item.isAlreadySubscribe
                  ? styles.btnAddedText
                  : styles.btnAdd
              }
              disable={item.isAlreadySubscribe}
              text={
                checkProductIsInCart(item._id) || item.isAlreadySubscribe
                  ? 'Subscribed'
                  : '+ Subscribe'
              }
              removeDisableStyle={true}
              onPress={() =>
                item.isAlreadySubscribe
                  ? null
                  : navigation.navigate('CreateSubscription', {
                      productDetails: item,
                    })
              }
            />
          </View>
        </CardView>
      </View>
    );
  };

  return (
    <MasterView style={{paddingTop: '5%', backgroundColor: '#f4f4f4'}}>
      {!isLoading ? (
        <View>
          <View>
            {cats.length > 0 ? (
              <View style={styles.horizontalContainer}>
                <FlatList
                  contentContainerStyle={{
                    paddingStart: HORIZONTALMARGIN,
                    paddingBottom: '5%',
                  }}
                  horizontal={true}
                  ref={(ref) => (flatListRef = ref)}
                  data={cats}
                  showsHorizontalScrollIndicator={false}
                  renderItem={({item, index}) => productRenderItem(item, index)}
                  keyExtractor={(item) => item._id.toString()}
                  initialScrollIndex={activeindex}
                  onScrollToIndexFailed={(info) => {
                    const wait = new Promise((resolve) =>
                      setTimeout(resolve, 500),
                    );
                    wait.then(() => {
                      flatListRef.current?.scrollToIndex({
                        index: info.index,
                        animated: true,
                      });
                    });
                  }}
                />
              </View>
            ) : null}
          </View>
          {masterProducts.length > 0 ? (
            <FlatList
              columnWrapperStyle={{justifyContent: 'space-between'}}
              contentContainerStyle={{
                marginLeft: '3%',
                alignContent: 'center',
                marginTop: -20,
              }}
              numColumns={2}
              data={products}
              renderItem={({item, index}) => (
                <ProductCard
                  productsLength={products}
                  item={item}
                  navigation={navigation}
                />
              )}
              keyExtractor={(item) => item._id.toString()}
              ListFooterComponent={() => (
                <View style={{marginBottom: 60}}></View>
              )}
            />
          ) : (
            <View>
              <AppText style={{textAlign: 'center'}} fontType={SF_PRO_DISPLAY}>
                Sorry, no products found!
              </AppText>
            </View>
          )}
        </View>
      ) : (
        <View style={styles.progrssBar}>
          <Progressbar color={PRIMARY_COLOR} size="small" />
        </View>
      )}
    </MasterView>
  );
};

export default ListSubProducts;
