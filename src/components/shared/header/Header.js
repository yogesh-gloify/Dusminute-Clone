import PropTypes from 'prop-types';
import React, {Component} from 'react';
import {
  Image,
  Keyboard,
  Platform,
  ProgressIndicator,
  TouchableOpacity,
  View,
} from 'react-native';
import {getUser} from '../../../utilities/AppStorage';
import {GreenButton} from '../../subscription/subComponents/Buttons';
import {AppIcon} from '../AppIcon';
import {AppText} from '../AppText';
import {
  PRIMARY_COLOR,
  SF_PRO_DISPLAY_BOLD,
  TOUCHABLE_ACTIVE_OPACITY,
} from '../AppTheme';
import {IconType, LeftActionType, RightActionType} from '../SharedType';
import {AppTextInput} from '../textInputs/AppTextInput';
import styles from './style';

class Header extends Component {
  constructor(props) {
    super(props);
  }

  seachClick(searchCategory) {
    this.props.navigation.push('Search', {searchCategory});
  }

  scanQR() {
    this.props.navigation.push('ScanQR');
  }

  selectCommunity() {
    console.log('====================================');
    console.log('SSWWSW');
    console.log('====================================');
    if (this.props.isDropdown) {
      getUser().then((dbUser) => {
        if (dbUser != null) {
          var user = JSON.parse(dbUser);
          console.log('homeuserrrr', user);
          this.props.navigation.push('EditUser', {user: user});
        }
      });
    }
  }

  prepareLeftActions(props) {
    let iconName;
    var actionType = props.leftAction || LeftActionType.back;
    var buttonAction = () => [
      Keyboard.dismiss(),
      props.leftOnPress !== undefined ? props.leftOnPress() : null,
      (actionType === LeftActionType.back ||
        (!props.leftOnPress && actionType === LeftActionType.close)) &&
      props.navigation !== undefined
        ? props.navigation.goBack()
        : null,
    ];

    switch (actionType) {
      case LeftActionType.back:
        iconName = 'arrow-back';
        break;
      case LeftActionType.close:
        // iconName = 'times';
        break;
      case LeftActionType.location:
        iconName = 'person-pin-circle';
        break;
    }

    switch (actionType) {
      case LeftActionType.back:
      case LeftActionType.close:
      case LeftActionType.location:
        return (
          <TouchableOpacity
            key={`left-${actionType}`}
            accessibilityLabel={actionType}
            activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
            style={styles.actionButton}
            onPress={() => buttonAction()}>
            <AppIcon
              iconType={IconType.materialIcons}
              color={
                this.props.leftIconColor
                  ? this.props.leftIconColor
                  : PRIMARY_COLOR
              }
              size={25}
              name={iconName}
            />
          </TouchableOpacity>
        );
      case LeftActionType.none:
        return null;
    }
  }

  prepareRightActions(action) {
    let actionType = action.type;
    let onPress = action.onPress;
    let searchCategory = action.searchCategory;

    var buttonAction = () => [
      Keyboard.dismiss(),
      onPress !== undefined ? onPress() : null,
    ];
    var iconName;

    switch (actionType) {
      // case RightActionType.search:
      //   iconName = 'search';
      //   onPress = action.onPress
      //     ? action.onPress
      //     : this.seachClick.bind(this, searchCategory);
      //   break;
      case RightActionType.qr:
        iconName = 'qr-code-scanner';
        // onPress = this.scanQR.bind(this);
        break;
      case RightActionType.delete:
        iconName = 'delete';
        onPress = onPress;
        break;
      case RightActionType.setVacation:
        iconName = 'delete';
        onPress = onPress;
        break;
    }

    switch (actionType) {
      case RightActionType.setVacation:
        return (
          <TouchableOpacity
            key={`right-${actionType}`}
            accessibilityLabel={actionType}
            activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
            style={styles.actionButton}
            disabled={action.isDisabled}
            onPress={() => buttonAction()}>
            <View>
              <GreenButton
                containerStyles={{
                  maxWidth: 120,
                  height: 40,
                  marginTop: 0,
                  paddingTop: Platform.OS === 'ios' ? 10 : 7,
                }}
                title={'Set Vacation'}
                onPress={() => this.props.navigation.push('SetVacation', {})}
              />
            </View>
          </TouchableOpacity>
        );
      case RightActionType.none:
        return null;
    }

    switch (actionType) {
      case RightActionType.search:
      // case RightActionType.qr:
      case RightActionType.delete:
        return (
          <TouchableOpacity
            key={`right-${actionType}`}
            accessibilityLabel={actionType}
            activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
            style={styles.actionButton}
            disabled={action.isDisabled}
            onPress={() => buttonAction()}>
            <AppIcon
              iconType={IconType.materialIcons}
              color={PRIMARY_COLOR}
              size={25}
              style={[action.isDisabled ? styles.disabled : null]}
              name={iconName}
            />
          </TouchableOpacity>
        );

      case RightActionType.qr:
        return (
          <TouchableOpacity
            disabled
            key={`right-${actionType}`}
            activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
            style={styles.actionButton}>
            <Image
              source={require('./../../../images/launchlogo.png')}
              resizeMode={'contain'}
              style={{width: 35, height: 35}}
            />
          </TouchableOpacity>
        );
      case RightActionType.progress:
        return (
          <View key={`right-${actionType}`} style={HeaderStyles.actionButton}>
            <ProgressIndicator color={PRIMARY_COLOR} size="small" />
          </View>
        );
      case RightActionType.none:
        return null;
    }
  }

  render() {
    let rightActions = [];
    if (this.props.rightActions) {
      this.props.rightActions.forEach((action) => {
        rightActions = rightActions.concat(this.prepareRightActions(action));
      });
    }
    const isSearch = this.props.rightActions?.some(
      (item) => item.type === 'Search',
    );
    const searchObject = this.props.rightActions?.find(
      (obj) => obj.type === 'Search',
    );
    return (
      <>
        <View style={[styles.header, this.props.style || null]}>
          <View style={styles.headerSection}>
            <View style={styles.leftPanel}>
              {this.prepareLeftActions(this.props)}
            </View>

            <View style={{flex: 1, alignContent: 'center'}}>
              <TouchableOpacity
                activeOpacity={
                  this.props.isDropdown ? TOUCHABLE_ACTIVE_OPACITY : 1
                }
                style={styles.title}
                onPress={() => {
                  this.selectCommunity();
                }}>
                <AppText
                  adjustSpacing={true}
                  style={[styles.titleText, this.props.headerTitle]}
                  fontType={SF_PRO_DISPLAY_BOLD}
                  numberOfLines={1}>
                  {this.props.title}
                </AppText>
                {this.props.isDropdown ? (
                  <AppIcon
                    style={styles.drowdowArrow}
                    iconType={IconType.materialIcons}
                    name="keyboard-arrow-down"
                    size={24}
                  />
                ) : null}
              </TouchableOpacity>
            </View>
            <View style={styles.rightPanel}>{rightActions}</View>
          </View>
        </View>
        {isSearch && (
          <View style={{marginHorizontal: 20, paddingBottom: 10}}>
            <AppTextInput
              style={{borderRadius: 9, borderColor: '#989898', height: 45}}
              leftIconUri={
                <AppIcon
                  iconType={IconType.materialIcons}
                  color={'#989898'}
                  size={30}
                  name={'search'}
                />
              }
              onFocus={() =>
                searchObject?.onPress
                  ? searchObject?.onPress()
                  : this.props.navigation.push('Search', {searchCategory: null})
              }
              maxLength={10}
              fontSize={15}
              placeholderTextColor="#989898"
              placeholder="Search for any product"
            />
          </View>
        )}
      </>
    );
  }
}

Header.propTypes = {
  title: PropTypes.string,
  isDropdown: PropTypes.bool,
  leftAction: PropTypes.string,
  leftOnPress: PropTypes.func,
  rightActions: PropTypes.arrayOf(
    PropTypes.shape({
      type: PropTypes.string,
      onPress: PropTypes.func,
      isDisabled: PropTypes.bool,
    }),
  ),
};

export {Header};
