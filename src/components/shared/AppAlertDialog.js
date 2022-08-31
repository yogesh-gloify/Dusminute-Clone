import { Platform, ToastAndroid, Alert } from 'react-native';

class AppAlertDialog {
    static show = function (title = "", message) {
      Alert.alert(title, message) 
    }
};

export { AppAlertDialog };