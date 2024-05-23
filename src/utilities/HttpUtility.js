import Config from 'react-native-config';
import Toast from 'react-native-simple-toast';
import {getAccessToken} from './AppStorage';

// export const apiBaseUri = 'http://192.168.1.56:8000/'; //LOCAL
// export const apiBaseUri = 'http://192.168.1.12:8000/'; //LOCAL1
// export const apiBaseUri = 'http://13.235.141.2:8000/'; //UAT
// export const apiBaseUri = 'http://65.2.80.223:8000/'; //QA
// export const apiBaseUri = 'http://13.232.100.48:8000/'; //PROD

// export const wsBaseUri = 'wss://uat-api.dusminute.com/ws/dashboard/'; //WSENV

export const apiBaseUri = Config.APP_URL; //ENV
export const wsBaseUri = Config.WS_URL; //WSENV

const requestTimeOut = 25000;
export default class HttpUtility {
  static getHeaders = async function (setCookie) {
    var headers = new Headers();
    // headers.append('Accept', 'application/json');

    if (setCookie) {
      var accessToken = await getAccessToken();
      console.log('====================================');
      console.log('accessTokenaccessToken', accessToken);
      console.log('====================================');
      headers.append('Authentication', accessToken);
    }
    return headers;
  };

  static checkRequest(response) {
    if (response.status == 401) {
      let error = new Error('Session Expired.');
      error.response = response;
      throw error;
    } else {
      return response;
    }
  }

  static parseJSON = async (response) => {
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.indexOf('application/json') !== -1) {
      let responseJson = await response.json();
      return responseJson;
    } else {
      return null;
    }
  };

  static postRequest = async function (uri, content, isCookie) {
    var headers = await this.getHeaders(isCookie);
    var isSlowConnection = true;
    headers.append('Content-Type', 'application/json');
    setTimeout(() => {
      if (isSlowConnection) Toast.show('Slow internet connection');
    }, requestTimeOut);
    return fetch(uri, {
      method: 'POST',
      headers: headers,
      body: JSON.stringify(content),
    })
      .then(this.checkRequest)
      .then((response) => {
        isSlowConnection = false;
        return this.parseJSON(response, JSON.stringify(content));
      })
      .catch((error) => (isSlowConnection = false));
  };
}
