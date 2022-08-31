import React, {Component, createRef, useState} from 'react';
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
} from '../..';
import styles from './style';

import {
  setCart,
  getCart,
  clearCart,
  getUser,
  getDeliverable,
} from '../../../../utilities/AppStorage';
import ViewOverflow from 'react-native-view-overflow';
import {
  HORIZONTALMARGIN,
  SF_PRO_DISPLAY,
  TOUCHABLE_ACTIVE_OPACITY,
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY_MEDIUM,
  SF_PRO_DISPLAY_SEMIBOLD,
  PRIMARY_COLOR,
} from '../../AppTheme';
import {calculateDicount} from '../../SharedType';
import style from './style';
import * as Progress from 'react-native-progress';
import Service from '../../../../utilities/Service';

const fruitsVeg = [
  {id: 1, name: 'Fruits'},
  {id: 2, name: 'Vegetables'},
  {id: 3, name: 'Herbs and flowers'},
  {id: 4, name: 'Herbs and flowers'},
  {id: 5, name: 'Herbs and flowers'},
  {id: 6, name: 'Herbs and flowers'},
];

var progressss = 0;
export const Subscriptions = ({navigation}) => {
  const [progressBar, setProgressBar] = useState(0);
  const [userData, setUserData] = useState(0);
  const [subProducts, setSubProducts] = useState([]);
  const [productsCount, setProductsCount] = useState(0);

  React.useEffect(() => {
    console.log('subPPP');
    getUserData();
  }, []);

  const getUserData = () => {
    getUser().then((dbUser) => {
      if (dbUser != null) {
        var user = JSON.parse(dbUser);
        setUserData(user);
        getSubscribeProducts(user.communityId._id);
      }
    });
  };

  const getSubscribeProducts = (storeId) => {
    let param = {
      limit: 10,
      flag: '',
      storeId: storeId,
    };
    Service.subscribeProducts(param).then((response) => {
      if (response.success) {
        console.log('SUBDATAAASS', response.data);
        setSubProducts(response.data);
        console.log(response.data.length);
        if (response.data.length % 2 == 0) {
          console.log('PSSSS', response.data.length);
          setProductsCount(response.data.length);
        } else {
          console.log('FALL', response.data.length - 1);
          setProductsCount(response.data.length - 1);
        }
      } else {
        console.log('err', response);
      }
    });
  };

  const ProductCard = ({navigation, item}) => {
    const inputRef = React.useRef(undefined);
    console.log('PRDDSUBB', item);
    var isArray = Array.isArray(item.unitSellQuantity);
    let isFreeDelivery = item.tag2 != null ? true : false;
    return (
      <View style={{flex: 1, marginHorizontal: 10}} ref={inputRef}>
        <CardView style={styles.recItemCon}>
          <View>
            <View style={styles.prodImgContainer}>
              <Image
                style={styles.productImg}
                resizeMode="center"
                source={{
                  uri: item.image,
                }}
              />
            </View>
            {item.priceDiscount > 0 ? (
              <View style={styles.offerTextContainer}>
                <AppText style={styles.offertext}>
                  {calculateDicount(item.price, item.priceDiscounted)}% OFF
                </AppText>
              </View>
            ) : null}
          </View>
          {isFreeDelivery && (
            <View style={styles.freeDeliveryTag}>
              <AppText
                adjustSpacing={true}
                fontType={SF_PRO_DISPLAY_MEDIUM}
                style={[styles.freeDeliveryText]}>
                {item.tag2}
              </AppText>
            </View>
          )}
          <View
            style={{
              marginHorizontal: HORIZONTALMARGIN,
              marginTop: isFreeDelivery ? 13 : 4,
            }}>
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

          <AppButton
            style={item.isAlreadySubscribe ? styles.btnAdded : styles.btn}
            textStyle={
              item.isAlreadySubscribe ? styles.btnAddedText : styles.btnAdd
            }
            disable={item.isAlreadySubscribe}
            text={item.isAlreadySubscribe ? 'Subscribed' : '+ Subscribe'}
            removeDisableStyle={true}
            onPress={() =>
              item.isAlreadySubscribe
                ? null
                : navigation.navigate('CreateSubscription', {
                    productDetails: item,
                  })
            }
          />
        </CardView>
      </View>
    );
  };

  const UpdateProgressBar = (progress) => {
    setProgressBar(Math.abs(progress.nativeEvent.contentOffset.x));
  };

  return (
    <>
      {productsCount > 0 && (
        <View style={style.backGround}>
          <View>
            <View
              style={{
                flex: 1,
                flexDirection: 'row',
                marginHorizontal: HORIZONTALMARGIN,
              }}>
              <AppText
                fontType={SF_PRO_DISPLAY_MEDIUM}
                style={styles.recommandTitle}>
                Subscribe{' '}
              </AppText>
              <AppText
                fontType={SF_PRO_DISPLAY_BOLD}
                style={styles.recommandTitle}>
                Products
              </AppText>
              <TouchableOpacity
                style={styles.viewAllContainer}
                onPress={() => navigation.navigate('Subscription')}>
                <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.viewAll}>
                  View all
                </AppText>
                <AppIcon
                  style={styles.drowdowArrow}
                  iconType={IconType.materialIcons}
                  name="keyboard-arrow-right"
                  color="#61B9A1"
                  size={19}
                />
              </TouchableOpacity>
            </View>
            <AppText fontType={SF_PRO_DISPLAY} style={styles.recommandCaption}>
              Subscribe and get groceries auto delivered
            </AppText>
          </View>
          <ViewOverflow style={{marginLeft: -60}}>
            <ScrollView
              // style={{overflow: 'visible'}}
              // onScroll={(e) => UpdateProgressBar(e)}
              scrollEventThrottle={160}
              horizontal={true}
              showsHorizontalScrollIndicator={false}>
              <FlatList
                style={style.flatListCon}
                numColumns={Math.ceil(productsCount / 2)}
                showsHorizontalScrollIndicator={false}
                scrollEnabled={false}
                contentContainerStyle={{
                  alignContent: 'flex-start',
                }}
                data={subProducts}
                renderItem={({item, index}) => (
                  <ProductCard navigation={navigation} item={item} />
                )}
                keyExtractor={(item) => item._id.toString()}
              />
            </ScrollView>
          </ViewOverflow>
          <Progress.Bar
            style={{marginTop: 30, marginLeft: HORIZONTALMARGIN}}
            height={4}
            animated={true}
            color={'#f88922'}
            borderColor={'#efead6'}
            unfilledColor={'#efead6'}
            progress={(10 + progressBar) / 100}
            width={100}
          />
        </View>
      )}
    </>
  );
};
