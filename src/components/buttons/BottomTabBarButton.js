import React from 'react';
import {Image, StyleSheet, TouchableOpacity, View, Text} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import {SF_PRO_DISPLAY_BOLD, SF_PRO_DISPLAY_MEDIUM} from '../shared/AppTheme';

const ACTIVE_COLOR = '#4CAD90';
const INACTIVE_COLOR = '#A5A5A5';

const styles = StyleSheet.create({
  tab: {
    flex: 1,
    height: 80,
  },
  tabLabel: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    zIndex: 1,
  },
  lable: {
    fontSize: 12,

    textAlignVertical: 'center',
  },
  active_lable: {
    color: ACTIVE_COLOR,
  },
  inactive_lable: {
    color: INACTIVE_COLOR,
  },
});

function BottomTabBarButton({
  activeImage,
  inactiveImage,
  isActive,
  onPressTab,
  title,
}) {
  return (
    <TouchableOpacity style={styles.tab} onPress={onPressTab}>
      <View style={styles.tabLabel}>
        <MaterialCommunityIcons
          name={isActive ? activeImage : inactiveImage}
          color={isActive ? ACTIVE_COLOR : INACTIVE_COLOR}
          size={24}
        />
        <Text
          numberOfLines={1}
          style={[
            styles.lable,

            isActive ? styles.active_lable : styles.inactive_lable,
          ]}
          fontType={isActive ? SF_PRO_DISPLAY_MEDIUM : SF_PRO_DISPLAY_BOLD}>
          {title}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

export default BottomTabBarButton;
