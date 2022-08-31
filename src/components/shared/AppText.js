import PropTypes from 'prop-types';
import React from 'react';
import {StyleSheet, Text} from 'react-native';
import {PRIMARY_COLOR, SF_PRO_DISPLAY, NUNITO_SANS} from './AppTheme';

const AppText = (props) => {
  return (
    <Text
      style={[
        styles.text,
        {
          color: props.color,
          fontFamily: props.fontType,
          marginBottom: Platform.select({ios: props.adjustSpacing ? -6 : 0}),
        },
        props.style,
        styles[`text_${props.weight}Weight`],
      ]}
      onPress={props.onPress}
      numberOfLines={props.numberOfLines}>
      {props.children}
    </Text>
  );
};

AppText.propTypes = {
  fontType: PropTypes.string,
  color: PropTypes.string,
  weight: PropTypes.oneOf(['regular', 'medium', 'semibold', 'bold']),
};

AppText.defaultProps = {
  fontType: NUNITO_SANS,
  color: PRIMARY_COLOR,
  weight: 'none',
};

const styles = StyleSheet.create({
  text: {
    fontSize: 18,
  },
  text_regularWeight: {
    fontFamily: 'SFProDisplay-Regular',
    // fontWeight: 'normal'
  },
  text_mediumWeight: {
    fontFamily: 'SFProDisplay-Medium',
    // fontWeight: '400'
  },
  text_semiboldWeight: {
    fontFamily: 'SFProDisplay-Semibold',
    // fontWeight: "700"
  },
  text_boldWeight: {
    fontFamily: 'SFProDisplay-Bold',
    // fontWeight: 'bold'
  },
});

export {AppText};
