import React, {Component} from 'react';
import {
  Image,
  View,
  TouchableOpacity,
  DeviceEventEmitter,
  BackHandler,
  Platform,
} from 'react-native';
import {
  MasterView,
  AppText,
  AppTextInput,
  AppButton,
  AppIcon,
  logEvent,
  ANALYTICS,
  COMMUNITY_CHANGE,
} from '../../components/shared';
import styles from './style';
import {SF_PRO_DISPLAY_BOLD, SECONDRY_COLOR} from '../shared/AppTheme';
import {getUser, setUser, setCity, getCity} from '../../utilities/AppStorage';
import Service from '../../utilities/Service';

var pageProps = {};
export default class SelectSociety extends Component {
  constructor(props) {
    super(props);
    pageProps = props.route.params || {};
    this.state = {selectedCommunity: {}, selectedLocation: {}, user: {}};
    this.done = this.done.bind(this);
    this.onSelectCommunity = this.onSelectCommunity.bind(this);
    this.onSelectLocation = this.onSelectLocation.bind(this);
    this.selectCommunityConfirm = this.selectCommunityConfirm.bind(this);
    this._onUserLogin = this._onUserLogin.bind(this);
    this.onBackPress = this.onBackPress.bind(this);

    // console.log('LOCATION', this.state.selectedLocation);
  }
  componentWillUnmount() {
    if (Platform.OS == 'android') {
      BackHandler.removeEventListener('hardwareBackPress', this.onBackPress);
    }
  }
  componentDidMount() {
    if (Platform.OS == 'android') {
      BackHandler.addEventListener('hardwareBackPress', this.onBackPress);
    }

    logEvent(ANALYTICS.SelectSociety, ANALYTICS.SelectSociety);
    getUser().then((dbUser) => {
      console.log('dbUserssss', dbUser);
      if (dbUser != null) {
        var user = JSON.parse(dbUser);
        if (user.communityId && user.cityId) {
          this.setState({
            user,
            selectedCommunity: user.communityId,
            selectedLocation: user.cityId,
          });
          setCity(user.cityId);
        } else {
          this.setState({
            user,
          });
        }
      }
    });
  }

  onBackPress() {
    if (this.state.isActive) {
      Alert.alert('Exit App', 'Are you sure you want to exit the app?', [
        {
          text: 'No',
          onPress: () => null,
          style: 'cancel',
        },
        {text: 'YES', onPress: () => BackHandler.exitApp()},
      ]);
      return true;
    }
  }

  done() {
    if (!this.state.selectedLocation.cityName) {
      alert('Select city');
    } else if (!this.state.selectedCommunity.name) {
      alert('Select community');
    } else {
      // this.props.navigation.replace("SignUp", {selectedCommunity: this.state.selectedCommunity });
      this.updateUser();
    }
  }
  _onUserLogin(data) {}
  updateUser() {
    var param = {
      operation: 'userProfileUpdate',
      params: {
        mobile: this.state.user.mobile,
        communityId: this.state.selectedCommunity._id,
        addressFlat: this.state.user.addressFlat || '',
        addressWing: this.state.user.addressWing || '',
        isFlatDetailAvailable:
          this.state.selectedCommunity.isFlatDetailAvailable || false,
      },
    };

    Service.postData(param, true).then((response) => {
      setUser(response.data);
      if (response.success) {
        console.log('UPDATEUSERAPIRES', response);
        this._onUserLogin(response.data);
        global.community = this.state.selectedCommunity.name;
        global.isNonRetail = this.state.selectedCommunity.nonRetail;
        this.props.navigation.reset({
          routes: [{name: 'Home'}],
        });

        DeviceEventEmitter.emit(COMMUNITY_CHANGE);
      }
    });
  }

  onSelectCommunity(selectedCommunity) {
    this.setState({selectedCommunity: selectedCommunity});
  }

  onSelectLocation(selectedLocation) {
    this.setState({selectedLocation: selectedLocation});
    setCity(selectedLocation);
  }

  selectCommunity() {
    this.props.navigation.push('SelectCommunity', {
      selectedLocation: this.state.selectedLocation,
      onSelectCommunity: this.onSelectCommunity,
    });
  }

  selectLocation() {
    this.props.navigation.push('SelectLocation', {
      onSelectLocation: this.onSelectLocation,
    });
  }

  selectCommunityConfirm() {
    if (this.state.selectedLocation.hasOwnProperty('cityName')) {
      this.selectCommunity();
    } else {
      alert('Please select location');
    }
  }

  render() {
    return (
      <MasterView style={styles.container}>
        <Image
          style={styles.logo}
          source={require('../../images/launchlogo.png')}
          resizeMode="contain"
        />
        <AppText
          style={styles.selectSocietyText}
          fontType={SF_PRO_DISPLAY_BOLD}>
          Select your society
        </AppText>
        <TouchableOpacity
          style={{alignSelf: 'stretch'}}
          onPress={() => this.selectLocation()}>
          <AppTextInput
            pointerEvents="none"
            editable={false}
            clickable={false}
            style={styles.apartmentInput}
            leftIconName="map-marker-alt"
            value={
              Object.keys(this.state.selectedLocation).length > 0 &&
              this.state.selectedLocation.cityName
                ? this.state.selectedLocation.cityName
                : ''
            }
            placeholder="Select city"
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={{alignSelf: 'stretch'}}
          onPress={() => this.selectCommunityConfirm()}>
          <AppTextInput
            pointerEvents="none"
            editable={false}
            clickable={false}
            style={styles.apartmentInput}
            leftIconName="map-marker-alt"
            value={
              Object.keys(this.state.selectedCommunity).length > 0 &&
              this.state.selectedCommunity.name
                ? this.state.selectedCommunity.name
                : ''
            }
            placeholder="Select community"
          />
        </TouchableOpacity>
        <AppButton
          style={styles.button}
          textStyle={styles.btnDone}
          text="Done"
          onPress={this.done}
        />
      </MasterView>
    );
  }
}
