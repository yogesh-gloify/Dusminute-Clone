import React, {Component} from 'react';
import {
  View,
  FlatList,
  Image,
  TouchableOpacity,
  DeviceEventEmitter,
  AppState,
} from 'react-native';
import {
  MasterView,
  Header,
  CardView,
  LeftActionType,
  RightActionType,
  AppText,
  Progressbar,
  logEvent,
  ANALYTICS,
  COMMUNITY_CHANGE,
} from '../shared';
import styles from './style';
import {
  YELLOW_COLOR,
  SF_PRO_DISPLAY_MEDIUM,
  SF_PRO_DISPLAY_BOLD,
  TOUCHABLE_ACTIVE_OPACITY,
  SF_PRO_DISPLAY_SEMIBOLD,
  PRIMARY_COLOR,
} from '../shared/AppTheme';
import Service from '../../utilities/Service';
import moment from 'moment';
import {getUser} from '../../utilities/AppStorage';

export default class Events extends Component {
  constructor(props) {
    super(props);
    this.state = {events: [], title: '', isLoading: true};
    this.handleAppStateChange = this.handleAppStateChange.bind(this);
  }

  componentDidMount() {
    logEvent(ANALYTICS.Events, ANALYTICS.Events);
    this.initPage();
    this.changeCommunity = DeviceEventEmitter.addListener(
      COMMUNITY_CHANGE,
      this.onChangeCommunity.bind(this),
    );
    this.focustPageListner = this.props.navigation.addListener('focus', () => {
      this.initPage();
    });
    AppState.addEventListener('change', this.handleAppStateChange);
  }

  componentWillUnmount() {
    if (this.changeCommunity) this.changeCommunity.remove();
    AppState.removeEventListener('change', this.handleAppStateChange);
  }

  handleAppStateChange(nextAppState) {
    if (nextAppState === 'active') {
      this.initPage();
    }
  }

  initPage() {
    getUser().then((dbUser) => {
      if (dbUser != null) {
        var user = JSON.parse(dbUser);
        this.setState({
          title: user.communityId.name,
          isDropdown: user.communityId.nonRetail,
        });
      }
    });
    this.getEventList();
  }

  onChangeCommunity() {
    this.initPage();
  }

  getEventList() {
    Service.getEventList().then((response) => {
      if (response.success) {
        this.setState({events: response.data.list, isLoading: false});
      }
    });
  }

  goDetaile(item) {
    this.props.navigation.push('EventDetails', {event: item});
  }

  eventsRenderItem(item) {
    var eventSDate = moment(item.start_date).isSame(item.end_date, 'month')
      ? `${moment(item.start_date).format('MMM DD')}-${moment(
          item.end_date,
        ).format('DD')}`
      : `${moment(item.start_date).format('MMM DD')}-${moment(
          item.end_date,
        ).format('MMM DD')}`;
    var price =
      item.event_type == 'A'
        ? item.typeA.price
        : item.typeB[0].category_price - item.typeB[0].category_discount_price;
    var catDisPrice =
      item.event_type == 'B' ? item.typeB[0].category_price : '';
    var discount =
      item.event_type == 'B'
        ? (item.typeB[0].category_discount_price /
            item.typeB[0].category_price) *
          100
        : 0;
    const isFuture = moment(item.start_date) > new Date();
    return (
      <CardView style={styles.cardView}>
        <TouchableOpacity
          activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
          onPress={() => this.goDetaile(item)}>
          <Image style={styles.event} source={{uri: item.image}} />
          {/* <View style={{ flexDirection: "row", alignItems: "center" }}> */}
          {isFuture ? (
            <AppText
              fontType={SF_PRO_DISPLAY_MEDIUM}
              style={[styles.status, styles.upcomingStatus]}>
              UPCOMING
            </AppText>
          ) : (
            <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.status}>
              LIVE
            </AppText>
          )}
          <View style={styles.eventTitleContainer}>
            <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.eventName}>
              {item.name}
            </AppText>
            {/*discount > 0 ? 
                    <View>
                        <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.offer}>{discount}% OFF</AppText>
                    </View>: null */}
          </View>
          {/* </View> */}
          <View style={styles.bottomContainer}>
            <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.date}>
              {eventSDate}
            </AppText>
            {/* <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={[styles.date, styles.bullet]}>{`\u2022`}</AppText>
                    <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.date}>{item.event_type == "A" ? item.typeA.max_count - item.count : 0} entries left</AppText> */}
            <View style={styles.priceContainer}>
              {/* <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.price}>{`${catDisPrice && ("₹ " + catDisPrice)}`}</AppText> */}
              <AppText
                fontType={SF_PRO_DISPLAY_SEMIBOLD}
                style={styles.offerPrice}>
                ₹ {price}
              </AppText>
            </View>
          </View>
        </TouchableOpacity>
      </CardView>
    );
  }

  render() {
    let rightActions = [
      {
        type: RightActionType.search,
      },
    ];
    return (
      <MasterView>
        <Header
          title={this.state.title}
          headerTitle={styles.headerTitle}
          leftIconColor={YELLOW_COLOR}
          leftAction={LeftActionType.location}
          navigation={this.props.navigation}
          rightActions={rightActions}
        />
        {/* <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.eventName}>
          Launching soon
        </AppText> */}
        <Image source={{uri:
        'https://dusminutefilestore.s3.ap-south-1.amazonaws.com/generals/launching_soon.png'}}
        style={styles.launchingSoonImage}>
          </Image>
        {/* <View style={styles.mainContainer}>
          {this.state.isLoading ? (
            <View style={styles.progrssBar}>
              <Progressbar color={PRIMARY_COLOR} size="small" />
            </View>
          ) : (
            <FlatList
              contentContainerStyle={{ marginTop: 12, paddingBottom: 50 }}
              data={this.state.events}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => this.eventsRenderItem(item)}
              keyExtractor={(item) => item.id.toString()}
            />
          )}
        </View> */}
      </MasterView>
    );
  }
}
