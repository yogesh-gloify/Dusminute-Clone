import React, {Component} from 'react';
import {View, Linking} from 'react-native';
import {
  MasterView,
  Header,
  AppText,
  LeftActionType,
  AppButton,
} from '../shared';
import styles from './style';
import {WebView} from 'react-native-webview';
import Service from '../../utilities/Service';

var pageProps = {};
export default class ServiceSection extends Component {
  constructor(props) {
    super(props);
    pageProps = props.route.params || {};
    this.onMessage = this.onMessage.bind(this);
  }

  onMessage(message) {
    console.log('Message', message);
  }
  onPress() {
    console.log('pagePropspageProps', pageProps);
    Linking.openURL(pageProps?.service?.webUrl || 'https://www.dusminute.com/');
  }

  render() {
    const webzoom =
      "const meta = document.createElement('meta'); " +
      "meta.setAttribute('content', 'width=device-width, initial-scale=0.72, maximum-scale=0.72, user-scalable=0'); " +
      "meta.setAttribute('name', 'viewport'); " +
      "document.getElementsByTagName('head')[0].appendChild(meta); " +
      'true; ';
    return (
      <MasterView>
        <Header
          title={pageProps.service.title}
          headerTitle={styles.headerTitle}
          leftAction={LeftActionType.back}
          navigation={this.props.navigation}
        />
        <WebView
          source={{html: pageProps.service.description}}
          injectedJavaScript={webzoom}
          scalesPageToFit={true}
          // containerStyle={styles.webPage}
          onMessage={this.onMessage}
          // style={{
          //     width: width,
          //     height: 300
          // }}
        />
        {!pageProps.service?.isComingSoon && (
          <AppButton text="Order Now" onPress={this.onPress} />
        )}
      </MasterView>
    );
  }
}
