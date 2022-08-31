import PropTypes from 'prop-types';
import React from 'react';
import {StyleSheet, View, TouchableOpacity, Dimensions} from 'react-native';
import {AppText} from './AppText';
import {AppIcon} from './AppIcon';
import ActionSheet from 'react-native-actions-sheet';
import {
  HORIZONTALMARGIN,
  PRIMARY_COLOR,
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY_SEMIBOLD,
  TOUCHABLE_ACTIVE_OPACITY,
  PRODUC_COLOR,
  SF_PRO_DISPLAY_MEDIUM,
} from './AppTheme';
import {IconType} from './SharedType';
import MoveInOut from '../moveInOut';
import MedicineDeLivery from '../medicineDelivery';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
const Tab = createMaterialTopTabNavigator();

// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// const Tab = createBottomTabNavigator();

const {width, height} = Dimensions.get('window');

const AppActionSheet = (props) => {
  {
    /*overlayColor='rgba(31,31,31,0.5)'*/
  }
  return (
    <ActionSheet
      ref={props.actionSheetRef}
      overlayColor="rgb(31,31,31)"
      defaultOverlayOpacity={0.5}>
      <View style={styles.actionContainer}>
        {/* <View style={{height: height - 90}}>
                    <Tab.Navigator
                      tabBarOptions={{
                        labelStyle: { fontSize: 12 },
                        // tabStyle: { width: 100 },
                        style: { backgroundColor: '#f8f8f8', borderTop:1, borderBottom:1,  },
                        indicatorStyle:{height: 3}
                      }}>
                        <Tab.Screen name="Home1" component={MoveInOut} />
                        <Tab.Screen name="Settings1" component={MedicineDeLivery} />
                    </Tab.Navigator>
                </View> */}
        <View style={styles.actionHeader}>
          <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.headerText}>
            {props.title}
          </AppText>
          <TouchableOpacity onPress={props.closeSheet}>
            <AppIcon
              iconType={IconType.materialIcons}
              size={20}
              color="#868686"
              name="close"
            />
          </TouchableOpacity>
        </View>
        <View style={styles.priceContainer}>
          {props.options.map((option, index) => (
            <TouchableOpacity
              key={index}
              activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
              style={[
                styles.prdItem,
                props.active == index ? styles.activeCat : null,
              ]}
              onPress={() => {
                props.onSelect(index);
              }}>
              <AppText
                style={styles.Actionqty}
                fontType={SF_PRO_DISPLAY_MEDIUM}>
                {option.type}
              </AppText>
              <View style={styles.priceValue}>
                {option.price.priceDiscounted > 0 ||
                option.priceDiscounted > 0 ? (
                  <AppText
                    style={styles.totalPrc}
                    fontType={SF_PRO_DISPLAY_SEMIBOLD}>
                    ₹ {option.price.price || option.price}
                  </AppText>
                ) : null}
                <AppText
                  styele={styles.actionofferPrice}
                  fontType={SF_PRO_DISPLAY_SEMIBOLD}>
                  ₹{' '}
                  {option.price.priceDiscounted
                    ? option.price.priceDiscounted
                    : option.priceDiscounted || option.price}
                </AppText>
              </View>
            </TouchableOpacity>
          ))}
          {/* <TouchableOpacity activeOpacity={TOUCHABLE_ACTIVE_OPACITY} style={[styles.prdItem, props.active == 1 ? styles.activeCat : null]} onPress={()=>{props.onSelect(1)}}>
                        <AppText style={styles.Actionqty} fontType={SF_PRO_DISPLAY_MEDIUM}>70 gms</AppText>
                        <View style={styles.priceValue}>
                            <AppText style={styles.totalPrc} fontType={SF_PRO_DISPLAY_SEMIBOLD}>₹ 200</AppText>
                            <AppText styele={styles.actionofferPrice} fontType={SF_PRO_DISPLAY_SEMIBOLD}>₹ 190</AppText>
                        </View>
                    </TouchableOpacity> */}
        </View>
      </View>
    </ActionSheet>
  );
};

AppActionSheet.propTypes = {
  // fontType: PropTypes.string,
};

AppActionSheet.defaultProps = {
  // fontType: NUNITO_SANS,
  options: [],
};

const styles = StyleSheet.create({
  actionContainer: {
    // flex: 1,
    paddingLeft: 16,
  },
  actionHeader: {
    flexDirection: 'row',
    paddingVertical: 17,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingRight: 12,
  },
  headerText: {
    fontSize: 19,
    lineHeight: 29,
    letterSpacing: 0.35,
    color: PRIMARY_COLOR,
  },
  priceContainer: {
    paddingRight: HORIZONTALMARGIN,
    marginTop: 12,
    marginBottom: 48,
  },
  prdItem: {
    backgroundColor: PRODUC_COLOR,
    borderColor: '#DEDEDE',
    borderRadius: 8,
    borderWidth: 1,
    paddingVertical: 20,
    marginBottom: 12,
    paddingHorizontal: HORIZONTALMARGIN,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  Actionqty: {
    fontSize: 16,
    color: PRIMARY_COLOR,
    lineHeight: 24,
    letterSpacing: -0.38,
  },
  priceValue: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  totalPrc: {
    fontSize: 12,
    color: '#5F5F5F',
    textDecorationLine: 'line-through',
    marginRight: 4,
    lineHeight: 16,
    letterSpacing: 0.06,
  },
  actionofferPrice: {
    color: PRIMARY_COLOR,
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: -0.38,
  },
  activeCat: {
    backgroundColor: 'rgba(76,173,144,0.1)',
    borderColor: '#4CAD90',
  },
});

export {AppActionSheet};
