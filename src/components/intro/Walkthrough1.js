import React, {Component} from 'react';
import {Image, View, Text, StatusBar} from 'react-native';
import {MasterView, AppText, logEvent, ANALYTICS} from '../shared';
import AppIntroSlider from 'react-native-app-intro-slider';
import styles from './style';
import theme from './../../styles/theme';

const slides = [
  {
    key: '1',
    title: '',
    text: 'Home Delivery within minutes \nfrom your own apartment store!',
    image: require('../../images/intro1.png'),
  },
  {
    key: '2',
    title: '',
    text: 'Dedicated Home Services Helpdesk \n for your apartment complex !',
    image: require('../../images/intro2.png'),
  },
  {
    key: '3',
    title: '',
    text: 'Exclusive events, offers & experiences \nfor your community !',
    image: require('../../images/intro3.png'),
  },
];

export default class Walkthrough1 extends Component {
  constructor(props) {
    super(props);
    this.renderItem = this.renderItem.bind(this);
    this.onDone = this.onDone.bind(this);
    this.renderNextButton = this.renderNextButton.bind(this);
    this.renderDoneButton = this.renderDoneButton.bind(this);
  }

  componentDidMount() {
    logEvent(ANALYTICS.Walkthrough, ANALYTICS.Walkthrough);
  }

  renderItem({item}) {
    return (
      <View style={styles.slide}>
        <Image
          style={styles.walkthroughImage}
          source={item.image}
          resizeMode="stretch"
        />
        <View style={styles.walkContainer}>
          <AppText style={styles.walkText}>{item.text}</AppText>
        </View>
      </View>
    );
  }

  renderNextButton() {
    return (
      <View style={styles.buttonContainer}>
        <AppText style={styles.buttonTex}>Next</AppText>
      </View>
    );
  }

  renderDoneButton() {
    return (
      <View style={styles.buttonContainer}>
        <AppText style={styles.buttonTex}>Got it!</AppText>
      </View>
    );
  }

  onDone() {
    this.props.navigation.replace('SignIn');
  }

  render() {
    return (
      <>
        <StatusBar backgroundColor={theme.colors.primary} />
        <MasterView style={styles.container}>
          <AppIntroSlider
            activeDotStyle={styles.activeDotStyle}
            dotStyle={styles.dotstyle}
            renderItem={this.renderItem}
            data={slides}
            renderNextButton={this.renderNextButton}
            renderDoneButton={this.renderDoneButton}
            onDone={this.onDone}
          />
        </MasterView>
      </>
    );
  }
}
