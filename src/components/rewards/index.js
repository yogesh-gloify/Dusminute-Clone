import React, {useEffect, useState} from 'react';
import {FlatList, Image, View} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';
import Service from '../../utilities/Service';
import {
  AppIcon,
  AppSlider,
  AppText,
  Header,
  IconType,
  LeftActionType,
  MasterView,
  Progressbar,
} from '../shared';
import {
  PRIMARY_COLOR,
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY_SEMIBOLD,
} from '../shared/AppTheme';
import Confetti from './confetti';
import styles from './style';

const index = ({navigation, route}) => {
  var route = route.params;
  const [isLoading, setIsLoading] = useState(true);
  const [banners, setBanners] = useState([]);
  const [rewards, setRewards] = useState([]);
  const [isRewardVisible, setIsRewardVisible] = useState(false);

  useEffect(() => {
    getRewards();
    getbannerList();
  }, []);

  const getbannerList = () => {
    let params = {
      screenType: 'rewards',
    };
    Service.publishBannerList(params).then((response) => {
      console.log('publishBannerList', response);
      if (response.success) {
        setBanners(response.data);
      }
    });
  };

  const getRewards = () => {
    Service.getRewards().then((response) => {
      console.log('getRewards', response);
      if (response.success) {
        setIsLoading(false);
        setRewards(response.data);
      } else {
        setIsLoading(false);
      }
    });
  };

  const renderSlider = () => {
    return (
      <View style={styles.styleSlider}>
        <AppSlider images={banners} navigation={navigation} />
      </View>
    );
  };

  const RewardCard = ({item}) => {
    const {couponImage, couponHeader, notes} = item;
    return (
      <TouchableOpacity
        onPress={() => navigation.navigate('RewardDetails', {item})}
        style={styles.cardWrapper}
        activeOpacity={0.6}>
        <View style={styles.imageWrapper}>
          <Image source={{uri: couponImage}} style={styles.rewardImage} />
        </View>
        <View style={styles.textWrapper}>
          <View style={{marginHorizontal: 10}}>
            <AppText style={{fontSize: 16}} fontType={SF_PRO_DISPLAY_BOLD}>
              {couponHeader}
            </AppText>
            <View style={styles.timerWrapper}>
              <AppIcon
                iconType={IconType.materialCommunityIcons}
                name="timer-outline"
                size={20}
                color={'#E8833A'}
              />
              <AppText
                style={{fontSize: 13, color: '#E8833A'}}
                fontType={SF_PRO_DISPLAY_SEMIBOLD}>
                {'  '}
                {notes}
              </AppText>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const NoRewards = () => {
    return (
      <View
        style={{
          alignItems: 'center',
          marginTop: '30%',
          marginHorizontal: '5%',
        }}>
        <AppText style={{fontSize: 20, textAlign: 'center'}}>
          You have no active rewards at the moment. Keep shopping from Dusminute
          to unlock
        </AppText>
      </View>
    );
  };

  const onRewardPress = () => {
    setIsRewardVisible(false);
    navigation.navigate('Rewards');
  };

  return (
    <>
      <Header
        title={'My Rewards'}
        headerTitle={styles.headerTitle}
        leftAction={LeftActionType.back}
        navigation={navigation}
        style={{backgroundColor: '#fff'}}
      />
      <MasterView style={{backgroundColor: '#F4F4F4'}}>
        <Confetti
          onRewardPress={() => onRewardPress()}
          onClose={() => setIsRewardVisible(false)}
          isVisible={isRewardVisible}
        />

        {!isLoading ? (
          <>
            <FlatList
              showsVerticalScrollIndicator={false}
              data={rewards}
              ListEmptyComponent={<NoRewards />}
              renderItem={({item, index}) => <RewardCard item={item} />}
              keyExtractor={(item) => item._id.toString()}
              ListHeaderComponent={renderSlider()}
              ListFooterComponent={<View style={{paddingBottom: 100}}></View>}
            />
          </>
        ) : (
          <View style={styles.progrssBar}>
            <Progressbar color={PRIMARY_COLOR} size="small" />
          </View>
        )}
      </MasterView>
    </>
  );
};

export default index;
