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
} from '../shared';
import {
  ORANGE_COLOR,
  PRIMARY_COLOR,
  SF_PRO_DISPLAY,
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY_SEMIBOLD,
} from '../shared/AppTheme';
import styles from './style';

const index = ({navigation, route}) => {
  var route = route.params;
  const [isLoading, setIsLoading] = useState(false);
  const [banners, setBanners] = useState([]);

  const dummyRewards = [
    {
      id: 1,
      title: 'GET PETS CONTROL FREE',
      desc: 'Expires on 31st March 2023',
      image: 'https://via.placeholder.com/350x150',
    },
    {
      id: 2,
      title: 'Title here here 1',
      desc: 'Expires on 31st March 2023',
      image: 'https://via.placeholder.com/350x150',
    },
    {
      id: 3,
      title: 'Title here here 2',
      desc: 'Expires on 31st March 2023',
      image: 'https://via.placeholder.com/350x150',
    },
    {
      id: 4,
      title: 'Title here here 3',
      desc: 'Expires on 31st March 2023',
      image: 'https://via.placeholder.com/350x150',
    },
  ];

  useEffect(() => {
    getbannerList();
  }, []);

  const getbannerList = () => {
    setIsLoading(true);

    var masterCategoryId = '6049ddd474195d3794281a15';
    let params = {
      screenType: 'essentials' + '-' + masterCategoryId,
    };
    Service.publishBannerList(params).then((response) => {
      if (response.success) {
        setIsLoading(false);
        setBanners(response.data);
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
    const {image, title, desc} = item;
    return (
      <TouchableOpacity
        onPress={() => navigation.navigate('RewardDetails', {item})}
        style={styles.cardWrapper}
        activeOpacity={0.6}>
        <View style={styles.imageWrapper}>
          <Image source={{uri: image}} style={styles.rewardImage} />
        </View>
        <View style={styles.textWrapper}>
          <View style={{marginHorizontal: 10}}>
            <AppText style={{fontSize: 16}} fontType={SF_PRO_DISPLAY_BOLD}>
              {title}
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
                {desc}
              </AppText>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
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
        <FlatList
          showsVerticalScrollIndicator={false}
          data={dummyRewards}
          renderItem={({item, index}) => <RewardCard item={item} />}
          keyExtractor={(item) => item.id.toString()}
          ListHeaderComponent={renderSlider()}
          ListFooterComponent={<View style={{paddingBottom: 100}}></View>}
        />
      </MasterView>
    </>
  );
};

export default index;
