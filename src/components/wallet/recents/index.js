import React, {Component, createRef} from 'react';
import {View, Image} from 'react-native';
import {AppText, CardView, YYYY_MM_DD} from '../../shared';
import styles from './style';
import {SF_PRO_DISPLAY_MEDIUM, SF_PRO_DISPLAY_SEMIBOLD} from '../../shared/AppTheme';
import {AppIcon} from '../../shared/AppIcon';
import {IconType, PopularServices} from '../../shared/SharedType';
import {AppButton} from '../../shared/buttons/AppButton';
import moment from 'moment';
var pageProps = {};
class RecentTransaction extends Component {
  constructor(props) {
    super(props);
    pageProps = props;
    
  }

  render() {
    return (
      <CardView style={[styles.popCardView, this.props.style]}>
        {pageProps.data.map((tile, index) => (
          <View key={index} style={styles.popItem}>
              {
                  tile.transaction === "credit" ? 
                  <AppIcon
                  iconType={IconType.materialCommunityIcons}
                  name="arrow-up-bold-circle"
                  color="green"
                  size={22}
                />:
                <AppIcon
                iconType={IconType.materialCommunityIcons}
                name="arrow-down-bold-circle"
                color="red"
                size={22}
              />
              }
                
            {/* <Image 
            source={{uri:tile.serviceIcon}}
              style={{height:30,width:30}}
            /> */}
            <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.itemText}>
              {moment(tile.createdAt).format('DD MMM, hh:mm a')}
            </AppText>
            <AppText
              style={styles.btnBook}
              fontType={SF_PRO_DISPLAY_MEDIUM}
              >&#x20B9; {tile.amount}</AppText>
          </View>
        ))}
      </CardView>
    ) 
  }
}

export {RecentTransaction};
