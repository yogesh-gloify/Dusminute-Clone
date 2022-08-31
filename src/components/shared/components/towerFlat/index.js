import React, {Component} from 'react';
import {View, FlatList, TouchableOpacity} from 'react-native';
import styles from './style';
import {
  MasterView,
  AppText,
  Header,
  LeftActionType,
  Progressbar,
} from '../../../shared';
import Service from '../../../../utilities/Service';
import {SF_PRO_DISPLAY_MEDIUM, PRIMARY_COLOR} from '../../AppTheme';
import {logEvent, ANALYTICS} from '../../SharedType';

var pageProps = {};
export default class TowerFlatSelection extends Component {
  constructor(props) {
    super(props);
    pageProps = props.route.params || {};
    this.state = {
      options: [],
      isLoading: true,
    };
    this.onSelectOption = this.onSelectOption.bind(this);
  }

  componentDidMount() {
    console.log('TowerFlatSelectionpprops', pageProps);
    var param = {};
    if (pageProps.towerId) {
      {
        logEvent(ANALYTICS.SelectFlat, ANALYTICS.SelectFlat);
        param = {
          operation: 'flat',
          params: {towerId: pageProps.towerId},
        };
      }
    } else {
      logEvent(ANALYTICS.SelectTower, ANALYTICS.SelectTower);
      param = {
        operation: 'tower',
        params: {
          communityId: pageProps.communityId,
        },
      };
    }

    Service.postData(param).then((response) => {
      if (response.success) {
        this.setState({options: response.data, isLoading: false});
      }
    });
  }

  onSelectOption(option) {
    pageProps.onSelectOption(option);
    this.props.navigation.goBack();
  }

  optionRenderItem(item) {
    return (
      <TouchableOpacity
        style={styles.optionContainer}
        onPress={() => this.onSelectOption(item)}>
        <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.option}>
          {pageProps.towerId ? item.flat : item.tower}
        </AppText>
      </TouchableOpacity>
    );
  }

  render() {
    return (
      <MasterView>
        <Header
          title={pageProps.title}
          headerTitle={styles.headerTitle}
          leftAction={LeftActionType.back}
          navigation={this.props.navigation}
        />
        <View style={styles.mainContainer}>
          {!this.state.isLoading ? (
            <FlatList
              data={this.state.options}
              showsVerticalScrollIndicator={false}
              renderItem={({item}) => this.optionRenderItem(item)}
              keyExtractor={(item) => item._id}
              ItemSeparatorComponent={() => <View style={styles.divider} />}
            />
          ) : (
            <View style={styles.progrssBar}>
              <Progressbar color={PRIMARY_COLOR} size="small" />
            </View>
          )}
        </View>
      </MasterView>
    );
  }
}
