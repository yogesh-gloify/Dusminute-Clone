import React, {Component} from 'react';
import {
  View,
  Keyboard,
  DeviceEventEmitter,
  TouchableOpacity,
  Linking,
} from 'react-native';
import {
  MasterView,
  Header,
  AppText,
  LeftActionType,
  AppTextInput,
  AppDropDown,
  AppButton,
  validateEmail,
  logEvent,
  ANALYTICS,
  COMMUNITY_CHANGE,
  OtherCommumity,
  OTHER_COMMUNITY_SELECT,
  AppAlertDialog,
  CART_CHANGE,
} from '../shared';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import styles from './style';
import {
  SF_PRO_DISPLAY_MEDIUM,
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY,
} from '../shared/AppTheme';
import {
  getUser,
  setUser,
  clearCart,
  getCity,
  setCity,
} from '../../utilities/AppStorage';
import Toast, {DURATION} from 'react-native-easy-toast';
import Service from '../../utilities/Service';

var pageProps = {};
export default class EditUser extends Component {
  constructor(props) {
    super(props);
    pageProps = props.route.params;

    console.log('EditUserpageProps', pageProps);
    this.state = {
      user: pageProps.user,
      selectedTower:
        Object.keys(pageProps.user.towerDetails).length > 0
          ? pageProps.user.towerDetails
          : {},
      selectedFlat: {},
      selectedLocation: {},
      selectedCommunity: pageProps.user.communityId,
      isLoading: false,
      isFlatDetailAvailable: null,
      isNonRetail: false,
    };
    this.selectCommunity = this.selectCommunity.bind(this);
    this.onSelectCommunity = this.onSelectCommunity.bind(this);
    this.selectLocation = this.selectLocation.bind(this);
    this.onSelectLocation = this.onSelectLocation.bind(this);
    this.openTower = this.openTower.bind(this);
    this.openFlat = this.openFlat.bind(this);
    this.onTowerSelect = this.onTowerSelect.bind(this);
    this.onFlatSelect = this.onFlatSelect.bind(this);
    this.save = this.save.bind(this);
    this._updateUserProfile = this._updateUserProfile.bind(this);
  }

  componentDidMount() {
    logEvent(ANALYTICS.EditProfile, ANALYTICS.Profile);

    getCity().then((cityDetails) => {
      if (cityDetails != null) {
        var city = JSON.parse(cityDetails);
        this.setState({selectedLocation: city});
      }
    });

    getUser().then((dbUser) => {
      if (dbUser != null) {
        var user = JSON.parse(dbUser);
        console.log('USERDATATTTSTTTSS', user);
        this.setState({
          user: user,
          isFlatDetailAvailable: user.communityId.isFlatDetailAvailable,
        });
      }
    });
  }
  _updateUserProfile(data) {}
  save() {
    Keyboard.dismiss();
    if (this.state.user.name == '') {
      this.toast.show('Please enter name', 2000);
    } else if (this.state.user.name.length < '3') {
      this.toast.show('Name should contain minimum 3 characters', 2000);
    } else if (this.state.user.email == '') {
      this.toast.show('Please enter email address', 2000);
    } else if (!validateEmail(this.state.user.email)) {
      this.toast.show('Please enter valid email', 2000);
    } else if (
      this.state.user.addressFlat == '' &&
      this.state.isFlatDetailAvailable
    ) {
      this.toast.show('Kindly complete your profile', 2000);
    } else if (
      this.state.user.addressWing == '' &&
      this.state.isFlatDetailAvailable
    ) {
      this.toast.show('Kindly complete your profile', 2000);
    } else if (Object.keys(this.state.selectedLocation).length === 0) {
      this.toast.show('Select city', 2000);
    } else if (Object.keys(this.state.selectedCommunity).length === 0) {
      this.toast.show('Select community', 2000);
    } else {
      var name = this.state.user.name;
      var email = this.state.user.email;
      var communityId = this.state.selectedCommunity._id;
      var mobile = this.state.user.mobile;
      var addressFlat = this.state.user.addressFlat;
      var addressWing = this.state.user.addressWing;
      var isFlatDetailAvailable = this.state.isFlatDetailAvailable || false;

      if (global.community !== this.state.selectedCommunity.name) {
        clearCart();
      }

      this.setState({isLoading: true}, () => {
        Service.updateUser({
          name,
          email,
          mobile,
          communityId,
          addressFlat,
          addressWing,
          isFlatDetailAvailable,
        }).then((respose) => {
          console.log(
            'rqqqsss',
            name,
            email,
            mobile,
            communityId,
            addressFlat,
            addressWing,
            isFlatDetailAvailable,
          );
          if (respose.success) {
            console.log('AFTERUPDATEPROFILE', respose.data);
            setCity(this.state.selectedLocation);
            setUser(respose.data);
            this._updateUserProfile(respose.data);
            this.props.navigation.goBack();

            DeviceEventEmitter.emit(CART_CHANGE);

            DeviceEventEmitter.emit(COMMUNITY_CHANGE);
            global.community = this.state.selectedCommunity.name;
            global.isNonRetail = this.state.selectedCommunity.nonRetail;
            DeviceEventEmitter.emit(OTHER_COMMUNITY_SELECT);
            this.props.navigation.push({
              routes: [{name: 'Cart'}],
            });
            this.setState({isLoading: false});
            if (pageProps.afterSave) {
              pageProps.afterSave();
            }
          } else {
            this.setState({isLoading: false});
            AppAlertDialog.show('', respose.message);
          }
        });
      });
    }
  }

  onChange(filed, text) {
    var user = this.state.user;
    user[filed] = text;
    this.setState({user});
  }

  selectCommunity() {
    console.log('CCCCCC', this.state.selectedLocation);
    this.props.navigation.push('SelectCommunity', {
      selectedLocation: this.state.selectedLocation,
      onSelectCommunity: this.onSelectCommunity,
    });
  }

  selectLocation() {
    console.log('LLLLL', this.state.selectedLocation);
    this.props.navigation.push('SelectLocation', {
      onSelectLocation: this.onSelectLocation,
    });
  }

  openTower() {
    this.props.navigation.push('TowerFlatSelection', {
      title: 'Select tower',
      communityId: this.state.selectedCommunity._id,
      onSelectOption: this.onTowerSelect,
    });
  }

  openFlat() {
    console.log('openFlatopenFlat', this.state.selectedTower);

    if (Object.keys(this.state.selectedTower).length > 0)
      this.props.navigation.push('TowerFlatSelection', {
        title: 'Select flat',
        towerId: this.state.selectedTower._id,
        onSelectOption: this.onFlatSelect,
      });
    else this.toast.show('Please select your Tower', 2000);
  }

  onTowerSelect(towerSelect) {
    console.log('onTowerSelect', towerSelect);
    this.setState({selectedTower: towerSelect, selectedFlat: {}});
    var user = this.state.user;
    user.addressFlat = towerSelect.tower;
    user.addressWing = '';
    this.setState({user});
  }

  onFlatSelect(flatSelect) {
    this.setState({selectedFlat: flatSelect});
    var user = this.state.user;
    user.addressWing = flatSelect.flat;
    this.setState({user});
  }

  onSelectCommunity(selectedCommunity) {
    global.isNonRetail = selectedCommunity.nonRetail;
    this.setState({
      selectedCommunity: selectedCommunity,
      isFlatDetailAvailable: selectedCommunity.isFlatDetailAvailable,
      user: {
        ...this.state.user,
        addressFlat: '',
        addressWing: '',
      },
    });
  }

  onSelectLocation(selectedLocation) {
    this.setState({
      selectedLocation: selectedLocation,
      selectedCommunity: {},
      user: {
        ...this.state.user,
        addressFlat: '',
        addressWing: '',
      },
    });
  }

  render() {
    return (
      <MasterView>
        <Header
          title="Information"
          headerTitle={styles.headerTitle}
          leftAction={LeftActionType.back}
          navigation={this.props.navigation}
        />
        <View style={styles.scrollContainer}>
          <KeyboardAwareScrollView
            keyboardShouldPersistTaps="always"
            showsVerticalScrollIndicator={false}>
            <View style={styles.mainContaier}>
              <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.label}>
                Name
              </AppText>
              <AppTextInput
                removeLeftSpace={true}
                placeholderTextColor="#DEDEDE"
                placeholder="Name"
                fontFamily={SF_PRO_DISPLAY_MEDIUM}
                fontSize={16}
                minLength={3}
                maxLength={30}
                style={styles.input}
                value={this.state.user.name || ''}
                onChangeText={(text) => {
                  this.onChange('name', text);
                }}
              />
              <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.label}>
                Email Id
              </AppText>
              <AppTextInput
                removeLeftSpace={true}
                placeholderTextColor="#DEDEDE"
                placeholder="Email Id"
                fontFamily={SF_PRO_DISPLAY_MEDIUM}
                fontSize={16}
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
                value={this.state.user.email || ''}
                onChangeText={(text) => {
                  this.onChange('email', text);
                }}
              />
              <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.label}>
                Mobile Number
              </AppText>
              <AppTextInput
                removeLeftSpace={true}
                placeholderTextColor="#DEDEDE"
                placeholder="Mobile Number"
                fontFamily={SF_PRO_DISPLAY_MEDIUM}
                fontSize={16}
                style={[styles.input, styles.disable]}
                color="gray"
                editable={false}
                value={this.state.user.mobile || ''}
              />
              <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.label}>
                Location
              </AppText>

              <AppDropDown
                style={[styles.input]}
                titleStyle={styles.dropDown}
                disabled={pageProps.fromCart ? true : false}
                fontSize={16}
                removeLeftIcon={true}
                rightIconSize={28}
                title={this.state.selectedLocation.cityName}
                onPress={this.selectLocation}
              />
              <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.label}>
                Community
              </AppText>
              <AppDropDown
                style={[styles.input]}
                titleStyle={styles.dropDown}
                disabled={pageProps.fromCart ? true : false}
                fontSize={16}
                removeLeftIcon={true}
                rightIconSize={28}
                title={this.state.selectedCommunity.name}
                onPress={this.selectCommunity}
              />
              <View style={styles.addressContainer}>
                <View style={styles.blockDropdown}>
                  <AppText
                    fontType={SF_PRO_DISPLAY_MEDIUM}
                    style={styles.label}>
                    {this.state.selectedCommunity.name === 'Other Community'
                      ? 'Community Name'
                      : 'Tower/Block'}
                  </AppText>

                  {!this.state.isFlatDetailAvailable ||
                  this.state.selectedCommunity.name === 'Other Community' ? (
                    <AppTextInput
                      removeLeftSpace={true}
                      placeholderTextColor="#DEDEDE"
                      placeholder={
                        this.state.selectedCommunity.name === 'Other Community'
                          ? 'Community Name'
                          : 'Tower/Block'
                      }
                      fontFamily={SF_PRO_DISPLAY_MEDIUM}
                      fontSize={16}
                      style={[styles.input]}
                      value={this.state.user.addressFlat || ''}
                      onChangeText={(text) => {
                        this.onChange('addressFlat', text);
                      }}
                    />
                  ) : (
                    <AppDropDown
                      style={[styles.input]}
                      titleStyle={
                        this.state.user.addressFlat
                          ? styles.dropDown
                          : styles.inActiveDropDown
                      }
                      fontSize={16}
                      removeLeftIcon={true}
                      rightIconSize={28}
                      title={
                        this.state.user.addressFlat
                          ? this.state.user.addressFlat
                          : 'Select here'
                      }
                      onPress={this.openTower}
                    />
                  )}
                </View>
                <View style={styles.houseDropdown}>
                  <AppText
                    fontType={SF_PRO_DISPLAY_MEDIUM}
                    style={styles.label}>
                    {this.state.selectedCommunity.name === 'Other Community'
                      ? 'Tower & Flat'
                      : 'Flat/House no.'}
                  </AppText>
                  {!this.state.isFlatDetailAvailable ||
                  this.state.selectedCommunity.name === 'Other Community' ? (
                    <AppTextInput
                      removeLeftSpace={true}
                      placeholderTextColor="#DEDEDE"
                      placeholder={
                        this.state.selectedCommunity.name === 'Other Community'
                          ? 'Tower & Flat'
                          : 'Flat/House no.'
                      }
                      fontFamily={SF_PRO_DISPLAY_MEDIUM}
                      fontSize={16}
                      style={[styles.input]}
                      value={this.state.user.addressWing || ''}
                      onChangeText={(text) => {
                        this.onChange('addressWing', text);
                      }}
                    />
                  ) : (
                    <AppDropDown
                      style={[styles.input]}
                      fontSize={16}
                      removeLeftIcon={true}
                      rightIconSize={28}
                      titleStyle={
                        this.state.user.addressWing
                          ? styles.dropDown
                          : styles.inActiveDropDown
                      }
                      title={
                        this.state.user.addressWing
                          ? this.state.user.addressWing
                          : 'Select here'
                      }
                      onPress={this.openFlat}
                    />
                  )}
                </View>
              </View>
              <AppButton
                text="Save"
                style={styles.btnSave}
                textStyle={styles.saveText}
                onPress={this.save}
                isLoading={this.state.isLoading}
              />
              <View style={{paddingVertical: '4%', alignItems: 'center'}}>
                <AppText
                  style={{textAlign: 'center', fontSize: 16}}
                  onPress={() =>
                    Linking.openURL('mailto:support@dusminute.com')
                  }>
                  *If you are unable to find your flat details, please write to
                  us at support@dusminute.com.
                </AppText>
              </View>
            </View>
          </KeyboardAwareScrollView>
          <Toast
            ref={(toast) => (this.toast = toast)}
            style={{backgroundColor: 'red'}}
            textStyle={{color: 'white', fontFamily: SF_PRO_DISPLAY}}
            positionValue={160}
            fadeInDuration={750}
            fadeOutDuration={1000}
          />
        </View>
      </MasterView>
    );
  }
}
