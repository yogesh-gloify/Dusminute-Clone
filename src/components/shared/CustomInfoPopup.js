import PropTypes from 'prop-types';
import React from 'react';
import {
  StyleSheet,
  View,
  Modal,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import {AppText} from './AppText';
import {AppButton} from './buttons/AppButton';
import {AppIcon} from './AppIcon';
import {
  HORIZONTALMARGIN,
  PRIMARY_COLOR,
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY_SEMIBOLD,
  TOUCHABLE_ACTIVE_OPACITY,
  PRODUC_COLOR,
  SF_PRO_DISPLAY_MEDIUM,
  DIVIDER_COLOR,
  SF_PRO_DISPLAY,
} from './AppTheme';
import { Table, TableWrapper, Row, Rows, Col, Cols, Cell } from 'react-native-table-component';

const CustomInfoPopup = (props) => {
  let data = JSON.parse(props.description);
  return (
    <Modal animationType={'fade'} transparent={true} visible={props.isShow}>
      <View style={styles.outerContainer}>
        <View style={styles.progressContainer}>
          <AppText fontType={SF_PRO_DISPLAY_SEMIBOLD} style={styles.title}>
            {props.title || 'Dusminute'}
          </AppText>
          {data.type === 'table' ? (
            <Table borderStyle={{borderWidth: 1, borderColor: '#ffa1d2'}}>
            <Row data={data.data[0].headers} style={styles.HeadStyle} textStyle={styles.TableText}/>
            <Rows data={data.data[0].rows} textStyle={styles.TableText}/>
          </Table>
          ) : data.type === 'paragraph' ? (<AppText fontType={SF_PRO_DISPLAY_SEMIBOLD} style={styles.title}>
            {data.data[0]}
          </AppText>): null}
          <View style={styles.buttonContainer}>
            {props.cancelButton ? (
              <AppButton
                text={props.cancelButton || 'Cancel'}
                style={[styles.btn, {marginRight: 2}]}
                onPress={props.cancelButtonClick || null}
              />
            ) : null}
            <AppButton
              text={props.okButton || 'Ok'}
              style={styles.btn}
              onPress={props.okButtonClick || null}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    backgroundColor: '#00000099',
    justifyContent: 'center',
    padding: 10,
    flex: 1,
  },
  progressContainer: {
    alignSelf: 'center',
    paddingTop: HORIZONTALMARGIN,
    borderRadius: 2,
    backgroundColor: 'white',
    width: '90%',
    borderRadius: 6,
    overflow: 'hidden',
  },
  divider: {
    borderWidth: 1,
    borderColor: DIVIDER_COLOR,
  },
  title: {
    textAlign: 'center',
    color: PRIMARY_COLOR,
    fontSize: 18,
    paddingBottom: HORIZONTALMARGIN,
  },
  description: {
    textAlign: 'center',
    color: PRIMARY_COLOR,
    fontSize: 16,
    paddingHorizontal: 8,
    paddingBottom: 12,
  },
  buttonContainer: {
    flexDirection: 'row',
  },
  btn: {
    flex: 1,
    borderRadius: 0,
  },
  container: { 
    flex: 1,
    padding: 18,
    paddingTop: 35,
    backgroundColor: '#ffffff' 
  },
  HeadStyle: { 
    height: 70,
    alignContent: "center",
    backgroundColor: '#ffe0f0'
  },
  TableText: { 
    margin: 10
  }
});

// const styles = StyleSheet.create({
//   actionContainer: {
//     // flex: 1,
//     paddingLeft: 16,
//   },
//   actionHeader: {
//     // flexDirection: 'row',
//     paddingVertical: 17,
//     alignItems: 'center',
//     // justifyContent: 'space-between',
//     paddingRight: 12,
//   },
//   headerText: {
//     fontSize: 19,
//     lineHeight: 29,
//     letterSpacing: 0.35,
//     color: PRIMARY_COLOR,
//   },
//   priceContainer: {
//     paddingRight: HORIZONTALMARGIN,
//     marginTop: 12,
//     marginBottom: 48,
//   },
//   prdItem: {
//     backgroundColor: PRODUC_COLOR,
//     borderColor: '#DEDEDE',
//     borderRadius: 8,
//     borderWidth: 1,
//     paddingVertical: 20,
//     marginBottom: 12,
//     paddingHorizontal: HORIZONTALMARGIN,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },
//   Actionqty: {
//     fontSize: 16,
//     color: PRIMARY_COLOR,
//     lineHeight: 24,
//     letterSpacing: -0.38,
//   },
//   priceValue: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   totalPrc: {
//     fontSize: 12,
//     color: '#5F5F5F',
//     textDecorationLine: 'line-through',
//     marginRight: 4,
//     lineHeight: 16,
//     letterSpacing: 0.06,
//   },
//   actionofferPrice: {
//     color: PRIMARY_COLOR,
//     fontSize: 16,
//     lineHeight: 24,
//     letterSpacing: -0.38,
//   },
//   activeCat: {
//     backgroundColor: 'rgba(76,173,144,0.1)',
//     borderColor: '#4CAD90',
//   },
// });

export {CustomInfoPopup};
