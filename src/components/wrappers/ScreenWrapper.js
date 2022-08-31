import PropTypes from 'prop-types'
import React from 'react'
import { StyleSheet, View } from 'react-native'

import theme from '../../styles/theme'

const styles = StyleSheet.create({
  screenWrapper: {
    flex: 1
  },

  // Colors
  ...Object.keys(theme.colors).reduce((colorStyles, color) => ({
    ...colorStyles,
    [`text_${color}Color`]: {
      backgroundColor: theme.colors[color]
    }
  }), {})
})

function ScreenWrapper({ children, color }) {
  return (
    <View
      style={[
        styles.screenWrapper,
        styles[`text_${color}Color`]
      ]}
    >
      {children}
    </View>
  )
}

ScreenWrapper.propTypes = {
  children: PropTypes.node,
  color: PropTypes.oneOf(Object.keys(theme.colors))
}

ScreenWrapper.defaultProps = {
  children: null,
  color: 'neutral'
}

export default ScreenWrapper