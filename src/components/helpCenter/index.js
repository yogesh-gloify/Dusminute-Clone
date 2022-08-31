import React, {Component} from 'react';
import {View, ScrollView, TouchableOpacity} from 'react-native';
import {
  MasterView,
  Header,
  AppText,
  LeftActionType,
  AppIcon,
  IconType,
  logEvent,
  ANALYTICS,
} from '../shared';
import styles from './style';
import {
  SF_PRO_DISPLAY,
  PRIMARY_COLOR,
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY_MEDIUM,
  TOUCHABLE_ACTIVE_OPACITY,
} from '../shared/AppTheme';

export default class HelpCenter extends Component {
  constructor(props) {
    super(props);
    this.onGeneralQueries = this.onGeneralQueries.bind(this);
    this.onFaqs = this.onFaqs.bind(this);
  }

  componentDidMount() {
    logEvent(ANALYTICS.HelpCenter, ANALYTICS.HelpCenter);
  }

  onPreviousOrderIssue() {
    this.props.navigation.navigate('OrderHistory');
  }
  onGeneralQueries() {
    this.props.navigation.push('NeedHelp');
  }

  onFaqs() {
    this.props.navigation.push('Faq');
  }

  render() {
    return (
      <MasterView>
        <Header
          title="Help Center"
          headerTitle={styles.headerTitle}
          leftAction={LeftActionType.back}
          navigation={this.props.navigation}
        />
        <View style={styles.container}>
          <ScrollView>
            <TouchableOpacity
              activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
              style={[styles.actionButton, styles.btnPreviousOrder]}
              onPress={this.onPreviousOrderIssue.bind(this)}>
              <AppText fontType={SF_PRO_DISPLAY} style={styles.btnText}>
                Have issues with home delivery orders or services
              </AppText>
              <AppIcon
                iconType={IconType.materialIcons}
                name="keyboard-arrow-right"
                color={PRIMARY_COLOR}
                size={28}
              />
            </TouchableOpacity>
            {/* <TouchableOpacity activeOpacity={TOUCHABLE_ACTIVE_OPACITY} style={[styles.actionButton, styles.btnfaq]} onPress={() => this.props.navigation.navigate('DMOrderHistory')}>
                            <AppText fontType={SF_PRO_DISPLAY} style={styles.btnText}>Have issue with DM 24/7 store orders</AppText>
                            <AppIcon iconType={IconType.materialIcons} name="keyboard-arrow-right"  color={PRIMARY_COLOR} size={28} />
                        </TouchableOpacity> */}
            <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.otherHelp}>
              Help with other Queries
            </AppText>
            <TouchableOpacity
              activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
              style={[styles.actionButton, styles.btnOtherHelp]}
              onPress={this.onGeneralQueries}>
              <AppText fontType={SF_PRO_DISPLAY} style={styles.btnText}>
                General Queries
              </AppText>
              <AppIcon
                iconType={IconType.materialIcons}
                name="keyboard-arrow-right"
                color={PRIMARY_COLOR}
                size={28}
              />
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
              style={[styles.actionButton, styles.btnfaq]}
              onPress={this.onFaqs}>
              <AppText fontType={SF_PRO_DISPLAY} style={styles.btnText}>
                FAQs
              </AppText>
              <AppIcon
                iconType={IconType.materialIcons}
                name="keyboard-arrow-right"
                color={PRIMARY_COLOR}
                size={28}
              />
            </TouchableOpacity>
          </ScrollView>
        </View>
      </MasterView>
    );
  }
}
