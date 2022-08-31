import React, { useState, useEffect } from "react"
import { StyleSheet, View, Alert, FlatList, TouchableOpacity } from 'react-native'

import OrderHistoryView from "../views/OrderHistoryView";
import Service from '../../utilities/Service';
import { LeftActionType } from '../shared/SharedType';
import { Header, AppText, Progressbar } from '../shared';
import { SF_PRO_DISPLAY_BOLD, HORIZONTALMARGIN } from '../shared/AppTheme';

import ScreenWrapper from "../wrappers/ScreenWrapper";
import theme from "../../styles/theme";

const styles = StyleSheet.create({ 
  headerTitle:{
    fontFamily: SF_PRO_DISPLAY_BOLD,
  },
  header:{
    marginLeft: HORIZONTALMARGIN
  },
  container:{
    flex: 1,
    alignItems: 'center'
  },
  msg:{
    textAlign : "center",
  },
  headerTitle: {
    fontFamily: SF_PRO_DISPLAY_BOLD,
  },
  launchingSoonImage:{
    flex: 1
  },
  orderFotterView: {
    padding: 20
  },
  viewMore: {
    alignSelf: 'center',
    fontSize: 14,
    color: '#6b6b6b',
    textDecorationLine: 'underline',
    letterSpacing: 0.3,
    paddingBottom: 24,
  },
})

const DMOrderHistoryScreen = ({ navigation }) => {
  const [data, setData] = useState([])
  const [laoder, setLoader] = useState(false)
  const [page, setPage] = useState(1)
  const [totalDataCount, setTotalDataCount] = useState(0)

  const fetchOrders = () => {
    Service.getAllNiflrOrders({ page }).then(response => {
      if(!response.success){
          Alert.alert("", response.message, [{ text: 'Ok', onPress: () => setLoader(false)}]);
          return 
      }
      
      setData([...data, ...response.data?.order])
      setTotalDataCount(response.data?.count)
      setLoader(false)
    })
  }

  useEffect(() => {
    setLoader(true)
    fetchOrders()
  }, [page])

  const ViewMoreButton = () => {
    if (totalDataCount === data.length) {
      return (<View />)
    }

    return (
      <TouchableOpacity
        style={styles.orderFotterView}
        onPress={() => {
          setPage(page + 1)
          setLoader(true)
        }}
      >
        <AppText weight="regular" style={styles.viewMore}>
          view more orders
        </AppText>
      </TouchableOpacity>
    )
  }

  return (
    <ScreenWrapper>
      <Header
        title="DM 24x7 Orders"
        style={{ backgroundColor: theme.colors.light }}
        headerTitle={styles.headerTitle}
        leftAction={LeftActionType.back}
        navigation={navigation}
      />
      <View style={styles.container}>
        {laoder ? <Progressbar /> : (
          <View>
            {data?.length === 0 ? <AppText>Orders not found!</AppText> : (
              <FlatList
                contentContainerStyle={{ paddingBottom: HORIZONTALMARGIN }}
                data={data}
                renderItem={({ item }) => <OrderHistoryView {...item} needHelpCallback={() => navigation.navigate('NeedHelp', { order: item })} />}
                keyExtractor={(item) => item.id}

                ListFooterComponent={ViewMoreButton}
              />
            )}
          </View>
        )}
      </View>
    </ScreenWrapper>
  )
}

export default DMOrderHistoryScreen