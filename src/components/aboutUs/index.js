import React, {Component} from 'react';
import {Image, ScrollView, TouchableOpacity, Linking} from 'react-native';
import {MasterView, Header, AppText, LeftActionType} from '../shared';
import styles from './style';
import {SF_PRO_DISPLAY, SF_PRO_DISPLAY_BOLD} from '../shared/AppTheme';

export default class AboutUs extends Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <MasterView>
        <Header
          title="About Us"
          headerTitle={styles.headerTitle}
          leftAction={LeftActionType.back}
          navigation={this.props.navigation}
        />
        <ScrollView style={styles.container}>
          <Image
            source={require('../../images/aboutus.jpeg')}
            resizeMode="cover"
            style={styles.imgContainer}
          />
          <AppText style={styles.aboutDesc} fontType={SF_PRO_DISPLAY}>
            Dusminute is India's first hyperlocal managed living platform which
            brings all the amenities and requirements of residents at their
            doorstep. With our stores located within the community complexes
            offering retail (grocery, dairy, fruits, vegetables & household
            items) and mobile app for delivery and all other home services (via
            subscription and group buying), we are redefining the modern urban
            living by providing hotel like convenience at home.
          </AppText>
          <TouchableOpacity
            style={styles.linkContainer}
            onPress={() =>
              Linking.openURL('https://www.dusminute.com/privacy-policy')
            }>
            <AppText style={styles.linkText} fontType={SF_PRO_DISPLAY_BOLD}>
              Privacy Policy
            </AppText>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.linkContainer}
            onPress={() =>
              Linking.openURL('https://www.dusminute.com/terms-of-service')
            }>
            <AppText style={styles.linkText} fontType={SF_PRO_DISPLAY_BOLD}>
              Terms & Conditions
            </AppText>
          </TouchableOpacity>
        </ScrollView>
      </MasterView>
    );
  }
}
