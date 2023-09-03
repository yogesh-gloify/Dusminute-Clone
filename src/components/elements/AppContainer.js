import React, {useEffect, useState, useContext} from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import SplashScreen from 'react-native-splash-screen';
import {DeviceEventEmitter, Alert, Linking, Platform} from 'react-native';

import MainTabs from '../navigations/MainTabs';
import LaunchScreen from '../LaunchScreen/LaunchScreen';
import Walkthrough1 from '../intro/Walkthrough1';
import SignIn from '../signin';
import VerifyOTP from '../verifyOtp';
import SelectSociety from '../selectSociety';

import SelectLocation from '../selectLocation';
import SelectCommunity from '../selectCommunity';
import SignUp from '../signup/signupView/signUp';
import SignUpLogin from '../signup';
import Qr from '../qr';
import Grocery from '../grocery';
import Search from '../search';
import SearchProductList from '../productList/searchProductList';
import ViewAll from '../productList/viewAll';
import FruitsVegetables from '../essentials/fruitsVegetable';
import ProductList from '../productList';
import ServiceList from '../servicesList';
import ServiceDetail from '../serviceDetail';
import MedicineDeLivery from '../medicineDelivery';
import Cart from '../cart';
import CouponCode from '../couponCode';
import OrderSuccess from '../orderSuccess';
import PaymentFail from '../paymentFail';
import EditUser from '../editUser';
import ClaimLoyalty from '../editUser/ClaimLoyalty';
import OldServiceOrders from '../services/OldServices';
import Orders from '../orders';
import ReferScreen from '../refer';
import HelpCenter from '../helpCenter';
import NeedHelp from '../needHelp';
import Faq from '../FAQ';
import Events from '../events';
import EventDetails from '../eventDetail';
import TowerFlatSelection from '../shared/components/towerFlat';
import SectionScreen from '../sectionScreen';
import Payment from '../paymnet';
import EventSlotSelection from '../eventSlotSelection';
import EventPayment from '../eventPayment';
import MoveInOut from '../moveInOut';
import ForgotPassword from '../forgotPass';
import ServiceSection from '../serviceSection';
import MarketPlace from '../marketPlace';
import ServiceSearch from '../serviceSearch';
import AboutUs from '../aboutUs';
import Wallet from '../wallet';
import LoyaltyClaimSubmit from '../wallet/LoyaltyClaimSubmit';
import LiveCart from '../livecart';
import Rewards from './../rewards';
import RewardDetails from './../rewards/rewardDetails';
import Subscription from './../subscription';
import CreateSubscription from './../subscription/CreateSubscription';
import EditSubscription from './../subscription/EditSubscription';
import SubribeOrderSuccess from './../subscription/SubribeOrderSuccess';
import ManageSubscription from './../subscription/ManageSubscription';
import OrderHistory from '../orderHistory/OrderHistory';
import SetVacation from '../orderHistory/SetVacation';
import Ratings from '../ratings';

import Service from '../../utilities/Service';

import {OtherCommumity, isNonRetail, COMMUNITY_CHANGE} from '../shared';
import {getUser} from '../../utilities/AppStorage';

// Screens
import ScanQRScreen from '../screens/ScanQRScreen';
import DMOrderHistoryScreen from '../screens/DmOrderHistoryScreen';

// AppContext
import AppContext from '../contexts/AppContext';
import MySubscriptions from '../subscription/MySubscriptions';

// const AuthStack = createStackNavigator()

// function AuthScreen() {
//   return (
//     <AuthStack.Navigator>
//       <AuthStack.Screen name='Walkthrough1' component={Walkthrough1} />
//       <AuthStack.Screen name='SignIn' component={SignIn} />
//       <AuthStack.Screen name='VerifyOTP' component={VerifyOTP} />
//     </AuthStack.Navigator>
//   )
// }

// const ModalStack = createStackNavigator()

// function ModalScreen() {
//   return (
//     <ModalStack.Navigator mode="modal">
//       <ModalStack.Screen name="App" component={MainTabs} options={{ header: () => null }} />

//     </ModalStack.Navigator>
//   )
// }

const RootStack = createStackNavigator();

function AppContainer() {
  const [currentUser, setCurrentUser] = useState({});
  const [updateModel, setUpdateModel] = useState(false);

  const fetchUserDetails = async () => {
    getUser().then(async (dbUser) => {
      const user = JSON.parse(dbUser);
      if (user) {
        let subStatus = false;

        try {
          await Service.getStatus().then(async (res) => {
            console.log('MAINTABBB', res);
            if (res.success) {
              subStatus = res.data.isSubscribeable;
            }
          });
        } catch (error) {
          subStatus = false;
        }

        user.isSubscribeable = subStatus;

        console.log('APPCONTAINERRRRS', user);
        setCurrentUser(user);
        setUpdateModel(true);
        global.community = user.communityId.name;
        global.isNonRetail = user.communityId.nonRetail;
        global.isNiflr = user.communityId.niflr;
      }
    });
  };

  useEffect(() => {
    SplashScreen.hide();
    DeviceEventEmitter.emit(COMMUNITY_CHANGE);
    fetchUserDetails();
  }, []);

  const updateRedirect = () => {
    const iosLink =
      'https://apps.apple.com/us/app/dusminute-community-commerce/id1448123388';
    const androidLink =
      'https://play.google.com/store/apps/details?id=com.dusminute';
    if (Platform.OS === 'ios') {
      Linking.canOpenURL(iosLink).then(
        (supported) => {
          supported && Linking.openURL(iosLink);
        },
        (err) => console.log(err),
      );
    } else if (Platform.OS === 'android') {
      Linking.canOpenURL(androidLink).then(
        (supported) => {
          supported && Linking.openURL(androidLink);
        },
        (err) => console.log(err),
      );
    }
  };

  const checkUpdate = (currentUser, updateModel) => {
    // const { updateModel } = useContext(AppContext);
    // console.log('WXWXWXW', updateModel);
    if (updateModel) {
      Service.checkAppUpdate({userData: currentUser}).then((response) => {
        console.log('APPUPDATESSSSSSSSXXXX', response);
        if (response.success) {
          Alert.alert(
            'Update',
            'New version of the app is available with improved features & performance',
            [
              {
                text: 'Later',
                onPress: () => setUpdateModel(false),
                style: 'cancel',
              },
              {text: 'Download Now', onPress: () => updateRedirect()},
            ],
          );
        }
      });
    }
  };

  const updateUser = (userDetails) => {
    fetchUserDetails();
  };

  useEffect(() => {
    DeviceEventEmitter.addListener(COMMUNITY_CHANGE, updateUser);

    return DeviceEventEmitter.removeListener(COMMUNITY_CHANGE);
  }, []);

  return (
    <AppContext.Provider value={{currentUser, updateModel}}>
      <RootStack.Navigator initialRouteName="LaunchScreen" headerMode="none">
        {/*isLoggedIn ? (
            <RootStack.Screen name="Auth" component={AuthScreen} />
          ) : (
            <RootStack.Screen name="Modal" component={ModalScreen} />
          )}*/}
        {/* Will Refactor later */}
        {checkUpdate(currentUser, updateModel)}
        {/* REWARDS SCREEN */}

        <RootStack.Screen name="LaunchScreen" component={LaunchScreen} />

        <RootStack.Screen name="Rewards" component={Rewards} />
        <RootStack.Screen name="RewardDetails" component={RewardDetails} />
        <RootStack.Screen name="Subscription" component={Subscription} />
        <RootStack.Screen
          name="CreateSubscription"
          component={CreateSubscription}
        />
        <RootStack.Screen
          name="EditSubscription"
          component={EditSubscription}
        />
        <RootStack.Screen
          name="SubribeOrderSuccess"
          component={SubribeOrderSuccess}
        />

        <RootStack.Screen
          name="ManageSubscription"
          component={ManageSubscription}
        />
        <RootStack.Screen name="OrderHistory" component={OrderHistory} />
        <RootStack.Screen name="SetVacation" component={SetVacation} />
        <RootStack.Screen name="Walkthrough1" component={Walkthrough1} />
        <RootStack.Screen name="SignIn" component={SignIn} />
        <RootStack.Screen name="VerifyOTP" component={VerifyOTP} />
        <RootStack.Screen name="SelectSociety" component={SelectSociety} />
        <RootStack.Screen name="SelectCommunity" component={SelectCommunity} />
        <RootStack.Screen name="SelectLocation" component={SelectLocation} />
        <RootStack.Screen name="SignUpLogin" component={SignUpLogin} />
        <RootStack.Screen name="SignUp" component={SignUp} />
        {/* <RootStack.Screen name='Home' component={global.isNonRetail ? tabOtherCommunityNavigation : tabNavigation} /> */}
        <RootStack.Screen name="Home" component={MainTabs} />
        <RootStack.Screen name="Qr" component={Qr} />
        <RootStack.Screen name="Wallet" component={Wallet} />
        <RootStack.Screen
          name="LoyaltyClaimSubmit"
          component={LoyaltyClaimSubmit}
        />

        <RootStack.Screen name="Search" component={Search} />
        <RootStack.Screen
          name="SearchProductList"
          component={SearchProductList}
        />
        <RootStack.Screen name="ViewAll" component={ViewAll} />
        <RootStack.Screen
          name="HomeFruitsVegetables"
          component={FruitsVegetables}
        />
        <RootStack.Screen name="MarketPlace" component={MarketPlace} />
        <RootStack.Screen name="Grocery" component={Grocery} />
        <RootStack.Screen name="ProductList" component={ProductList} />
        <RootStack.Screen
          name="MedicineDeLivery"
          component={MedicineDeLivery}
        />
        <RootStack.Screen name="Cart" component={Cart} />
        <RootStack.Screen name="CouponCode" component={CouponCode} />
        <RootStack.Screen name="OrderSuccess" component={OrderSuccess} />
        <RootStack.Screen name="PaymentFail" component={PaymentFail} />
        <RootStack.Screen name="EditUser" component={EditUser} />
        <RootStack.Screen name="ClaimLoyalty" component={ClaimLoyalty} />
        <RootStack.Screen name="Orders" component={Orders} />
        <RootStack.Screen name="ReferScreen" component={ReferScreen} />
        <RootStack.Screen name="HelpCenter" component={HelpCenter} />
        <RootStack.Screen
          name="OldServiceOrders"
          component={OldServiceOrders}
        />
        <RootStack.Screen name="NeedHelp" component={NeedHelp} />
        <RootStack.Screen name="Faq" component={Faq} />
        <RootStack.Screen name="EventDetails" component={EventDetails} />
        <RootStack.Screen
          name="TowerFlatSelection"
          component={TowerFlatSelection}
        />
        <RootStack.Screen name="ServiceList" component={ServiceList} />
        <RootStack.Screen name="SectionScreen" component={SectionScreen} />
        <RootStack.Screen name="Payment" component={Payment} />
        <RootStack.Screen
          name="EventSlotSelection"
          component={EventSlotSelection}
        />
        <RootStack.Screen name="EventPayment" component={EventPayment} />
        <RootStack.Screen name="MoveInOut" component={MoveInOut} />
        <RootStack.Screen name="AboutUs" component={AboutUs} />
        <RootStack.Screen name="ForgotPassword" component={ForgotPassword} />
        <RootStack.Screen name="ServiceSection" component={ServiceSection} />
        <RootStack.Screen name="ServiceDetail" component={ServiceDetail} />
        <RootStack.Screen name="ServiceSearch" component={ServiceSearch} />
        <RootStack.Screen name="LiveCart" component={LiveCart} />
        <RootStack.Screen name="ScanQR" component={ScanQRScreen} />
        <RootStack.Screen
          name="DMOrderHistory"
          component={DMOrderHistoryScreen}
        />

        <RootStack.Screen name="Ratings" component={Ratings} />
      </RootStack.Navigator>
    </AppContext.Provider>
  );
}

export default AppContainer;
