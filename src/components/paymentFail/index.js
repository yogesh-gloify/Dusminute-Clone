import React, { Component } from 'react';
import { View, Image } from 'react-native';
import { MasterView, Header, AppText, AppIcon, IconType, AppButton } from '../shared';
import styles from './style';
import { SF_PRO_DISPLAY_BOLD, SF_PRO_DISPLAY } from '../shared/AppTheme';

export default class PaymentFail extends Component {
    constructor(props){
        super(props);
        this.tryAgain = this.tryAgain.bind(this);
    }

    tryAgain(){
        this.props.navigation.goBack();
    }

    render() {
        return (
            <MasterView>
                <View style={styles.container}>
                    <Image style={styles.failImag} source={require('../../images/paymentFail.png')} />
                    <View style={styles.paymentError}>
                        <AppIcon iconType={IconType.materialCommunityIcons} name="close-circle-outline" size={32} color="#DB332E" />
                        <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.paymentErrotxt}>Payment Error</AppText>
                    </View>
                    <AppText fontType={SF_PRO_DISPLAY} style={styles.msg}>Oops! Looks like there was an{`\n`}issue while processing your{`\n`}payment</AppText>
                    <AppText fontType={SF_PRO_DISPLAY} style={styles.msgSecond}>Money deducted will be refunded to{`\n`}your bank account within <AppText fontType={SF_PRO_DISPLAY} style={styles.days}>2 days</AppText></AppText>
                    <AppButton text="Try Again" style={styles.btnTryAgain} textStyle={styles.trainAgainText} onPress={this.tryAgain}/>
                </View>
            </MasterView>
        );
    }
}
