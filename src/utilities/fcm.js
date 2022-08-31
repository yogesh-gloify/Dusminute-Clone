import {View, Text, Platform} from 'react-native';
import React from 'react';
import messaging from '@react-native-firebase/messaging';
import PushNotification from 'react-native-push-notification';
import PushNotificationIOS from '@react-native-community/push-notification-ios';

export const fcmListner = () => {
  messaging().onNotificationOpenedApp((remoteMessage) => {
    console.log(
      'Notification caused app to open from background state:',
      remoteMessage.notification,
    );

    messaging()
      .getInitialNotification()
      .then((remoteMessage) => {
        if (remoteMessage) {
          console.log(
            'Notification caused app to open from quit state:',
            remoteMessage.notification,
          );
        }
      });
  });

  messaging().onMessage(async (remoteMessage) => {
    console.log('forground state', remoteMessage);

    if (Platform.OS === 'ios') {
      let notification = remoteMessage.notification;
      showLocalNotoficationIOS(notification.title, notification.body);
    }
  });

  messaging().setBackgroundMessageHandler(async (remoteMessage) => {
    console.log('Your message was handled in background', remoteMessage);
  });
};

export const showLocalNotoficationIOS = (title, message) => {
  PushNotificationIOS.presentLocalNotification({
    alertTitle: title,
    alertBody: message,
  });
};

export const showLocalNotofication = (title, message) => {
  PushNotification.localNotification({
    channelId: 'TEST',
    title: title,
    message: message,
  });
};

export const createChannel = () => {
  PushNotification.createChannel({
    channelId: 'TEST',
    channelName: 'TEST',
  });
};
