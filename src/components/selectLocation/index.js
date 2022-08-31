import React, {Component} from 'react';
import {
  FlatList,
  View,
  Image,
  TouchableOpacity,
  TouchableHighlight,
} from 'react-native';
import {
  MasterView,
  Header,
  AppTextInput,
  AppText,
  Progressbar,
} from '../shared';
import {
  LeftActionType,
  logEvent,
  ANALYTICS,
  OtherCommumity,
} from '../shared/SharedType';
import styles from './style';
import {
  SECONDRY_COLOR,
  YELLOW_COLOR,
  TOUCHABLE_ACTIVE_OPACITY,
  SF_PRO_DISPLAY,
  NUNITO_SANS,
  PRIMARY_COLOR,
} from '../shared/AppTheme';
import Highlighter from 'react-native-highlight-words';
import Service from '../../utilities/Service';
import {
  KeyboardAwareFlatList,
  KeyboardAwareScrollView,
} from 'react-native-keyboard-aware-scroll-view';

const DATA = [
  {
    id: 1,
    name: 'Location 1',
    address: 'Location desc',
  },
  {
    id: 2,
    name: 'Location 2',
    address: 'Location desc',
  },
  {
    id: 3,
    name: 'Location 3',
    address: 'Location desc',
  },
];

var pageProps = {};
export default class SelectLocation extends Component {
  constructor(props) {
    super(props);
    pageProps = props.route.params || {};
    this.state = {
      search: '',
      locationsList: [],
      locations: [],
      isLoading: true,
      otherCommunity: {},
    };
    this.renderItem = this.renderItem.bind(this);
    this.onSearch = this.onSearch.bind(this);
    this.onSelectLocation = this.onSelectLocation.bind(this);
  }

  componentDidMount() {
    logEvent(ANALYTICS.SelectCommunity, ANALYTICS.SelectCommunity);
    this.fetchLocations();
  }

  onSearch(text) {
    var filter = this.state.locationsList.filter((item) => {
      return item.cityName
        .toLocaleUpperCase()
        .includes(text.toLocaleUpperCase());
    });
    this.setState({
      search: text,
      locations: filter,
    });
  }

  onSelectLocation(item) {
    // console.log('com#', item);
    pageProps.onSelectLocation(item);
    this.props.navigation.goBack();
  }

  fetchLocations() {
    // this.setState({
    //   locations: DATA,
    //   locationsList: DATA,
    //   isLoading: false,
    // });

    var param = {
      operation: 'cityList',
    };

    Service.postData(param, true).then((response) => {
      if (response.success) {
        this.setState({
          locations: response.data,
          locationsList: response.data,
          isLoading: false,
        });
      } else {
        console.log(response);
      }
    });
  }

  renderItem({item, index, separators}) {
    return (
      <TouchableOpacity
        activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
        key={index}
        onPress={() => this.onSelectLocation(item)}>
        <View style={styles.itemContainer}>
          {/* <Image
            style={styles.image}
            source={{uri: item.image}}
            resizeMode="contain"
          /> */}
          <View style={styles.rightSection}>
            <Highlighter
              style={styles.title}
              highlightStyle={{color: YELLOW_COLOR}}
              searchWords={[this.state.search]}
              textToHighlight={item.cityName}
            />
          </View>
        </View>
        <View style={styles.divider} />
      </TouchableOpacity>
    );
  }

  render() {
    return (
      <MasterView style={styles.container}>
        {/* <Header headerTitle={styles.header} isTitleCenter={true} leftAction={LeftActionType.none} title="Select your Community" navigation={this.props.navigation}/> */}
        <AppText adjustSpacing={true} style={styles.header}>
          Select your Location
        </AppText>
        <AppTextInput
          style={styles.searchInput}
          placeholderTextColor="#9ea4af"
          leftIconName="search"
          placeholder="Search for your location"
          onChangeText={this.onSearch}
        />
        <KeyboardAwareScrollView contentContainerStyle={{flexGrow: 1}}>
          {this.state.isLoading ? (
            <View style={styles.progrssBar}>
              <Progressbar color={PRIMARY_COLOR} size="small" />
            </View>
          ) : (
            <View style={styles.listSection}>
              {this.state.locations.length > 0 ? (
                <FlatList
                  data={this.state.locations.sort((a, b) =>
                    a.cityName.localeCompare(b.cityName),
                  )}
                  renderItem={this.renderItem}
                  keyExtractor={(item) => item._id.toString()}
                  // ItemSeparatorComponent={() => {
                  //   return <View style={styles.divider} />;
                  // }}
                />
              ) : (
                <AppText adjustSpacing={true} style={styles.header}>
                  No locations found at this time
                </AppText>
              )}
            </View>
          )}
        </KeyboardAwareScrollView>
      </MasterView>
    );
  }
}
