import React, {useEffect, useState} from 'react';
import {FlatList, Image, ScrollView, View} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';
import WebView from 'react-native-webview';
import Service from '../../utilities/Service';
import {
  AppButton,
  AppIcon,
  AppSlider,
  AppText,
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
import styles from './style';

const index = ({navigation, route}) => {
  var route = route.params;
  const {image, title, desc} = route.item;

  const CouponCode = ({code}) => {
    return (
      <View
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'row',

          marginVertical: 30,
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
          }}>
          <AppText
            style={{color: 'white', fontSize: 18}}
            fontType={SF_PRO_DISPLAY_SEMIBOLD}>
            Copy
          </AppText>
        </TouchableOpacity>
      </View>
    );
  };

  const Description = () => {
    return (
      <View>
        <AppText style={{fontSize: 17}} fontType={SF_PRO_DISPLAY_BOLD}>
          Description
        </AppText>
        <AppText
          style={{fontSize: 15, lineHeight: 20, marginTop: 5}}
          fontType={SF_PRO_DISPLAY}>
          Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
          nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
          reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
          pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
          culpa qui officia deserunt mollit anim id est laborum.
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
          onMessage={this.onMessage}
          style={{
            width: '100%',
            height: 300,
          }}
        />
      </>
    );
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
            <Image source={{uri: image}} style={styles.rewardDetailsImage} />
          </View>
          <View style={{marginHorizontal: 10, marginTop: 10}}>
            <AppText style={{fontSize: 16}} fontType={SF_PRO_DISPLAY_BOLD}>
              {title}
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
                {desc}
              </AppText>
            </View>
            <CouponCode code={'SUPER'} />
            <Description />
            <HowToUseHTML />
          </View>
        </ScrollView>
        <View style={{marginBottom: 20, marginHorizontal: 20}}>
          <AppButton style={{height: 50, borderRadius: 5}} text={'SHOP NOW'} />
        </View>
      </MasterView>
    </>
  );
};

export default index;
