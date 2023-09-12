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
    id: '1',
    name: 'Brigade Cosmopolis',
    address: 'Whitefield, Bangalore',
  },
  {
    id: '2',
    name: 'Brigad Cosmopolis',
    address: 'Whitefield, Bangalore',
  },
  {
    id: '3',
    name: 'Brigade Cosmopolis',
    address: 'Whitefield, Bangalore',
  },
];

var pageProps = {};
export default class SelectCommunity extends Component {
  constructor(props) {
    super(props);
    pageProps = props.route.params || {};
    this.state = {
      search: '',
      communityList: [],
      community: [],
      location: pageProps.selectedLocation.cityName,
      isLoading: true,
      otherCommunity: {},
    };
    this.renderItem = this.renderItem.bind(this);
    this.onSearch = this.onSearch.bind(this);
    this.onSelectCommunity = this.onSelectCommunity.bind(this);
    console.log('SOURCE', pageProps);
  }

  componentDidMount() {
    logEvent(ANALYTICS.SelectCommunity, ANALYTICS.SelectCommunity);
    this.fetchCommunity();
  }

  onSearch(text) {
    var filter = this.state.communityList.filter((item) => {
      return item.name.toLocaleUpperCase().includes(text.toLocaleUpperCase());
    });
    this.setState({
      search: text,
      community: filter,
    });
  }

  onSelectCommunity(item) {
    console.log('com#', item);
    pageProps.onSelectCommunity(item);
    this.props.navigation.goBack();
  }

  fetchCommunity() {
    var param = {
      operation: 'communityByCityId',
      params: {
        cityId: pageProps.selectedLocation.cityId,
      },
    };

    Service.postData(param, true).then((response) => {
      if (response.success) {
        var otherCommunity = response.data.filter(
          (x) => x.name == OtherCommumity,
        )[0];
        this.setState({
          community: response.data,
          communityList: response.data,
          isLoading: false,
          otherCommunity,
        });
      } else {
      }
    });
  }

  renderItem({item, index, separators}) {
    if (this.state.search) {
      return (
        <TouchableOpacity
          activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
          key={index}
          onPress={() => this.onSelectCommunity(item)}>
          <View style={styles.itemContainer}>
            <Image
              style={styles.image}
              source={{uri: item.image}}
              resizeMode="contain"
            />
            <View style={styles.rightSection}>
              {/* <AppText fontType={NUNITO_SANS} adjustSpacing={true} style={styles.title}>{item.name}</AppText> */}
              <Highlighter
                style={styles.title}
                highlightStyle={{color: YELLOW_COLOR}}
                searchWords={[this.state.search]}
                textToHighlight={item.name}
              />
              <AppText
                fontType={SF_PRO_DISPLAY}
                adjustSpacing={true}
                style={styles.address}>
                {item.address}
              </AppText>
            </View>
          </View>
        </TouchableOpacity>
      );
    } else {
      return null;
    }
  }

  renderOtherItem() {
    var {otherCommunity} = this.state;

    return (
      <View>
        {otherCommunity != undefined && (
          <View style={styles.noSocityContainer}>
            <TouchableOpacity
              onPress={() => this.onSelectCommunity(this.state.otherCommunity)}>
              <View style={styles.itemContainer}>
                <Image
                  style={styles.image}
                  source={{uri: otherCommunity.image}}
                  resizeMode="contain"
                />
                <View style={styles.rightSection}>
                  <AppText adjustSpacing={true} style={styles.title}>
                    {otherCommunity.name}
                  </AppText>
                  <AppText
                    fontType={SF_PRO_DISPLAY}
                    adjustSpacing={true}
                    style={styles.address}>
                    {otherCommunity.address}
                  </AppText>
                </View>
              </View>
            </TouchableOpacity>
            <View style={styles.divider} />
            <View style={styles.otherContainerView}>
              <View style={styles.otherContainer}>
                <AppText adjustSpacing={true} style={styles.noSocityMsg}>
                  No Society with the name '
                  <AppText adjustSpacing={true} style={styles.socity}>
                    {this.state.search}
                  </AppText>
                  ' found in {this.state.location}.
                </AppText>
              </View>
              <View style={[styles.otherContainer, {width: '85%'}]}>
                <AppText adjustSpacing={true} style={styles.noSocityMsg}>
                  It seems your apartment doesn't have Dusminute store.
                  <AppText adjustSpacing={true} style={styles.noSocityMsg}>
                    {` Select 'Other' `}
                  </AppText>
                  {` & explore the services available. `}
                </AppText>
              </View>
            </View>
          </View>
        )}
      </View>
    );
  }

  render() {
    return (
      <MasterView style={styles.container}>
        {/* <Header headerTitle={styles.header} isTitleCenter={true} leftAction={LeftActionType.none} title="Select your Community" navigation={this.props.navigation}/> */}
        <AppText adjustSpacing={true} style={styles.header}>
          Select your Community
        </AppText>
        <AppTextInput
          style={styles.searchInput}
          placeholderTextColor="#9ea4af"
          leftIconName="search"
          placeholder="Search for your community"
          onChangeText={this.onSearch}
          autoFocus
        />
        <KeyboardAwareScrollView contentContainerStyle={{flexGrow: 1}}>
          {this.state.isLoading ? (
            <View style={styles.progrssBar}>
              <Progressbar color={PRIMARY_COLOR} size="small" />
            </View>
          ) : (
            <View style={styles.listSection}>
              {this.state.community.length > 0 ? (
                <FlatList
                  data={this.state.community}
                  renderItem={this.renderItem}
                  keyExtractor={(item) => item._id.toString()}
                  ItemSeparatorComponent={() => {
                    return (
                      <>
                        {this.state.search ? (
                          <View style={styles.divider} />
                        ) : null}
                      </>
                    );
                  }}
                />
              ) : (
                this.renderOtherItem()
              )}
            </View>
          )}
        </KeyboardAwareScrollView>
      </MasterView>
    );
  }
}
