import React, { Component } from 'react';
import { View, Image, ScrollView } from 'react-native';
import { MasterView, Header, AppText, LeftActionType, RightActionType, AppButton, logEvent, ANALYTICS } from '../shared';
import styles from './style';
import { SF_PRO_DISPLAY_MEDIUM, SF_PRO_DISPLAY, NUNITO_SANS } from '../shared/AppTheme';

export default class MedicineDeLivery extends Component {
    constructor(props){
        super(props);
    }

    componentDidMount(){
        logEvent(ANALYTICS.MedicineDelivery, ANALYTICS.MedicineDelivery);
    }

    onRelaxOrder(){
        
    }

    render() {
        let rightActions = [{
            type: RightActionType.search,
        }];
        return (
            <MasterView>
                <Header title="Medicine Delivery" headerTitle={styles.headerTitle} leftAction={LeftActionType.back} rightActions={rightActions} navigation={this.props.navigation}/>
                <ScrollView contentContainerStyle={{flex: 1}} style={styles.mainContainer}>
                    <View style={styles.container}>
                        <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.partnerText}>Dusminute partners with <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={[styles.partnerText, styles.pharm]}>PharmEasy</AppText> to bring healthcare to your doorstep!</AppText>
                        <Image style={styles.offerImg} source={require('../../images/medicianoffer.png')} resizeMode='contain'/>
                        <AppText fontType={NUNITO_SANS} style={styles.offerText}>Now get 100% assured delivery of medicines at your doorstrp. To place your order click on the button below and enjoy benefits</AppText>
                        <AppButton style={styles.btnOrder} textStyle={styles.textOrderNow} text="Order Now" onPress={()=>this.onRelaxOrder()}/>
                    </View>
                </ScrollView>
            </MasterView>
        );
    }
}
