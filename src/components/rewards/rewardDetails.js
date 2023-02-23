import React, {useEffect, useState} from 'react';
import {
  DeviceEventEmitter,
  FlatList,
  Image,
  ScrollView,
  Vibration,
  View,
} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';
import WebView from 'react-native-webview';
import {setCart} from '../../utilities/AppStorage';
import Service from '../../utilities/Service';
import Clipboard from '@react-native-clipboard/clipboard';
import {
  AppButton,
  AppIcon,
  AppSlider,
  AppText,
  CART_CHANGE,
  Header,
  IconType,
  LeftActionType,
  MasterView,
} from '../shared';
import {
  NUNITO_SANS_BOLD,
  ORANGE_COLOR,
  PRIMARY_COLOR,
  SECONDRY_COLOR,
  SF_PRO_DISPLAY,
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY_SEMIBOLD,
} from '../shared/AppTheme';
import Toast from 'react-native-simple-toast';
import styles from './style';

const index = ({navigation, route}) => {
  var route = route.params;
  const {
    couponImage,
    couponHeader,
    notes,
    couponName,
    description,
    usageNotes,
    couponType,
    cartPrepare = false,
  } = route.item;

  const isButtonVisible = couponType === 'service' || couponType === 'grocery';

  const copyCode = (code) => {
    Toast.show(`${code} Code copied`, Toast.LONG);
    Clipboard.setString(code);
    if (Platform.OS === 'ios') {
      const interval = setInterval(() => Vibration.vibrate(), 1000);
      setTimeout(() => clearInterval(interval), 5000);
    } else {
      Vibration.vibrate(5000);
    }
  };

  const CouponCode = ({code}) => {
    return (
      <View
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'row',
          marginBottom: 10,
          marginTop: 30,
        }}>
        <View
          style={{
            width: '70%',
            height: 45,
            borderColor: SECONDRY_COLOR,
            borderWidth: 1,
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 3,
          }}>
          <AppText
            style={{color: SECONDRY_COLOR, fontSize: 18}}
            fontType={SF_PRO_DISPLAY_SEMIBOLD}>
            Code: {code}
          </AppText>
        </View>
        <TouchableOpacity
          activeOpacity={0.5}
          style={{
            width: 70,
            height: 45,
            backgroundColor: SECONDRY_COLOR,
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 5,
            marginLeft: 5,
          }}
          onPress={() => copyCode(code)}>
          <AppText
            style={{color: 'white', fontSize: 18}}
            fontType={SF_PRO_DISPLAY_SEMIBOLD}>
            Copy
          </AppText>
        </TouchableOpacity>
      </View>
    );
  };

  const Description = ({title, desc}) => {
    return (
      <View style={{marginTop: 20}}>
        <AppText style={{fontSize: 17}} fontType={SF_PRO_DISPLAY_BOLD}>
          {title}
        </AppText>
        <AppText
          style={{fontSize: 15, lineHeight: 20, marginTop: 5}}
          fontType={SF_PRO_DISPLAY}>
          {desc}
        </AppText>
      </View>
    );
  };

  const HowToUseHTML = () => {
    const js =
      "const meta = document.createElement('meta'); " +
      "meta.setAttribute('content', 'width=device-width, initial-scale=0.72, maximum-scale=0.72, user-scalable=0'); " +
      "meta.setAttribute('name', 'viewport'); " +
      "document.getElementsByTagName('head')[0].appendChild(meta); " +
      'true; ';

    const html = `<h1><span style="font-size:22px"><span style="font-family:Times New Roman,Times,serif"><strong>Bienvenido al sistema de autoinventario</strong></span></span></h1> <p>&nbsp;</p> <table border="5" cellspacing="" style="width:522px"> <tbody> <tr> <td style="width:494px"> <p><span style="font-size:22px">&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; <strong>&nbsp; &nbsp;Estante</strong></span></p> <span style="font-size:22px">Usuario: admin</span> <h2><span style="font-size:22px">El SENSOR est&aacute; ahora: (OCUPADO)(LIBRE)</span></h2> </td> </tr> </tbody> </table>`;
    return (
      <>
        <AppText
          style={{fontSize: 17, marginTop: 15, marginBottom: 10}}
          fontType={SF_PRO_DISPLAY_BOLD}>
          How to use
        </AppText>
        <WebView
          bounces={false}
          scrollEnabled={false}
          source={{html: html}}
          injectedJavaScript={js}
          scalesPageToFit={true}
          style={{
            width: '100%',
            height: 300,
          }}
        />
      </>
    );
  };

  const cartChange = () => {
    DeviceEventEmitter.emit(CART_CHANGE);
  };

  const prepareCart = () => {
    let params = {
      couponName: couponName,
    };
    Service.getServiceCart(params).then((response) => {
      if (response.success) {
        setCart(response.data);
        cartChange();
        navigation.navigate('Cart');
      } else {
        alert('Something went wrong, please try again later');
      }
    });
  };
  const onShopNowPress = () => {
    if (couponType === 'service') {
      if (cartPrepare) {
        prepareCart();
      } else {
        navigation.navigate('Services');
      }
    } else if (couponType === 'grocery') {
      navigation.navigate('Grocery');
    }
  };

  return (
    <>
      <MasterView>
        <Header
          title={'Reward details'}
          headerTitle={styles.headerTitle}
          leftAction={LeftActionType.back}
          navigation={navigation}
        />
        <ScrollView>
          <View style={styles.imageWrapper}>
            <Image
              source={{uri: couponImage}}
              style={styles.rewardDetailsImage}
            />
          </View>
          <View style={{marginHorizontal: 10, marginTop: 10}}>
            <AppText style={{fontSize: 16}} fontType={SF_PRO_DISPLAY_BOLD}>
              {couponHeader}
            </AppText>
            <View style={styles.timerWrapper}>
              <AppIcon
                iconType={IconType.materialCommunityIcons}
                name="timer-outline"
                size={20}
                color={'#E8833A'}
              />
              <AppText
                style={{fontSize: 13, color: '#E8833A'}}
                fontType={SF_PRO_DISPLAY_SEMIBOLD}>
                {'  '}
                {notes}
              </AppText>
            </View>
            <CouponCode code={couponName} />
            <Description title={'Description'} desc={description} />
            <Description title={'How to use'} desc={usageNotes} />
            {/* <HowToUseHTML /> */}
          </View>
        </ScrollView>
        {isButtonVisible && (
          <View style={{marginBottom: 20, marginHorizontal: 20}}>
            <AppButton
              onPress={() => onShopNowPress()}
              style={{height: 50, borderRadius: 5}}
              text={'SHOP NOW'}
            />
          </View>
        )}
      </MasterView>
    </>
  );
};

export default index;
