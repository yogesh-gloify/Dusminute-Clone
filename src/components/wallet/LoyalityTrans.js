import React, {useCallback, useEffect, useState} from 'react';
import moment from 'moment';
import {View, FlatList, StyleSheet, TouchableOpacity} from 'react-native';

import theme from '../../styles/theme';
import {CardView, AppIcon, AppText, Progressbar, IconType} from '../shared';
import {
  HORIZONTALMARGIN,
  PRODUC_COLOR,
  SF_PRO_DISPLAY_MEDIUM,
} from '../shared/AppTheme';
import Service from '../../utilities/Service';
import {useFocusEffect} from '@react-navigation/native';
import {Transaction} from '../subscription/subComponents/Basics';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  popCardView: {
    flex: 1,
    marginTop: 0,
    paddingBottom: 0,
    marginHorizontal: HORIZONTALMARGIN,
  },
  popItem: {
    flexDirection: 'row',
    minWidth: 50,
    paddingVertical: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.neutral,
  },
  itemText: {
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0.38,
    color: theme.colors.oxford_blue,
    paddingHorizontal: HORIZONTALMARGIN,
    flex: 1,
  },
  orderFotterView: {
    padding: 20,
  },
  viewMore: {
    alignSelf: 'center',
    fontSize: 14,
    color: '#6b6b6b',
    textDecorationLine: 'underline',
    letterSpacing: 0.3,
    paddingBottom: 24,
  },
});

const TransactionCardView = ({
  transaction,
  updatedAt,
  loyaltyRupees,
  notes,
  subNotes,
}) => (
  <>
    <CardView style={[styles.popCardView]}>
      <Transaction
        note={notes}
        id={subNotes}
        amount={loyaltyRupees}
        date={moment(updatedAt).format('DD MMM, hh:mm a')}
        type={transaction === 'credit' ? 1 : 2}
      />
    </CardView>
    <View
      style={{
        backgroundColor: PRODUC_COLOR,
        paddingTop: 2,
      }}></View>
  </>
);

const LoyalityTrans = ({navigation}) => {
  const [data, setData] = useState([]);
  const [laoder, setLoader] = useState(false);
  const [page, setPage] = useState(1);
  const [totalDataCount, setTotalDataCount] = useState(0);

  const fetchWalletTransactions = () => {
    setLoader(true);
    console.log('page', page);
    Service.listLoyaltyPoints({page}).then((response) => {
      if (response.success) {
        console.log('TRSNNSNNSWWW', response);
        setData([...data, ...response.data?.transaction]);
        setTotalDataCount(response.data?.count);
        setLoader(false);
      }
    });
  };

  console.log(data);

  React.useEffect(() => {
    fetchWalletTransactions();
  }, [navigation]);

  useFocusEffect(
    useCallback(() => {
      fetchWalletTransactions();
    }, []),
  );

  useEffect(() => {
    fetchWalletTransactions();
  }, [page]);

  const ViewMoreButton = () => {
    console.log('viewmorrebtnnn', totalDataCount, data.length);
    if (totalDataCount === data.length) {
      return <View />;
    }

    return (
      <TouchableOpacity
        style={styles.orderFotterView}
        onPress={() => {
          setPage(page + 1);
          setLoader(true);
        }}>
        <AppText weight="regular" style={styles.viewMore}>
          view more orders
        </AppText>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {laoder ? (
        <Progressbar />
      ) : (
        <View>
          {data?.length === 0 ? (
            <View
              style={{
                padding: HORIZONTALMARGIN,
                flex: 1,
                alignItems: 'center',
              }}>
              <AppText>Transactions not found!</AppText>
            </View>
          ) : (
            <FlatList
              contentContainerStyle={{paddingBottom: HORIZONTALMARGIN}}
              data={data}
              renderItem={({item}) => <TransactionCardView {...item} />}
              keyExtractor={(item) => item.id}
              ListFooterComponent={ViewMoreButton}
            />
          )}
        </View>
      )}
    </View>
  );
};

export default LoyalityTrans;
