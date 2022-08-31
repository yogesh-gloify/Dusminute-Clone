import React, {Component} from 'react';
import {View, TouchableOpacity, DeviceEventEmitter, Alert} from 'react-native';
import styles from './style';
import {AppIcon, AppText, IconType, priceFormat} from '../../../shared';
import {
  SF_PRO_DISPLAY_MEDIUM,
  SF_PRO_DISPLAY,
  TOUCHABLE_ACTIVE_OPACITY,
  HORIZONTALMARGIN,
  SECONDRY_COLOR,
  SF_PRO_DISPLAY_BOLD,
} from '../../AppTheme';
import {getCart} from '../../../../utilities/AppStorage';
import {CART_CHANGE} from '../../SharedType';
import Toast, {DURATION} from 'react-native-easy-toast';

const PaymentSubProduct = ({
  savingAmount = 0,
  amountToBeAdded = 0,
  isDisable = true,
  amountToPay = 0,
  onPress,
}) => {
  console.log(
    'payymmasdjkhausd',
    savingAmount,
    amountToBeAdded,
    isDisable,
    amountToPay,
    onPress,
  );
  return (
    <View>
      {amountToBeAdded > 0 && savingAmount > 0 ? (
        <View
          style={{
            flexDirection: 'row',
            marginBottom: 20,
            paddingTop: 20,
            paddingHorizontal: HORIZONTALMARGIN,
            paddingTop: 40,
          }}>
          <View style={{top: -20}}>
            <View>
              <AppText fontType={SF_PRO_DISPLAY} style={styles.scankText1}>
                You are saving
              </AppText>
            </View>
            <View>
              <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.scankText1}>
                ₹ {savingAmount}
              </AppText>
            </View>
          </View>
          <TouchableOpacity
            disabled={isDisable}
            onPress={() => onPress()}
            style={{
              position: 'absolute',
              width: '65%',
              height: 60,
              marginHorizontal: HORIZONTALMARGIN,
              paddingHorizontal: HORIZONTALMARGIN,
              paddingVertical: 12,
              backgroundColor: SECONDRY_COLOR,
              borderRadius: 6,
              right: 5,
              top: 15,
              opacity: isDisable ? 0.65 : 1,
            }}>
            <View style={{marginTop: -5}}>
              <AppText fontType={SF_PRO_DISPLAY} style={styles.scankText}>
                Add money to DM wallet
              </AppText>
            </View>
            <View>
              <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.scankText}>
                ₹ {amountToBeAdded}
              </AppText>
            </View>
            <View style={{position: 'absolute', right: 10, top: 10}}>
              <AppIcon
                iconType={IconType.materialCommunityIcons}
                name={'chevron-right'}
                size={38}
                color="white"
              />
            </View>
          </TouchableOpacity>
        </View>
      ) : amountToBeAdded > 0 && savingAmount <= 0 ? (
        <TouchableOpacity
          disabled={isDisable}
          onPress={() => onPress()}
          style={{
            flexDirection: 'row',
            marginBottom: 20,
            paddingTop: 20,
            paddingHorizontal: HORIZONTALMARGIN,
            paddingTop: 90,
          }}>
          <View
            style={{
              position: 'absolute',
              width: '100%',
              height: 60,
              marginHorizontal: HORIZONTALMARGIN,
              paddingHorizontal: HORIZONTALMARGIN,
              paddingVertical: 12,
              backgroundColor: SECONDRY_COLOR,
              borderRadius: 6,

              top: 15,
              opacity: isDisable ? 0.65 : 1,
            }}>
            <View style={{marginTop: -5}}>
              <AppText fontType={SF_PRO_DISPLAY} style={styles.scankText}>
                Add money to DM wallet
              </AppText>
            </View>
            <View>
              <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.scankText}>
                ₹ {amountToBeAdded}
              </AppText>
            </View>
            <View style={{position: 'absolute', right: 10, top: 10}}>
              <AppIcon
                iconType={IconType.materialCommunityIcons}
                name={'chevron-right'}
                size={38}
                color="white"
              />
            </View>
          </View>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          disabled={isDisable}
          onPress={() => onPress()}
          style={{
            flexDirection: 'row',
            marginBottom: 20,
            paddingTop: 20,
            paddingHorizontal: HORIZONTALMARGIN,
            paddingTop: 90,
          }}>
          <View
            style={{
              position: 'absolute',
              width: '100%',
              height: 60,
              marginHorizontal: HORIZONTALMARGIN,
              paddingHorizontal: HORIZONTALMARGIN,
              paddingVertical: 12,
              backgroundColor: SECONDRY_COLOR,
              borderRadius: 6,

              top: 15,
              opacity: isDisable ? 0.65 : 1,
            }}>
            <View style={{marginTop: -5}}>
              <AppText fontType={SF_PRO_DISPLAY} style={styles.scankText}>
                Checkout with wallet
              </AppText>
            </View>
            <View>
              <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.scankText}>
                ₹ {amountToPay}
              </AppText>
            </View>
            <View style={{position: 'absolute', right: 10, top: 10}}>
              <AppIcon
                iconType={IconType.materialCommunityIcons}
                name={'chevron-right'}
                size={38}
                color="white"
              />
            </View>
          </View>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default PaymentSubProduct;
