import {View, Text, Image} from 'react-native';
import React from 'react';
import styles from './style';
import {AppButton} from '../../buttons/AppButton';

export const SuggestProduct = ({navigation}) => {
  return (
    <View>
      <Text style={styles.title}>Not what you were expecting to find?</Text>
      <Text style={styles.subTitle}>
        Let us know what it is you're looking for and we'll see what we can do.
      </Text>
      <AppButton
        style={styles.btn}
        text={'Suggest a Product'}
        removeDisableStyle={true}
        onPress={() => navigation.navigate('NeedHelp', {type: 'suggestion'})}
      />
      <Image
        style={styles.image}
        source={require('./../../../../images/suggest.png')}
        resizeMode="contain"
      />
    </View>
  );
};
