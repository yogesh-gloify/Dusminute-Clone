import moment from 'moment';
import React, { useState } from "react"
import { View, StyleSheet, Dimensions, TouchableOpacity, Image} from 'react-native'
import theme from '../../styles/theme';
import { AppIcon, AppText, IconType, MasterView } from "../shared"
import ContentWrapper from '../wrappers/ContentWrapper';

import plusIcon from "../../../assets/plus.png"
import minusIcon from "../../../assets/minus.png"

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  wrapper: { 
    width: width, 
    marginBottom: 0 
  },
  header: {
    flex: 1,
    flexDirection: 'row',
    marginVertical: 4
  },
  headerIcon: {
    marginRight: 10
  },
  fontSmall: {
    fontSize: 14,
    marginVertical: 4
  },
  saprator: {
    borderTopWidth: 1,
    borderColor: theme.colors.light_grey,
    marginVertical: 6,
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  itemsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  item: {
    flex: 1,
    alignItems: 'flex-end'
  },
  itemHeader: { 
    flex: 2, 
    flexDirection: 'row', 
    alignItems: 'center'
  },
  viewMoreButton: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  viewMoreText: {
    fontStyle: 'italic',
    marginLeft: 4
  },
  needHelp: {
    marginTop: 20, 
    fontSize: 16
  }
})

const ExpendeButton = ({ isExpended, setExpended }) => (
  <TouchableOpacity 
    style={styles.viewMoreButton}
    onPress={() => setExpended(!isExpended)}
  >
    <Image
      style={{height: 18, width: 18}}
      source={isExpended ? minusIcon : plusIcon}
      resizeMode="contain"
    />

    <AppText color={theme.colors.oxford_blue} weight="medium" style={[styles.fontSmall, styles.viewMoreText]}>{`View ${isExpended ? 'Less' : 'Details'}`}</AppText>
  </TouchableOpacity>
)

const OrderHistoryView = ({ niflrOrderId, orderItems, totalAmount, orderAt, subTotalAmount, totalDiscount, cessAmount, cgstAmount, sgstAmount, paymentStatus, needHelpCallback }) => {
  const [viewMore, setViewMore] = useState(false)

  const orderDate = moment(orderAt).format('DD MMM, hh:mm a')

  return (
    <ContentWrapper gutterX='none' style={styles.wrapper}>
      <MasterView>
        <View style={styles.container}>
          <ContentWrapper>
            <>
              <View style={styles.header}>
                <View style={styles.headerIcon}>
                  <AppIcon
                    iconType={IconType.materialCommunityIcons}
                    name="toolbox-outline"
                    color={theme.colors.grey}
                    size={24}
                  />
                </View>
                <AppText color={theme.colors.oxford_blue} weight="bold">{`Order ID: #${niflrOrderId.split('-')[1]}`}</AppText>
              </View>
                <AppText color={theme.colors.oxford_blue} weight="medium" style={styles.fontSmall} >{`Placed on \n${orderDate}`}</AppText>
                <View style={styles.saprator} />
            </>
            {!viewMore ? (
              <View style={styles.totalContainer}>
                <View>
                  <AppText color={theme.colors.oxford_blue} weight="medium" style={styles.fontSmall}>{`Total Items: ${orderItems.length}`}</AppText>
                </View>
                <View>
                  <AppText color={theme.colors.granite_grey} style={styles.fontSmall} weight="medium">{`Rs. ${totalAmount}`}</AppText>
                  <AppText color={theme.colors.granite_grey} style={styles.fontSmall} weight="semibold">{paymentStatus === "completed" ? 'Completed' : 'Pending'}</AppText>
                </View>
              </View>
            ): (
              <>
                <ContentWrapper gutterY="none" gutterX='thin'>
                  {orderItems.map(({ variantName, qty, sellingPrice }) => (
                    <View style={styles.itemsContainer}>
                      <View style={styles.itemHeader}>
                        <AppIcon size={18} name="checkbox-marked-circle" color={theme.colors.oxford_blue} iconType={IconType.materialCommunityIcons} />
                        <AppText color={theme.colors.oxford_blue} style={[styles.fontSmall, { marginLeft: 8 }]} weight="medium">{variantName}</AppText>
                      </View>
                      <View style={styles.item}>
                        <AppText color={theme.colors.oxford_blue} style={styles.fontSmall} weight="medium">{`x${qty}`}</AppText>
                      </View>
                      <View style={styles.item}>
                        <AppText color={theme.colors.oxford_blue} style={styles.fontSmall} weight="medium">{`Rs. ${sellingPrice}`}</AppText>
                      </View>
                    </View>
                  ))}
                </ContentWrapper>
                <View style={styles.saprator} />
                <View style={styles.totalContainer}>
                  <View>
                    <AppText color={theme.colors.granite_grey} style={styles.fontSmall} weight="medium">Subtotal</AppText>
                    <AppText color={theme.colors.granite_grey} style={styles.fontSmall} weight="medium">Discount</AppText>
                    <AppText color={theme.colors.granite_grey} style={styles.fontSmall} weight="medium">Tax</AppText>
                    <AppText color={theme.colors.oxford_blue} style={styles.fontSmall} weight="semibold">Total</AppText>
                  </View>
                  <View style={{ alignItems: 'flex-end'}}>
                    <AppText color={theme.colors.granite_grey} style={styles.fontSmall} weight="medium">{`Rs. ${subTotalAmount}`}</AppText>
                    <AppText color={theme.colors.primary} style={styles.fontSmall} weight="medium">{`- Rs. ${totalDiscount}`}</AppText>
                    <AppText color={theme.colors.granite_grey} style={styles.fontSmall} weight="medium">{`Rs. ${Math.round(cessAmount + sgstAmount + cgstAmount)}`}</AppText>
                    <AppText color={theme.colors.oxford_blue} style={styles.fontSmall} weight="semibold">{`Rs. ${totalAmount}`}</AppText>
                    <AppText color={theme.colors.granite_grey} style={styles.fontSmall} weight="semibold">{paymentStatus === "completed" ? 'Completed' : 'Pending'}</AppText>
                  </View>
                </View>
              </>
            )}
            <ExpendeButton isExpended={viewMore} setExpended={setViewMore} />
            <AppText onPress={needHelpCallback}  weight="bold" color={theme.colors.primary} style={styles.needHelp}>Need help?</AppText>
          </ContentWrapper>
        </View>
      </MasterView>
    </ContentWrapper>
  )
}

export default OrderHistoryView