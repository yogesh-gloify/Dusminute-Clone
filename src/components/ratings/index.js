import {
  View,
  Text,
  ScrollView,
  Image,
  TextInput,
  KeyboardAvoidingView,
} from 'react-native';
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
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import LottieView from 'lottie-react-native';

const index = ({navigation, route}) => {
  const orderId = route.params?.orderId || null;
  const [rating, setRating] = useState(0);
  const [touched, setTouched] = useState(false);
  const [feedBack, setFeedBack] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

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
          setIsSuccess(true);
          setTimeout(navigation.goBack, 2000);
        } else {
          console.log('submitFeedbackerrAPI', response);
          alert('Seomething went wrong!');
        }
      });
    } else {
      alert('Something went wrong please try again later');
    }
  };

  const SuccessFeedback = () => {
    return (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <LottieView
          source={require('./../../images/lottie/successStar.json')}
          autoPlay
          loop
          style={{height: 200, marginTop: -30, marginBottom: -30}}
        />
        <AppText fontType={SF_PRO_DISPLAY_SEMIBOLD} style={[styles.linkText]}>
          Thank you for your valuable feedbacks!!
        </AppText>
      </View>
    );
  };

  return (
    <MasterView>
      <Header
        title="Feedbacks"
        headerTitle={styles.headerTitle}
        leftAction={LeftActionType.back}
        navigation={navigation}
      />
      {!isSuccess ? (
        <KeyboardAwareScrollView
          keyboardShouldPersistTaps="always"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{height: '100%', flex: 1}}>
          <ScrollView style={styles.container}>
            <View style={{alignItems: 'center'}}>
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
              {touched && (
                <AppText
                  fontType={SF_PRO_DISPLAY_BOLD}
                  style={[styles.linkText, {marginTop: 0, marginBottom: 20}]}>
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
                style={{
                  marginBottom: 10,
                }}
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
          </ScrollView>
        </KeyboardAwareScrollView>
      ) : (
        <SuccessFeedback />
      )}
    </MasterView>
  );
};

export default index;
