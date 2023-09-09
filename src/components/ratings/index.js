import {View, Text, ScrollView, Image, TextInput} from 'react-native';
import React, {useCallback, useState} from 'react';
import {
  AppButton,
  AppText,
  Header,
  LeftActionType,
  MasterView,
} from '../shared';
import styles from './style';
import {Rating} from '@kolking/react-native-rating';
import {
  SECONDRY_COLOR,
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY_MEDIUM,
  SF_PRO_DISPLAY_SEMIBOLD,
} from '../shared/AppTheme';
import Service from '../../utilities/Service';

const index = ({navigation, route}) => {
  const orderId = route.params?.orderId || null;
  const [rating, setRating] = useState(1);
  const [touched, setTouched] = useState(false);
  const [feedBack, setFeedBack] = useState('');

  const handleChange = useCallback((value) => setValues(value), [rating]);

  const setValues = (value) => {
    setRating(value);
    setTouched(true);
  };

  const returnRating = () => {
    if (rating == 1) {
      return 'VERY BAD';
    } else if (rating == 2) {
      return 'BAD';
    } else if (rating == 3) {
      return 'AVERAGE';
    } else if (rating == 4) {
      return 'GOOD';
    } else {
      return 'LOVED IT';
    }
  };

  const submitFeedback = () => {
    if (orderId) {
      const params = {
        orderId: orderId,
        customerRating: rating,
        customerFeedback: feedBack,
      };
      Service.submitFeedback(params).then((response) => {
        if (response.success) {
          alert('Thank you for your valuable feedback');
          navigation.goBack();
        } else {
          console.log('submitFeedbackerrAPI', response);
          alert('Seomething went wrong!');
        }
      });
    } else {
      alert('Something went wrong please try again later');
    }
  };

  return (
    <MasterView>
      <Header
        title="Feedbacks"
        headerTitle={styles.headerTitle}
        leftAction={LeftActionType.back}
        navigation={navigation}
      />

      <View style={styles.container}>
        {!touched ? (
          <>
            <Image
              style={{width: 280, width: 280, marginTop: 40}}
              resizeMode="contain"
              source={require('./../../images/feedback.png')}
            />
            <AppText
              fontType={SF_PRO_DISPLAY_SEMIBOLD}
              style={[styles.linkText]}>
              Your feedback is valuable!
            </AppText>
          </>
        ) : (
          <AppText
            fontType={SF_PRO_DISPLAY_BOLD}
            style={[styles.linkText, {marginTop: 50, marginBottom: 20}]}>
            {returnRating()}
          </AppText>
        )}

        <Rating
          touchColor={SECONDRY_COLOR}
          fillColor={SECONDRY_COLOR}
          size={50}
          rating={rating}
          baseColor={SECONDRY_COLOR}
          variant={'stars-outline'}
          style={{marginLeft: 10}}
          onChange={handleChange}
        />

        {touched && (
          <>
            <TextInput
              multiline
              style={styles.input}
              value={feedBack}
              onChangeText={(text) => {
                setFeedBack(text);
              }}
              placeholder="Let us know your valueable feedbacks"
            />
            <AppButton
              style={styles.btnSubmit}
              textStyle={styles.submit}
              text="Submit"
              onPress={() => submitFeedback()}
            />
          </>
        )}
      </View>
    </MasterView>
  );
};

export default index;
