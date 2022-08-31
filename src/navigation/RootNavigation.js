import React, {useEffect, useState} from 'react';

import {createStackNavigator} from '@react-navigation/stack';

import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import LaunchScreen from '../components/LaunchScreen/LaunchScreen';
import Walkthrough1 from '../components/intro/Walkthrough1';
import SignIn from '../components/signin';
import VerifyOTP from '../components/verifyOtp';
import SelectSociety from '../components/selectSociety';
import SelectCommunity from '../components/selectCommunity';

import SelectLocation from '../components/selectLocation';
import SignUp from '../components/signup/signupView/signUp';
import SignUpLogin from '../components/signup';
import Home from '../components/home';
import Essentials from '../components/essentials/essentials';
import Qr from '../components/qr';
import Search from '../components/search';
import SearchProductList from '../components/productList/searchProductList';
import ViewAll from '../components/productList/viewAll';
import EssentialsStackNavigator from '../components/essentials/Navigator';
import FruitsVegetables from '../components/essentials/fruitsVegetable';
import Grocery from '../components/grocery';
import ProductList from '../components/productList';
import Services from '../components/services';
import ServiceList from '../components/servicesList';
import ServiceDetail from '../components/serviceDetail';
import MedicineDeLivery from '../components/medicineDelivery';
import Cart from '../components/cart';
import CouponCode from '../components/couponCode';
import OrderSuccess from '../components/orderSuccess';
import PaymentFail from '../components/paymentFail';
import Profile from '../components/profile';
import EditUser from '../components/editUser';
import OldServiceOrders from '../components/services/OldServices';
import Orders from '../components/orders';
import ReferScreen from '../components/refer';
import HelpCenter from '../components/helpCenter';
import NeedHelp from '../components/needHelp';
import Faq from '../components/FAQ';
import Events from '../components/events';
import EventDetails from '../components/eventDetail';
import TowerFlatSelection from '../components/shared/components/towerFlat';
import SectionScreen from '../components/sectionScreen';
import Payment from '../components/paymnet';
import EventSlotSelection from '../components/eventSlotSelection';
import EventPayment from '../components/eventPayment';
import MoveInOut from '../components/moveInOut';
import ForgotPassword from '../components/forgotPass';
import ServiceSection from '../components/serviceSection';
import MarketPlace from '../components/marketPlace';
import ServiceSearch from '../components/serviceSearch';
import AboutUs from '../components/aboutUs';
import Wallet from '../components/wallet';
import LiveCart from '../components/livecart';

// Screens
import ScanQRScreen from '../components/screens/ScanQRScreen';

// AppContext
import AppContext from '../components/contexts/AppContext';

import {
  NUNITO_SANS_BOLD,
  NUNITO_SANS,
  SF_PRO_DISPLAY,
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY_MEDIUM,
} from '../components/shared/AppTheme';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {Text, Platform} from 'react-native';
import {OtherCommumity, isNonRetail} from '../components/shared';
import {getUser} from '../utilities/AppStorage';

const Stack = createStackNavigator();

const Tab = createBottomTabNavigator();
var platform = Platform.OS;
var height = platform == 'ios' ? 100 : 75;

function tabNavigation() {
  if (global.isNonRetail) {
    if (global.isNiflr) {
      // Nifler
      return (
        <Tab.Navigator
          initialRouteName="Home"
          lazy={true}
          tabBarOptions={{
            activeTintColor: '#4CAD90',
            inactiveTintColor: '#A5A5A5',
            style: {height: height},
          }}>
          <Tab.Screen
            name="Services"
            component={ServicesStackNavgation}
            options={{
              tabBarLabel: 'Services',
              tabBarIcon: ({color, size, focused}) =>
                focused ? (
                  <MaterialCommunityIcons
                    style={{marginTop: 4, textAlignVertical: 'center'}}
                    name="toolbox"
                    color={color}
                    size={24}
                  />
                ) : (
                  <MaterialCommunityIcons
                    style={{marginTop: 4, textAlignVertical: 'center'}}
                    name="toolbox-outline"
                    color={color}
                    size={24}
                  />
                ),
              tabBarLabel: ({color, size, focused}) => (
                <Text
                  style={{
                    color: color,
                    fontSize: 12,
                    textAlignVertical: 'center',
                    marginBottom: 28,
                    fontWeight: focused ? '800' : '700',
                  }}
                  fontType={
                    focused ? SF_PRO_DISPLAY_BOLD : SF_PRO_DISPLAY_MEDIUM
                  }>
                  Services
                </Text>
              ),
            }}
          />
          <Tab.Screen
            name="DM 24x7"
            component={QRStackNavgation}
            options={{
              tabBarLabel: 'QR Scan',
              tabBarIcon: ({color, size, focused}) =>
                focused ? (
                  <MaterialCommunityIcons
                    style={{marginTop: 4, textAlignVertical: 'center'}}
                    name="qrcode-scan"
                    color={color}
                    size={24}
                  />
                ) : (
                  <MaterialCommunityIcons
                    style={{marginTop: 4, textAlignVertical: 'center'}}
                    name="qrcode"
                    color={color}
                    size={24}
                  />
                ),
              tabBarLabel: ({color, size, focused}) => (
                <Text
                  style={{
                    color: color,
                    fontSize: 12,
                    textAlignVertical: 'center',
                    marginBottom: 28,
                    fontWeight: focused ? '800' : '700',
                  }}
                  fontType={
                    focused ? SF_PRO_DISPLAY_BOLD : SF_PRO_DISPLAY_MEDIUM
                  }>
                  DM 24x7
                </Text>
              ),
            }}
          />

          <Tab.Screen
            name="Profile"
            component={Profile}
            options={{
              tabBarLabel: 'Profile',
              tabBarIcon: ({color, size, focused}) =>
                focused ? (
                  <MaterialCommunityIcons
                    style={{marginTop: 4, textAlignVertical: 'center'}}
                    name="account"
                    color={color}
                    size={24}
                  />
                ) : (
                  <MaterialCommunityIcons
                    style={{marginTop: 4, textAlignVertical: 'center'}}
                    name="account-outline"
                    color={color}
                    size={24}
                  />
                ),
              tabBarLabel: ({color, size, focused}) => (
                <Text
                  style={{
                    color: color,
                    fontSize: 12,
                    textAlignVertical: 'center',
                    marginBottom: 28,
                    fontWeight: focused ? '800' : '700',
                  }}
                  fontType={
                    focused ? SF_PRO_DISPLAY_BOLD : SF_PRO_DISPLAY_MEDIUM
                  }>
                  Profile
                </Text>
              ),
            }}
          />
        </Tab.Navigator>
      );
    }
    // Non nifler
    else {
      return (
        <Tab.Navigator
          initialRouteName="Home"
          lazy={true}
          tabBarOptions={{
            activeTintColor: '#4CAD90',
            inactiveTintColor: '#A5A5A5',
            style: {height: height},
          }}>
          <Tab.Screen
            name="Services"
            component={ServicesStackNavgation}
            options={{
              tabBarLabel: 'Services',
              tabBarIcon: ({color, size, focused}) =>
                focused ? (
                  <MaterialCommunityIcons
                    style={{marginTop: 4, textAlignVertical: 'center'}}
                    name="toolbox"
                    color={color}
                    size={24}
                  />
                ) : (
                  <MaterialCommunityIcons
                    style={{marginTop: 4, textAlignVertical: 'center'}}
                    name="toolbox-outline"
                    color={color}
                    size={24}
                  />
                ),
              tabBarLabel: ({color, size, focused}) => (
                <Text
                  style={{
                    color: color,
                    fontSize: 12,
                    textAlignVertical: 'center',
                    marginBottom: 28,
                    fontWeight: focused ? '800' : '700',
                  }}
                  fontType={
                    focused ? SF_PRO_DISPLAY_BOLD : SF_PRO_DISPLAY_MEDIUM
                  }>
                  Services
                </Text>
              ),
            }}
          />
          <Tab.Screen
            name="Events"
            component={Events}
            options={{
              tabBarLabel: 'Events',
              tabBarIcon: ({color, size, focused}) =>
                focused ? (
                  <MaterialCommunityIcons
                    style={{marginTop: 4, textAlignVertical: 'center'}}
                    name="ticket-confirmation"
                    color={color}
                    size={24}
                  />
                ) : (
                  <MaterialCommunityIcons
                    style={{marginTop: 4, textAlignVertical: 'center'}}
                    name="ticket-confirmation-outline"
                    color={color}
                    size={24}
                  />
                ),
              tabBarLabel: ({color, size, focused}) => (
                <Text
                  style={{
                    color: color,
                    fontSize: 12,
                    textAlignVertical: 'center',
                    marginBottom: 28,
                    fontWeight: focused ? '800' : '700',
                  }}
                  fontType={
                    focused ? SF_PRO_DISPLAY_BOLD : SF_PRO_DISPLAY_MEDIUM
                  }>
                  Events
                </Text>
              ),
            }}
          />
          <Tab.Screen
            name="Profile"
            component={Profile}
            options={{
              tabBarLabel: 'Profile',
              tabBarIcon: ({color, size, focused}) =>
                focused ? (
                  <MaterialCommunityIcons
                    style={{marginTop: 4, textAlignVertical: 'center'}}
                    name="account"
                    color={color}
                    size={24}
                  />
                ) : (
                  <MaterialCommunityIcons
                    style={{marginTop: 4, textAlignVertical: 'center'}}
                    name="account-outline"
                    color={color}
                    size={24}
                  />
                ),
              tabBarLabel: ({color, size, focused}) => (
                <Text
                  style={{
                    color: color,
                    fontSize: 12,
                    textAlignVertical: 'center',
                    marginBottom: 28,
                    fontWeight: focused ? '800' : '700',
                  }}
                  fontType={
                    focused ? SF_PRO_DISPLAY_BOLD : SF_PRO_DISPLAY_MEDIUM
                  }>
                  Profile
                </Text>
              ),
            }}
          />
        </Tab.Navigator>
      );
    }
  }

  // All
  else {
    return (
      <Tab.Navigator
        initialRouteName="Home"
        lazy={true}
        tabBarOptions={{
          activeTintColor: '#4CAD90',
          unmountOnBlur: true,
          inactiveTintColor: '#A5A5A5',
          style: {justifyContent: 'center', alignItems: 'center'},
        }}>
        <Tab.Screen
          name="Home"
          component={HomeStackNavigation}
          options={{
            tabBarLabel: 'Home',
            unmountOnBlur: true,
            tabStyle: {
              justifyContent: 'center',
              alignItems: 'center',
              textAlignVertical: 'center',
            },
            tabBarIcon: ({color, size, focused}) =>
              focused ? (
                <MaterialCommunityIcons
                  style={{
                    marginTop: 4,
                    textAlign: 'center',
                    alignSelf: 'center',
                  }}
                  name="home"
                  color={color}
                  size={24}
                />
              ) : (
                <MaterialCommunityIcons
                  style={{
                    marginTop: 4,
                    textAlign: 'center',
                    alignSelf: 'center',
                  }}
                  name="home-outline"
                  color={color}
                  size={24}
                />
              ),
            tabBarLabel: ({color, size, focused}) => (
              <Text
                style={{
                  color: color,
                  fontSize: 12,
                  textAlign: 'center',
                  alignSelf: 'center',
                  paddingVertical: 5,
                  fontWeight: focused ? '800' : '700',
                }}
                fontType={
                  focused ? SF_PRO_DISPLAY_BOLD : SF_PRO_DISPLAY_MEDIUM
                }>
                Home
              </Text>
            ),
          }}
        />
        <Tab.Screen
          name="Essentials"
          component={EssentialsStackNavigator}
          options={{
            tabBarLabel: 'Essentials',
            unmountOnBlur: true,
            tabBarIcon: ({color, size, focused}) =>
              focused ? (
                <MaterialCommunityIcons
                  style={{marginTop: 4, textAlignVertical: 'center'}}
                  name="shopping"
                  color={color}
                  size={24}
                />
              ) : (
                <MaterialCommunityIcons
                  style={{marginTop: 4, textAlignVertical: 'center'}}
                  name="shopping-outline"
                  color={color}
                  size={24}
                />
              ),
            tabBarLabel: ({color, size, focused}) => (
              <Text
                style={{
                  color: color,
                  fontSize: 12,
                  textAlignVertical: 'center',
                  paddingVertical: 5,
                  fontWeight: focused ? '800' : '700',
                }}
                fontType={
                  focused ? SF_PRO_DISPLAY_BOLD : SF_PRO_DISPLAY_MEDIUM
                }>
                Essentials
              </Text>
            ),
          }}
        />

        <Tab.Screen
          name="Services"
          component={ServicesStackNavgation}
          options={{
            tabBarLabel: 'Services',
            unmountOnBlur: true,
            tabBarIcon: ({color, size, focused}) =>
              focused ? (
                <MaterialCommunityIcons
                  style={{marginTop: 4, textAlignVertical: 'center'}}
                  name="toolbox"
                  color={color}
                  size={24}
                />
              ) : (
                <MaterialCommunityIcons
                  style={{marginTop: 4, textAlignVertical: 'center'}}
                  name="toolbox-outline"
                  color={color}
                  size={24}
                />
              ),
            tabBarLabel: ({color, size, focused}) => (
              <Text
                style={{
                  color: color,
                  fontSize: 12,
                  textAlignVertical: 'center',
                  paddingVertical: 5,
                  fontWeight: focused ? '800' : '700',
                }}
                fontType={
                  focused ? SF_PRO_DISPLAY_BOLD : SF_PRO_DISPLAY_MEDIUM
                }>
                Services
              </Text>
            ),
          }}
        />
        <Tab.Screen
          name="Events"
          component={Events}
          options={{
            tabBarLabel: 'Events',
            unmountOnBlur: true,
            tabBarIcon: ({color, size, focused}) =>
              focused ? (
                <MaterialCommunityIcons
                  style={{marginTop: 4, textAlignVertical: 'center'}}
                  name="ticket-confirmation"
                  color={color}
                  size={24}
                />
              ) : (
                <MaterialCommunityIcons
                  style={{marginTop: 4, textAlignVertical: 'center'}}
                  name="ticket-confirmation-outline"
                  color={color}
                  size={24}
                />
              ),
            tabBarLabel: ({color, size, focused}) => (
              <Text
                style={{
                  color: color,
                  fontSize: 12,
                  textAlignVertical: 'center',
                  paddingVertical: 5,
                  fontWeight: focused ? '800' : '700',
                }}
                fontType={
                  focused ? SF_PRO_DISPLAY_BOLD : SF_PRO_DISPLAY_MEDIUM
                }>
                Events
              </Text>
            ),
          }}
        />
        <Tab.Screen
          name="Profile"
          component={ProfileStackNavgation}
          options={{
            tabBarLabel: 'Profile',
            unmountOnBlur: true,
            tabBarIcon: ({color, size, focused}) =>
              focused ? (
                <MaterialCommunityIcons
                  style={{marginTop: 4, textAlignVertical: 'center'}}
                  name="account"
                  color={color}
                  size={24}
                />
              ) : (
                <MaterialCommunityIcons
                  style={{marginTop: 4, textAlignVertical: 'center'}}
                  name="account-outline"
                  color={color}
                  size={24}
                />
              ),
            tabBarLabel: ({color, size, focused}) => (
              <Text
                style={{
                  color: color,
                  fontSize: 12,
                  textAlignVertical: 'center',
                  paddingVertical: 5,
                  fontWeight: focused ? '800' : '700',
                }}
                fontType={
                  focused ? SF_PRO_DISPLAY_BOLD : SF_PRO_DISPLAY_MEDIUM
                }>
                Profile
              </Text>
            ),
          }}
        />
      </Tab.Navigator>
    );
  }
}

function tabOtherCommunityNavigation() {
  if (global.isNiflr) {
    return (
      <Tab.Navigator
        initialRouteName="Home"
        lazy={true}
        tabBarOptions={{
          activeTintColor: '#4CAD90',
          inactiveTintColor: '#A5A5A5',
          style: {height: height},
        }}>
        <Tab.Screen
          name="Services"
          component={ServicesStackNavgation}
          options={{
            tabBarLabel: 'Services',
            tabBarIcon: ({color, size, focused}) =>
              focused ? (
                <MaterialCommunityIcons
                  style={{marginTop: 4, textAlignVertical: 'center'}}
                  name="toolbox"
                  color={color}
                  size={24}
                />
              ) : (
                <MaterialCommunityIcons
                  style={{marginTop: 4, textAlignVertical: 'center'}}
                  name="toolbox-outline"
                  color={color}
                  size={24}
                />
              ),
            tabBarLabel: ({color, size, focused}) => (
              <Text
                style={{
                  color: color,
                  fontSize: 12,
                  textAlignVertical: 'center',
                  marginBottom: 28,
                  fontWeight: focused ? '800' : '700',
                }}
                fontType={
                  focused ? SF_PRO_DISPLAY_BOLD : SF_PRO_DISPLAY_MEDIUM
                }>
                Services
              </Text>
            ),
          }}
        />
        <Tab.Screen
          name="DM 24x7"
          component={QRStackNavgation}
          options={{
            tabBarLabel: 'QR Scan',
            tabBarIcon: ({color, size, focused}) =>
              focused ? (
                <MaterialCommunityIcons
                  style={{marginTop: 4, textAlignVertical: 'center'}}
                  name="qrcode-scan"
                  color={color}
                  size={24}
                />
              ) : (
                <MaterialCommunityIcons
                  style={{marginTop: 4, textAlignVertical: 'center'}}
                  name="qrcode"
                  color={color}
                  size={24}
                />
              ),
            tabBarLabel: ({color, size, focused}) => (
              <Text
                style={{
                  color: color,
                  fontSize: 12,
                  textAlignVertical: 'center',
                  marginBottom: 28,
                  fontWeight: focused ? '800' : '700',
                }}
                fontType={
                  focused ? SF_PRO_DISPLAY_BOLD : SF_PRO_DISPLAY_MEDIUM
                }>
                DM 24x7
              </Text>
            ),
          }}
        />

        <Tab.Screen
          name="Profile"
          component={Profile}
          options={{
            tabBarLabel: 'Profile',
            tabBarIcon: ({color, size, focused}) =>
              focused ? (
                <MaterialCommunityIcons
                  style={{marginTop: 4, textAlignVertical: 'center'}}
                  name="account"
                  color={color}
                  size={24}
                />
              ) : (
                <MaterialCommunityIcons
                  style={{marginTop: 4, textAlignVertical: 'center'}}
                  name="account-outline"
                  color={color}
                  size={24}
                />
              ),
            tabBarLabel: ({color, size, focused}) => (
              <Text
                style={{
                  color: color,
                  fontSize: 12,
                  textAlignVertical: 'center',
                  marginBottom: 28,
                  fontWeight: focused ? '800' : '700',
                }}
                fontType={
                  focused ? SF_PRO_DISPLAY_BOLD : SF_PRO_DISPLAY_MEDIUM
                }>
                Profile
              </Text>
            ),
          }}
        />
      </Tab.Navigator>
    );
  } else {
    return (
      <Tab.Navigator
        initialRouteName="Home"
        lazy={true}
        tabBarOptions={{
          activeTintColor: '#4CAD90',
          inactiveTintColor: '#A5A5A5',
          style: {height: height},
        }}>
        <Tab.Screen
          name="Services"
          component={ServicesStackNavgation}
          options={{
            tabBarLabel: 'Services',
            tabBarIcon: ({color, size, focused}) =>
              focused ? (
                <MaterialCommunityIcons
                  style={{marginTop: 4, textAlignVertical: 'center'}}
                  name="toolbox"
                  color={color}
                  size={24}
                />
              ) : (
                <MaterialCommunityIcons
                  style={{marginTop: 4, textAlignVertical: 'center'}}
                  name="toolbox-outline"
                  color={color}
                  size={24}
                />
              ),
            tabBarLabel: ({color, size, focused}) => (
              <Text
                style={{
                  color: color,
                  fontSize: 12,
                  textAlignVertical: 'center',
                  marginBottom: 28,
                  fontWeight: focused ? '800' : '700',
                }}
                fontType={
                  focused ? SF_PRO_DISPLAY_BOLD : SF_PRO_DISPLAY_MEDIUM
                }>
                Services
              </Text>
            ),
          }}
        />
        <Tab.Screen
          name="Events"
          component={Events}
          options={{
            tabBarLabel: 'Events',
            tabBarIcon: ({color, size, focused}) =>
              focused ? (
                <MaterialCommunityIcons
                  style={{marginTop: 4, textAlignVertical: 'center'}}
                  name="ticket-confirmation"
                  color={color}
                  size={24}
                />
              ) : (
                <MaterialCommunityIcons
                  style={{marginTop: 4, textAlignVertical: 'center'}}
                  name="ticket-confirmation-outline"
                  color={color}
                  size={24}
                />
              ),
            tabBarLabel: ({color, size, focused}) => (
              <Text
                style={{
                  color: color,
                  fontSize: 12,
                  textAlignVertical: 'center',
                  marginBottom: 28,
                  fontWeight: focused ? '800' : '700',
                }}
                fontType={
                  focused ? SF_PRO_DISPLAY_BOLD : SF_PRO_DISPLAY_MEDIUM
                }>
                Events
              </Text>
            ),
          }}
        />
        <Tab.Screen
          name="Profile"
          component={Profile}
          options={{
            tabBarLabel: 'Profile',
            tabBarIcon: ({color, size, focused}) =>
              focused ? (
                <MaterialCommunityIcons
                  style={{marginTop: 4, textAlignVertical: 'center'}}
                  name="account"
                  color={color}
                  size={24}
                />
              ) : (
                <MaterialCommunityIcons
                  style={{marginTop: 4, textAlignVertical: 'center'}}
                  name="account-outline"
                  color={color}
                  size={24}
                />
              ),
            tabBarLabel: ({color, size, focused}) => (
              <Text
                style={{
                  color: color,
                  fontSize: 12,
                  textAlignVertical: 'center',
                  marginBottom: 28,
                  fontWeight: focused ? '800' : '700',
                }}
                fontType={
                  focused ? SF_PRO_DISPLAY_BOLD : SF_PRO_DISPLAY_MEDIUM
                }>
                Profile
              </Text>
            ),
          }}
        />
      </Tab.Navigator>
    );
  }
}

function RootNavigation() {
  const [currentUser, setCurrentUser] = useState({});

  useEffect(() => {
    getUser().then((dbUser) => {
      setCurrentUser(JSON.parse(dbUser));
    });
  }, []);

  return (
    <AppContext.Provider value={{currentUser}}>
      <Stack.Navigator
        initialRouteName="LaunchScreen" // "SelectCommunity" SelectSociety  LaunchScreen//// tabNavigation
        headerMode="none">
        <Stack.Screen name="LaunchScreen" component={LaunchScreen} />
        <Stack.Screen name="Walkthrough1" component={Walkthrough1} />
        <Stack.Screen name="SignIn" component={SignIn} />
        <Stack.Screen name="VerifyOTP" component={VerifyOTP} />
        <Stack.Screen name="SelectSociety" component={SelectSociety} />
        <Stack.Screen name="SelectCommunity" component={SelectCommunity} />
        <Stack.Screen name="SelectLocation" component={SelectLocation} />
        <Stack.Screen name="SignUpLogin" component={SignUpLogin} />
        <Stack.Screen name="SignUp" component={SignUp} />
        <Stack.Screen
          name="Home"
          component={
            global.isNonRetail ? tabOtherCommunityNavigation : tabNavigation
          }
        />
        <Stack.Screen name="Qr" component={Qr} />
        <Stack.Screen name="Wallet" component={Wallet} />
        <Stack.Screen name="Search" component={Search} />
        <Stack.Screen name="SearchProductList" component={SearchProductList} />
        <Stack.Screen name="ViewAll" component={ViewAll} />
        <Stack.Screen
          name="HomeFruitsVegetables"
          component={FruitsVegetables}
        />
        <Stack.Screen name="MarketPlace" component={MarketPlace} />
        {/* <Stack.Screen name="Grocery" component={Grocery}/> */}
        <Stack.Screen name="ProductList" component={ProductList} />
        <Stack.Screen name="MedicineDeLivery" component={MedicineDeLivery} />
        <Stack.Screen name="Cart" component={Cart} />
        <Stack.Screen name="CouponCode" component={CouponCode} />
        <Stack.Screen name="OrderSuccess" component={OrderSuccess} />
        <Stack.Screen name="PaymentFail" component={PaymentFail} />
        <Stack.Screen name="EditUser" component={EditUser} />
        <Stack.Screen name="Orders" component={Orders} />
        <Stack.Screen name="ReferScreen" component={ReferScreen} />
        <Stack.Screen name="HelpCenter" component={HelpCenter} />
        <Stack.Screen name="OldServiceOrders" component={OldServiceOrders} />
        <Stack.Screen name="NeedHelp" component={NeedHelp} />
        <Stack.Screen name="Faq" component={Faq} />
        <Stack.Screen name="EventDetails" component={EventDetails} />
        <Stack.Screen
          name="TowerFlatSelection"
          component={TowerFlatSelection}
        />
        <Stack.Screen name="ServiceList" component={ServiceList} />
        <Stack.Screen name="SectionScreen" component={SectionScreen} />
        <Stack.Screen name="Payment" component={Payment} />
        <Stack.Screen
          name="EventSlotSelection"
          component={EventSlotSelection}
        />
        <Stack.Screen name="EventPayment" component={EventPayment} />
        <Stack.Screen name="MoveInOut" component={MoveInOut} />
        <Stack.Screen name="AboutUs" component={AboutUs} />
        <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
        <Stack.Screen name="ServiceSection" component={ServiceSection} />
        <Stack.Screen name="ServiceDetail" component={ServiceDetail} />
        <Stack.Screen name="ServiceSearch" component={ServiceSearch} />
        <Stack.Screen name="LiveCart" component={LiveCart} />
        <Stack.Screen name="ScanQR" component={ScanQRScreen} />
      </Stack.Navigator>
    </AppContext.Provider>
  );
}

function HomeStackNavigation() {
  return (
    <Stack.Navigator initialRouteName="Home" headerMode="none">
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="Grocery" component={Grocery} />
      {/* <Stack.Screen name='Services' component={ServicesStackNavgation} /> */}
      {/* <Stack.Screen name='Essentials' component={Essentials} /> */}
      <Stack.Screen name="HomeFruitsVegetables" component={FruitsVegetables} />
      <Stack.Screen name="MarketPlace" component={MarketPlace} />
    </Stack.Navigator>
  );
}

function ServicesStackNavgation() {
  return (
    <Stack.Navigator initialRouteName="Services" headerMode="none">
      <Stack.Screen name="Services" component={Services} />
      <Stack.Screen name="ServiceList" component={ServiceList} />
      {/* <Stack.Screen name='Essentials' component={Essentials} /> */}
    </Stack.Navigator>
  );
}
function QRStackNavgation() {
  return (
    <Stack.Navigator initialRouteName="ScanQR" headerMode="none">
      <Stack.Screen name="ScanQR" component={ScanQRScreen} />
      {/* <Stack.Screen name='ServiceList' component={ServiceList} /> */}
      {/* <Stack.Screen name='Essentials' component={Essentials} /> */}
    </Stack.Navigator>
  );
}
function ProfileStackNavgation() {
  return (
    <Stack.Navigator initialRouteName="Profile" headerMode="none">
      <Stack.Screen name="Profile" component={Profile} />
      <Stack.Screen name="EditUser" component={EditUser} />
      <Stack.Screen name="Wallet" component={Wallet} />
    </Stack.Navigator>
  );
}
export default RootNavigation;
