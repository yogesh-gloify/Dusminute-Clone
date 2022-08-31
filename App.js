import React, {useState, useEffect} from 'react';
import {
  StatusBar,
  LogBox,
  Platform,
  Modal,
  View,
  ActivityIndicator,
  Text,
} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context';
import * as Sentry from '@sentry/react-native';
import Config from 'react-native-config';

import AppContainer from './src/components/elements/AppContainer';
import {createChannel, showLocalNotofication} from './src/utilities/fcm';
import PushNotification from 'react-native-push-notification';
import PushNotificationIOS from '@react-native-community/push-notification-ios';

PushNotification.configure({
  onNotification: function (notification) {
    console.log('NOTIFICATION:', notification);
    if (Platform.OS === 'android') {
      showLocalNotofication(notification.title, notification.message);
    }
  },
  requestPermissions: true,
});

if (__DEV__) {
  import('./src/libs/reactron').then(() =>
    console.log('Reactotron Configured'),
  );
}

LogBox.ignoreAllLogs();

if (!__DEV__) {
  Sentry.init({
    dsn: Config.SENTRY_DSN,
  });
}

const App = () => {
  useEffect(() => {
    createChannel();
  }, []);

  return (
    <>
      <NavigationContainer>
        <SafeAreaProvider edges={['right', 'left', 'top', 'bottom']}>
          <StatusBar
            barStyle="dark-content"
            backgroundColor="transparent"
            translucent
          />

          <AppContainer />
        </SafeAreaProvider>
      </NavigationContainer>
    </>
  );
};

export default App;
