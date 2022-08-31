import React, {Component, createRef} from 'react';
import {View, Image} from 'react-native';
import {AppText, CardView} from '../../../shared';
import styles from './style';
import {SF_PRO_DISPLAY_MEDIUM, SF_PRO_DISPLAY_SEMIBOLD} from '../../AppTheme';
import {AppIcon} from '../../AppIcon';
import {IconType, PopularServices} from '../../SharedType';
import {AppButton} from '../../buttons/AppButton';

var pageProps = {};
class ServicePopularInSocity extends Component {
  constructor(props) {
    super(props);
    pageProps = props;
    this.bookNow = this.bookNow.bind(this);
  }

  bookNow(serviceId) {
    this.props.navigation.push('ServiceSearch',{
      serviceId : serviceId
    })
    // this.props.navigation.push('ServiceDetail', {
    //   service: item,
    //   user: pageProps.user,
    // });
  }

  render() {
    return (
      <CardView style={[styles.popCardView, this.props.style]}>
        <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.popTitle}>
          Popular in your society
        </AppText>
        {pageProps.data.map((tile, index) => (
          
          <View key={index} style={styles.popItem}>
        
            <Image 
            source={{uri:tile.serviceIcon}}
              style={{height:30,width:30}}
            />
            <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.itemText}>
              {tile.serviceName}
            </AppText>
            <AppButton
              style={styles.btnBook}
              textStyle={styles.bookNow}
              text="Book now"
              onPress={() => this.bookNow(tile.serviceId)}
            />
          </View>
        ))}
      </CardView>
    ) 
  }
}

export {ServicePopularInSocity};
