import React from 'react';
import {StyleSheet, View, Platform} from 'react-native';

import BottomTabBarButton from '../buttons/BottomTabBarButton';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {
  SERVIES_TAB,
  HOME_TAB,
  ESSENTIALS_TAB,
  DM_TAB,
  SUBSCRIPTION_TAB,
  PROFILE_TAB,
} from '../navigations/constants';

const OSType = Platform.OS;

const styles = StyleSheet.create({
  tabBar: {
    alignItems: 'center',
    backgroundColor: 'white',
    flexDirection: 'row',
    paddingTop: 10,
    // paddingBottom: OSType == 'android' ? 0 : 25,
    // height: OSType == 'android' ? 60 : 80,
  },
});

function BottomTabBar({navigation, state}) {
  const selectedTabIndex = state.index;
  const tabs = state.routeNames;

  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        paddingBottom:
          OSType == 'android' ? 0 : insets.bottom + 10 - insets.bottom * 0.6,
        height:
          OSType == 'android' ? 60 : 60 + insets.bottom - insets.bottom * 0.3,
        ...styles.tabBar,
      }}>
      {console.log('PADDDD', insets.bottom)}
      {tabs.map((route, index) => {
        let activeImage;
        let inactiveImage;
        let title;

        switch (route) {
          case HOME_TAB:
            activeImage = 'home';
            inactiveImage = 'home-outline';
            title = 'Home';
            break;
          case SERVIES_TAB:
            activeImage = 'toolbox';
            inactiveImage = 'toolbox-outline';
            title = 'Services';
            break;
          case ESSENTIALS_TAB:
            activeImage = 'shopping';
            inactiveImage = 'shopping-outline';
            title = 'Groceries';
            break;
          case DM_TAB:
            activeImage = 'qrcode-scan';
            inactiveImage = 'qrcode';
            title = 'DM 24x7';
            break;
          case SUBSCRIPTION_TAB:
            activeImage = 'clock-time-eight';
            inactiveImage = 'clock-time-eight-outline';
            title = 'Subscriptions';
            break;
          case PROFILE_TAB:
            activeImage = 'account';
            inactiveImage = 'account-outline';
            title = 'Profile';
            break;
          default:
            break;
        }

        return (
          <BottomTabBarButton
            activeImage={activeImage}
            inactiveImage={inactiveImage}
            isActive={selectedTabIndex === index}
            key={route}
            onPressTab={() => {
              navigation.navigate(route);
            }}
            title={title}
          />
        );
      })}
    </View>
  );
}

export default BottomTabBar;
