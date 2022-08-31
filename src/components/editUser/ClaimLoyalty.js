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
export default class ClaimLoyalty extends Component {
  constructor(props) {
    super(props);
    pageProps = props.route.params;
    this.state = {
      user: pageProps.user,
      selectedTower: {},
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

      this.setState({isLoading: true}, () => {
        Service.loyaltyRequestMail({
          name,
          emailId: email,
          mobile,
          community: communityId,
          tower: addressFlat,
          flat: addressWing,
        }).then((respose) => {
          console.log(
            'reqloyyy',
            name,
            email,
            communityId,
            mobile,
            addressFlat,
            addressWing,
          );
          console.log('claimloyyyyy', respose);
          if (respose.success) {
            this.props.navigation.navigate('LoyaltyClaimSubmit');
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
    if (this.state.selectedTower)
      this.props.navigation.push('TowerFlatSelection', {
        title: 'Select flat',
        towerId: this.state.selectedTower._id,
        onSelectOption: this.onFlatSelect,
      });
    else this.toast.show('Please select your Tower', 2000);
  }

  onTowerSelect(towerSelect) {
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
                text="Claim"
                style={styles.btnSave}
                textStyle={styles.saveText}
                onPress={this.save}
                isLoading={this.state.isLoading}
              />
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
