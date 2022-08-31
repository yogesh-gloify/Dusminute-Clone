import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import Essentials from './essentials';
import FruitsVegetables from './fruitsVegetable';
import ProductList from '../productList';
import Services from '../services';

const Stack = createStackNavigator();

function EssentialsStackNavigator() {
    return (
      <Stack.Navigator
        initialRouteName="Essentials"
        headerMode="none">
            <Stack.Screen name='Essentials' component={Essentials} />
            <Stack.Screen name='FruitsVegetables' component={FruitsVegetables} />
            <Stack.Screen name="ProductList" component={ProductList}/>
            {/* <Stack.Screen name='Services' component={Services} /> */}
      </Stack.Navigator>
    )
  }

export default EssentialsStackNavigator;