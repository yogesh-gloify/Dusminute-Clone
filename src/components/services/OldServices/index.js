import React, {Component} from 'react';
import moment from 'moment';
import {
  View,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Modal,
  DeviceEventEmitter,
  AppState,
  Image,
  Text,
  Platform,
} from 'react-native';
import Slider from 'react-native-slider';
import {
  MasterView,
  Header,
  AppText,
  AppButton,
  AppIcon,
  IconType,
  Progressbar,
  logEvent,
  ANALYTICS,
  COMMUNITY_CHANGE,
  CustomAlert,
  CART_CHANGE,
} from '../../shared';
import styles from '../../profile/style';
import {
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY,
  SF_PRO_DISPLAY_SEMIBOLD,
  HORIZONTALMARGIN,
  SF_PRO_DISPLAY_MEDIUM,
  SECONDRY_COLOR,
  PRODUC_COLOR,
  PRIMARY_COLOR,
  TOUCHABLE_ACTIVE_OPACITY,
} from '../../shared/AppTheme';
import Service, {enums} from '../../../utilities/Service';
export default class OldServiceOrders extends Component {
  constructor(props) {
    super(props);
    this.state = {
      oldOrders: [],
      isLoading: true,
    };
    this.oldOrderRender = this.oldOrderRender.bind(this);
  }
  componentDidMount() {
    Service.oldServiceOrders().then((res) => {
      this.setState({
        isLoading: false,
        oldOrders: res.data,
      });
    });
  }

  oldOrderRender({item, index}) {
    console.log(
      "itemsOld",item
    )
    return (
      <>
        <View style={styles.orderContainer}>
          <View style={styles.ordertDetailTile}>
            <AppIcon
              iconType={IconType.materialCommunityIcons}
              name="toolbox-outline"
              color="#868686"
              size={25}
            />
            <AppText fontType={SF_PRO_DISPLAY} style={styles.orderId}>
              Order ID:
              <AppText fontType={SF_PRO_DISPLAY} style={{fontSize: 15}}>
                {' '}
                #{item.id}
              </AppText>
            </AppText>

            <AppText
              fontType={SF_PRO_DISPLAY_MEDIUM}
              style={styles.orderStatus}>
              {item.isCancelled ? (
                <AppText
                  style={{...styles.orderStatus, color: '#D3455B'}}
                  fontType={SF_PRO_DISPLAY_MEDIUM}>
                  Cancelled
                </AppText>
              ) : (
                <AppText
                  style={styles.orderStatus}
                  fontType={SF_PRO_DISPLAY_MEDIUM}>
                  Delivered
                </AppText>
              )}
            </AppText>
          </View>
          <View style={[styles.orderStatusContainer]}>
            <View>
            
                <AppText fontType={SF_PRO_DISPLAY} style={styles.ordered}>
                  Ordered
                </AppText>
        
            </View>
            <View style={[styles.statusOrderSlideCenterContainer]}>
         
               {!item.isCancelled? <Slider
                  style={{width: '90%', height: 10, marginHorizontal: '5%'}}
                  minimumValue={0}
                  // {"1": "Under Process", "2": "Partner Assigned", "3": "Completed", "4": "Canceled"}
                  value={2}
                  maximumValue={2}
                  disabled={true}
                  minimumTrackTintColor={SECONDRY_COLOR}
                  thumbTintColor={SECONDRY_COLOR}
                  maximumTrackTintColor="#d8d8d8"
                  thumbStyle={{height: 8, width: 8}}
                />:null}
            
            </View>
            <View style={styles.rightContainer}>
            
                <AppText fontType={SF_PRO_DISPLAY} style={styles.ordered}>
                  Expected
                </AppText>
           
            </View>
          </View>
          <View
            style={[
              styles.orderStatusContainer,
              {justifyContent: 'space-between', marginTop: 0},
            ]}>
            <View>
              <AppText fontType={SF_PRO_DISPLAY} style={{fontSize: 13.5}}>
                Placed on
              </AppText>
              <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
                {moment(item.createdAt).format('DD MMM, hh:mm a')}
              </AppText>
            </View>
          
          <View style={styles.rightContainer}>
            <AppText fontType={SF_PRO_DISPLAY} style={{fontSize: 13.5}}>
              on <AppText style={{fontSize: 14}}>{moment(item.date).format('DD MMM')}</AppText>
            </AppText>
            <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>
              {item.time}
            </AppText>
          </View>
     
          </View>
          <View style={styles.divider} />
        
          <AppText fontType={SF_PRO_DISPLAY_BOLD} style={{...styles.date,marginLeft:15}}>
              {item.serviceName}
            </AppText>
          
      
        </View>
      </>
    );
  }
  render() {
    return (
      <>
        {this.state.isLoading ? (
          <View style={styles.progrssBar}>
            <Progressbar color={PRIMARY_COLOR} size="small" />
          </View>
        ) : (
          <MasterView>
            <Header
              title="Service Orders"
              headerTitle={[styles.headerTitle]}
              navigation={this.props.navigation}
            />

            <FlatList
              contentContainerStyle={{paddingBottom: HORIZONTALMARGIN}}
              data={this.state.oldOrders}
              renderItem={this.oldOrderRender}
              initialNumToRender={2}
              keyExtractor={(item) => item._id.toString()}
              //   ListFooterComponent={
              //     this.state.oderHistory.length != 0 &&
              //     this.state.orderResponse != this.state.oderHistory.length
              //       ? this.renderFotter
              //       : null
              //   }
            />
          </MasterView>
        )}
      </>
    );
  }
}
