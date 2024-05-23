import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createStackNavigator} from '@react-navigation/stack';
import React, {useContext, useEffect} from 'react';
import Service from '../../utilities/Service';
import BottomTabBar from '../bars/BottomTabBar';
import {
  DM_TAB,
  ESSENTIALS_TAB,
  HOME_TAB,
  PROFILE_TAB,
  SERVIES_TAB,
  SUBSCRIPTION_TAB,
} from './constants';

import AppContext from '../contexts/AppContext';
import Essentials from '../essentials/essentials';
import FruitsVegetables from '../essentials/fruitsVegetable';
import Grocery from '../grocery';
import Home from '../home';
import MarketPlace from '../marketPlace';
import ProductList from '../productList';
import Profile from '../profile';
import ScanQRScreen from '../screens/ScanQRScreen';
import Services from '../services';
import ServiceList from '../servicesList';
import Subscriptions from '../subscription/index';

const resetStackOnTabPress = ({navigation, route}) => {};
//   tabPress: (e) => {
//     const state = navigation.dangerouslyGetState();
//     debugger
//     if (state) {
//       // Grab all the tabs that are NOT the one we just pressed
//       const nonTargetTabs = state.routes.filter((r) => r.key !== e.target);

//       nonTargetTabs.forEach((tab) => {
//         // Find the tab we want to reset and grab the key of the nested stack
//         const tabName = tab?.name;
//         const stackKey = tab?.state?.key;

//         if (stackKey && tabName) {
//           // Pass the stack key that we want to reset and use popToTop to reset it
//           navigation.dispatch({
//             ...StackActions.popToTop(),
//             target: stackKey,
//           });
//         }
//       });
//     }
//   },
// });

const HomeTabStack = createStackNavigator();

function HomeTabScreen() {
  return (
    <HomeTabStack.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName="Home">
      <HomeTabStack.Screen name="Home" component={Home} />
      <HomeTabStack.Screen name="Grocery" component={Grocery} />
      {/* <HomeTabStack.Screen name='Services' component={Services} /> */}
      {/* <HomeTabStack.Screen name='Essentials' component={Essentials} /> */}
      <HomeTabStack.Screen
        name="HomeFruitsVegetables"
        component={FruitsVegetables}
      />
      <HomeTabStack.Screen name="MarketPlace" component={MarketPlace} />
    </HomeTabStack.Navigator>
  );
}

const ServiesTabStack = createStackNavigator();

function ServiesTabScreen() {
  return (
    <ServiesTabStack.Navigator screenOptions={{headerShown: false}}>
      <ServiesTabStack.Screen name="Services" component={Services} />
      <ServiesTabStack.Screen name="ServiceList" component={ServiceList} />
    </ServiesTabStack.Navigator>
  );
}

const EssentialsTabStack = createStackNavigator();

function EssentialsTabScreen() {
  return (
    <EssentialsTabStack.Navigator screenOptions={{headerShown: false}}>
      <EssentialsTabStack.Screen name="Grocery" component={Essentials} />
      <EssentialsTabStack.Screen
        name="FruitsVegetables"
        component={FruitsVegetables}
      />
      <EssentialsTabStack.Screen name="ProductList" component={ProductList} />
    </EssentialsTabStack.Navigator>
  );
}

const DmTabStack = createStackNavigator();

function DmTabScreen() {
  return (
    <DmTabStack.Navigator screenOptions={{headerShown: false}}>
      <DmTabStack.Screen name="ScanQR" component={ScanQRScreen} />
    </DmTabStack.Navigator>
  );
}

function SubscribeScreen() {
  return (
    <DmTabStack.Navigator screenOptions={{headerShown: false}}>
      <DmTabStack.Screen name="Subscriptions" component={Subscriptions} />
    </DmTabStack.Navigator>
  );
}
const ProfileTabStack = createStackNavigator();

function ProfileTabScreen() {
  return (
    <ProfileTabStack.Navigator screenOptions={{headerShown: false}}>
      <ProfileTabStack.Screen name="Profile" component={Profile} />
      {/* <ProfileTabStack.Screen name='EditUser' component={EditUser} /> */}
      {/* <ProfileTabStack.Screen name='Wallet' component={Wallet} />  */}
    </ProfileTabStack.Navigator>
  );
}

function TabBar(props) {
  return <BottomTabBar {...props} />;
}

const Tab = createBottomTabNavigator();

const MainTabs = ({route}) => {
  const routeParam = route.params;
  const {currentUser} = useContext(AppContext);
  const isNotRetail = currentUser?.communityId?.nonRetail;
  const isServiceAvailable = currentUser?.isService;
  const isSubscribeable = currentUser?.isSubscribeable;
  const isNiflrUser = currentUser?.communityId?.niflr;
  console.log('====================================');
  console.log('currentUsercurrentUser', currentUser);
  console.log('====================================');
  // getUser(currentUser?._id);
  // const [isSubscribeable, setIsSubscribeable] = useState(
  //   currentUser?.isSubscribeable,
  // );

  useEffect(() => {
    // isSubscribeableStatus();
  }, []);

  async function isSubscribeableStatus() {
    try {
      await Service.getStatus().then(async (res) => {
        console.log('MAINTABBB', res);
        if (res.success) {
          setIsSubscribeable(res.data.isSubscribeable);
        } else {
          setIsSubscribeable(false);
        }
      });
    } catch (error) {
      setIsSubscribeable(false);
    }
  }

  const TAB_SCREENS_MAPPING = Object.assign(
    {
      [HOME_TAB]: HomeTabScreen,
      [SERVIES_TAB]: ServiesTabScreen,
      [ESSENTIALS_TAB]: EssentialsTabScreen,
      [DM_TAB]: DmTabScreen,
      [SUBSCRIPTION_TAB]: SubscribeScreen,
      [PROFILE_TAB]: ProfileTabScreen,
    },
    {},
  );

  if (isNotRetail) {
    delete TAB_SCREENS_MAPPING[HOME_TAB];
    delete TAB_SCREENS_MAPPING[ESSENTIALS_TAB];
  } else {
    delete TAB_SCREENS_MAPPING[DM_TAB];
  }

  if (!isServiceAvailable) {
    delete TAB_SCREENS_MAPPING[SERVIES_TAB];
  }
  if (!isSubscribeable) {
    delete TAB_SCREENS_MAPPING[SUBSCRIPTION_TAB];
  }

  const formattedTabs = Object.entries(TAB_SCREENS_MAPPING);

  return (
    <Tab.Navigator tabBar={TabBar}>
      {formattedTabs.map(([screenName, screenComponent], index) => (
        <Tab.Screen
          headerMode="none"
          key={(Math.random() + 1).toString(36).substring(7)}
          name={screenName}
          options={{
            unmountOnBlur: true,
            labelStyle: {
              fontSize: 30,
              margin: 0,
              padding: 0,
            },
          }}
          component={screenComponent}
        />
      ))}
    </Tab.Navigator>
  );
};

export default MainTabs;
