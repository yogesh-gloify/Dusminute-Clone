import analytics from '@react-native-firebase/analytics';
import Config from 'react-native-config';

export const SERVICE = 'service';
export const GROCERY = 'grocery';
export const CART_CHANGE = 'cartChange';
export const DIRECT_CHECKOUT = 'directCheckout';
export const OTHER_COMMUNITY_SELECT = 'otherCommunity';
export const ON_COMMUNITY_UPDATE = 'OnCommunityUpdate';
export const COMMUNITY_CHANGE = 'communityChange';
export const SUB_PRODUCT_CHANGED = 'subProductChanged';

// export const RAZORPAY_KEY = 'rzp_test_voMJUqe57ZpZjL';
// // export const RAZORPAY_KEY = 'rzp_live_xGTZB7KyokDHdV';
// export const SIMEPL_MERCHANT_ID = '3a7b51041c7ed3644df8764ff2bd2ace';

export const RAZORPAY_KEY = Config.RAZORPAY_KEY;
export const SIMEPL_MERCHANT_ID = Config.SIMEPL_MERCHANT_ID;

export const DDMMYYYY = 'DD/MM/YYYY';
export const DD_MMM_YYYY = 'DD MMM YYYY';
export const YYYY_MM_DD = 'YYYY-MM-DD';

export const TCLINK = 'https://www.dusminute.com/terms';
export const RECOMMENDATIONS = 'Recommendations';
export const POPULARINYOURSOCIETY = 'Popular in your society';
export const VENDORPRODUCTS = 'Popular in vendors';

export const sectionLocation = {
  retailHomepage: 'Retail Homepage',
  serviceHomepage: 'Service Homepage',
};

export const sectionTitle = {
  bookService: 'Book a Service',
  bookHouseService: 'Book a house service',
  recommendations: 'Recommendations',
  subscriptions: 'Subscriptions',
  popularInYourSociety: 'Popular in your society',
  gotoProducts: 'Your Go-To Items',
};

export const PaymentType = {
  cod: 'cod',
  online: 'online',
  card: 'card',
  netbanking: 'netbanking',
  upi: 'upi',
  wallet: 'wallet',
  paylater: 'paylater',
};

export const orderType = {
  oneTime: {
    key: 'oneTime',
    title: 'One time',
  },
};

export const bannerType = {
  homepage: 'homepage',
  essentials: 'essentials',
  events: 'events',
  services: 'services',
};

export const LeftActionType = {
  back: 'Back',
  close: 'Close',
  none: 'None',
  location: 'Location',
};

export const RightActionType = {
  search: 'Search',
  qr: 'QR',
  close: 'close',
  delete: 'delete',
  none: 'None',
  setVacation: 'setVacation',
};

export const IconType = {
  fontAwsome: 'fontAwsome',
  materialIcons: 'materialIcons',
  materialCommunityIcons: 'materialCommunityIcons',
  simpleLineIcons: 'simpleLineIcons',
  antDesign: 'AntDesign',
};

export const ANALYTICS = {
  LaunchScreen: 'LaunchScreen',
  Walkthrough: 'Walkthrough',
  SignIn: 'SignIn',
  VerifyOTP: 'VerifyOTP',
  SelectSociety: 'SelectSociety',
  SelectCommunity: 'SelectCommunity',
  SignUp: 'SignUp',
  Home: 'Home',
  Essentials: 'Essentials',
  Services: 'Services',
  ServiceList: 'ServiceList',
  Events: 'Events',
  Profile: 'Profile',
  EditProfile: 'EditProfile',
  FruitsVegetables: 'FruitsVegetables',
  Grocery: 'Grocery',
  QRCode: 'QRCode',
  MedicineDelivery: 'MedicineDelivery',
  Cart: 'Cart',
  CouponCodeList: 'CouponCodeList',
  OrderList: 'OrderList',
  Refer: 'Refer',
  HelpCenter: 'HelpCenter',
  SelectFlat: 'SelectFlat',
  SelectTower: 'SelectTower',
  Payment: 'Payment',
  EventRegister: 'EventRegister',
  MoveInMoveOut: 'MoveInMoveOut',
  ViewAll: 'ViewAll',
  CustomCHECKKK: 'customCHECKKK',
};

export const validateEmail = (email) => {
  let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  if (reg.test(email) === false) {
    return false;
  } else {
    return true;
  }
};

export const validateBlank = (value) => {
  if (value === '') {
    return false;
  } else if (value === null) {
    return false;
  } else if (value === undefined) {
    return false;
  } else {
    return true;
  }
};

// export const calculateDicount = (price, priceDiscount) => {
//   return fromatDiscount((priceDiscount / price) * 100);
// };

export const calculateDicount = (price, priceDiscount) => {
  return fromatDiscount(((price - priceDiscount) / price) * 100);
};

export const fromatDiscount = (dicount) => {
  return Math.round(dicount); //Number(dicount).toFixed(2)
};

export const formatMobile = (mobile) => {
  var cleaned = ('' + mobile).replace(/\D/g, '');
  var match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    return '(' + match[1] + ')' + match[2] + '-' + match[3];
  }
  return null;
};

export const convertKg = (unit) => {
  console.log('CONVERTEDTOKGP', unit);
  var unitCon = unit.split(' ');
  if (typeof unitCon[1] !== 'undefined')
    return unitCon[1].toLocaleLowerCase() == 'g'
      ? unitCon[0] / 1000
      : unitCon[0];
  else unitCon[0];
};

// log anaylytics event
export const logEvent = async (name, className) => {
  await analytics().logScreenView({
    screen_name: name, // name
    screen_class: className, // parent
  });
};

export const convertGKG = (qty) => {
  return qty < 1 ? `${qty * 1000} G` : `${qty} KG`;
};

export const priceFormat = (price) => {
  return Math.round(price * 100) / 100; //price;
};

export const OtherCommumity = 'Other Community';
export const isNonRetail = false;
export const isNiflr = false;

export const serviceType = {
  homeServices: 'home services',
  personalService: 'personal services',
};

export const PopularServices = [
  {
    id: '606d74d3fcdd4d7bf5cad6b6',
    title: 'Sofa carpet cleaning',
  },
  {
    id: '606d74d3fcdd4d7bf5cad6b5',
    title: 'Cockroach control',
  },
  {
    id: '605333dc6bfbee42cf1a4914',
    title: 'TV wall mounting',
  },
  {
    id: '605333dc6bfbee42cf1a48da',
    title: 'General plumbing work',
  },
];
