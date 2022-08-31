import AsyncStorage from '@react-native-async-storage/async-storage';

const USER_KEY = 'user';
const ACCESS_TOKEN_KEY = 'token';
const BANNER_KEY = 'bannerList';
const CART_KEY = 'cart29';
const FCM_KEY = 'fcmkey';
const RECENT_SEARCH_KEY = 'recent2';
const SETTINGS_KEY = 'settings';
const DELIVERABLE = 'deliverable';
const CITY = 'cityDetails';
const HEADER_TITLE = 'headerTitle';
const REFRESHFCMCOUNT = 'refreshFCMCount';

export const setCity = async function (value) {
  AsyncStorage.setItem(CITY, JSON.stringify(value));
};

export const setFCMRefreshCount = async function (value) {
  AsyncStorage.setItem(REFRESHFCMCOUNT, JSON.stringify(value));
};

export const setDeliverable = async function (value) {
  AsyncStorage.setItem(DELIVERABLE, JSON.stringify(value));
};

export const getDeliverable = async function () {
  return await AsyncStorage.getItem(DELIVERABLE);
};
export const setUser = async function (value) {
  AsyncStorage.setItem(USER_KEY, JSON.stringify(value));
};

export const getUser = async function () {
  return await AsyncStorage.getItem(USER_KEY);
};

export const setBanner = async function (value) {
  AsyncStorage.setItem(BANNER_KEY, JSON.stringify(value));
};

export const getBanner = async function () {
  return await AsyncStorage.getItem(BANNER_KEY);
};

export const getFCMRefrehCount = async function () {
  return await AsyncStorage.getItem(REFRESHFCMCOUNT);
};

export const setToken = async function (value) {
  AsyncStorage.setItem(ACCESS_TOKEN_KEY, `Bearer ${value}`);
};

export const getAccessToken = async function () {
  let accessToken = '';
  let token = await AsyncStorage.getItem(ACCESS_TOKEN_KEY);
  if (token !== null) accessToken = token;
  return accessToken;
};

export const clearAsync = async function () {
  AsyncStorage.clear();
};

export const setCart = async function (value) {
  AsyncStorage.setItem(CART_KEY, JSON.stringify(value));
};
export const setFCM = async function (value) {
  AsyncStorage.setItem(FCM_KEY, JSON.stringify(value));
};
export const getFCM = async function () {
  return await AsyncStorage.getItem(FCM_KEY);
};

export const getCart = async function () {
  return await AsyncStorage.getItem(CART_KEY);
};

export const getCity = async function () {
  return await AsyncStorage.getItem(CITY);
};

export const clearCart = async function () {
  await AsyncStorage.removeItem(CART_KEY);
};

export const setRecentSearch = async function (value) {
  AsyncStorage.setItem(RECENT_SEARCH_KEY, JSON.stringify(value));
};

export const getRecentSearch = async function () {
  return await AsyncStorage.getItem(RECENT_SEARCH_KEY);
};

export const setSettings = async function (value) {
  AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(value));
};

export const getSettings = async function () {
  return await AsyncStorage.getItem(SETTINGS_KEY);
};

export const clearFCMRefresh = async function () {
  await AsyncStorage.removeItem(REFRESHFCMCOUNT);
};
