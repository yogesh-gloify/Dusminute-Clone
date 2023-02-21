import React, {useEffect, useState} from 'react';
import {Text, View, StyleSheet, Image, Modal} from 'react-native';
import ConfettiCannon from 'react-native-confetti-cannon';
import {AppText} from '../shared';
import {SECONDRY_COLOR} from '../shared/AppTheme';

const Confetti = ({isVisible, onClose, onRewardPress}) => {
  const [shoot, setShoot] = useState(false);

  useEffect(() => {
    setShoot(false);
    setTimeout(() => {
      setShoot(true);
    }, 100);
  }, []);

  return (
    <Modal animationType="fade" transparent={true} visible={isVisible}>
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'rgba(0,0,0,0.5)',
        }}>
        <View style={styles.container}>
          {/*Card to show the Gift*/}
          <View style={styles.cardStyle}>
            <AppText
              style={{
                position: 'absolute',
                right: 15,
                top: 15,
                fontSize: 20,
                fontWeight: 'bold',
              }}
              onPress={onClose}>
              X
            </AppText>
            <Text style={styles.headingStyle}>Congratulations !!</Text>
            <View style={styles.simpleLineStyle} />
            <Text style={styles.paragraph}>You have unlocked one reward</Text>
            <Image
              style={styles.logoStyle}
              source={require('./../../images/medal.png')}
            />
            <View
              style={{
                marginTop: 20,
                backgroundColor: SECONDRY_COLOR,
                width: '100%',
              }}>
              <AppText
                style={{
                  color: 'white',
                  fontSize: 18,
                  padding: 10,
                  textAlign: 'center',
                }}
                onPress={onRewardPress}>
                Go to My Reward
              </AppText>
            </View>
          </View>
          {/*Cannon which will fire whenever shoot is true*/}
          {shoot ? (
            <ConfettiCannon count={200} origin={{x: -10, y: 0}} />
          ) : null}
        </View>
      </View>
    </Modal>
  );
};

export default Confetti;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingTop: 30,
    backgroundColor: 'transparent',
    padding: 12,
  },
  cardStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: 'white',
  },
  textLargeStyle: {
    margin: 24,
    fontSize: 40,
    fontWeight: 'bold',
    textAlign: 'center',
    color: SECONDRY_COLOR,
  },
  simpleLineStyle: {
    backgroundColor: 'grey',
    width: '100%',
    height: 1,
  },
  headingStyle: {
    margin: 24,
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    color: SECONDRY_COLOR,
  },
  paragraph: {
    margin: 24,
    fontSize: 18,
    textAlign: 'center',
  },
  logoStyle: {
    height: 84,
    width: 84,
  },
});
