import PropTypes from 'prop-types';
import React from 'react';
import {ICON_COLOR} from './AppTheme';
import Icon from 'react-native-vector-icons/FontAwesome5';
import {IconType} from './SharedType';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';

const AppIcon = (props) => {
  switch (props.iconType) {
    case IconType.materialIcons:
      return (
        <MaterialIcons
          style={props.style}
          name={props.name}
          size={props.size}
          color={props.color}
        />
      );
    case IconType.fontAwsome:
      return (
        <Icon
          style={props.style}
          name={props.name}
          size={props.size}
          color={props.color}
        />
      );
    case IconType.materialCommunityIcons:
      return (
        <MaterialCommunityIcons
          style={props.style}
          name={props.name}
          size={props.size}
          color={props.color}
        />
      );
    case IconType.antDesign:
      return (
        <AntDesign
          style={props.style}
          name={props.name}
          size={props.size}
          color={props.color}
        />
      );
    default:
      return (
        <Icon
          style={props.style}
          name={props.name}
          size={props.size}
          color={props.color}
        />
      );
  }
};

AppIcon.propTypes = {
  size: PropTypes.number,
  color: PropTypes.string,
  iconType: PropTypes.string,
};

AppIcon.defaultProps = {
  size: 14,
  color: ICON_COLOR,
  iconType: IconType.fontAwsome,
};

export {AppIcon};
