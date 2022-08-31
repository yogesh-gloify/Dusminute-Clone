import PropTypes from 'prop-types'
import React from 'react'
import { StyleSheet, View } from 'react-native'

const styles = StyleSheet.create({
  contentWrapper_centerAlign: {
    alignItems: 'center'
  },
  contentWrapper_columnDirection: {
    flexDirection: 'column'
  },
  contentWrapper_narrowBY: {
    marginBottom: 16
  },
  contentWrapper_narrowLX: {
    marginLeft: 16
  },
  contentWrapper_narrowRX: {
    marginRight: 16
  },
  contentWrapper_narrowTY: {
    marginTop: 16
  },
  contentWrapper_narrowX: {
    marginLeft: 16,
    marginRight: 16
  },
  contentWrapper_narrowY: {
    marginBottom: 16,
    marginTop: 16
  },
  contentWrapper_rightAlign: {
    alignItems: 'flex-end'
  },
  contentWrapper_rowDirection: {
    flexDirection: 'row'
  },
  contentWrapper_thinX: {
    marginLeft: 12,
    marginRight: 12
  },
  contentWrapper_thinY: {
    marginBottom: 12,
    marginTop: 12
  },
  contentWrapper_thinnerBY: {
    marginBottom: 8
  },
  contentWrapper_thinnerLX: {
    marginLeft: 8
  },
  contentWrapper_thinnerRX: {
    marginRight: 8
  },
  contentWrapper_thinnerTY: {
    marginTop: 8
  },
  contentWrapper_thinnerX: {
    marginLeft: 8,
    marginRight: 8
  },
  contentWrapper_thinnerY: {
    marginBottom: 8,
    marginTop: 8
  },
  contentWrapper_wideX: {
    marginLeft: 24,
    marginRight: 24
  },
  contentWrapper_wideY: {
    marginBottom: 24,
    marginTop: 24
  }
})

function ContentWrapper({ align, children, direction, gutterX, gutterY, style }) {
  return (
    <View style={[
      align && styles[`contentWrapper_${align}Align`],
      direction && styles[`contentWrapper_${direction}Direction`],
      gutterX && styles[`contentWrapper_${gutterX}X`],
      gutterY && styles[`contentWrapper_${gutterY}Y`],
      !!style && style
    ]}
    >
      {children}
    </View>
  )
}

ContentWrapper.propTypes = {
  align: PropTypes.oneOf(['center', 'right']),
  children: PropTypes.node,
  direction: PropTypes.oneOf(['column', 'row']),
  gutterX: PropTypes.oneOf(['narrow', 'narrowL', 'narrowR', 'none', 'thin', 'thinner', 'thinnerL', 'thinnerR', 'wide']),
  gutterY: PropTypes.oneOf(['narrow', 'narrowB', 'narrowT', 'none', 'thin', 'thinner', 'thinnerB', 'thinnerT', 'wide']),
  style: PropTypes.oneOfType([PropTypes.array, PropTypes.object])
}

ContentWrapper.defaultProps = {
  align: null,
  children: null,
  direction: 'column',
  gutterX: 'narrow',
  gutterY: 'narrow',
  style: null
}

export default ContentWrapper