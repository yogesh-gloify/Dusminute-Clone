import React, { Component } from 'react';
import { View, ScrollView, Image, TouchableOpacity, Linking, Share } from 'react-native';
import { MasterView, Header, AppText, LeftActionType, CardView, AppTextInput, AppButton, Progressbar, logEvent, ANALYTICS, TCLINK } from '../shared';
import styles from './style';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { SF_PRO_DISPLAY_BOLD, SF_PRO_DISPLAY, NUNITO_SANS, SF_PRO_DISPLAY_SEMIBOLD, SF_PRO_DISPLAY_MEDIUM, PRIMARY_COLOR } from '../shared/AppTheme';
import Service from '../../utilities/Service';

export default class Refer extends Component {
    constructor(props){
        super(props);
        this.state = {
            settings: [], isLoading: true, user: {}
        }
        this.TCApplied = this.TCApplied.bind(this);
        this.onShare = this.onShare.bind(this);
    }

    componentDidMount(){
        logEvent(ANALYTICS.Refer, ANALYTICS.Refer);
        this.getSettings();
    }

    TCApplied(){
        Linking.openURL(TCLINK);
    }

    onShare(){
        Share.share({
            message: this.state.settings.shareMsg.toString(),
          })
          .then(result => console.log(result))
          .catch(errorMsg => console.log(errorMsg));
    }

    getSettings(){
        Service.getRefferal().then((response) => { //
            if(response.success){
                this.setState({ settings: response.data.refferal[0], isLoading: false, user: response.data.user });
            }else{
                this.setState({ isLoading: false });
            }
        });
    }

    render() {
        return (
            <MasterView>
                <Header title="Refer and Earn" headerTitle={styles.headerTitle} leftAction={LeftActionType.back} navigation={this.props.navigation}/>
                {this.state.isLoading ? 
                <View style={styles.progrssBar}>
                    <Progressbar color={PRIMARY_COLOR} size="small" />
                </View> :
                <View style={styles.container}>
                    <KeyboardAwareScrollView> 
                        <CardView style={styles.cardView}>
                            <Image style={styles.referImage} source={require('../../images/refer.png')} resizeMode="contain"/>
                            <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.title}>{this.state.settings.title}</AppText>
                            <AppText fontType={NUNITO_SANS} style={styles.msg}>{this.state.settings.body}</AppText>
                            <AppText fontType={SF_PRO_DISPLAY} style={styles.applicable}>{this.state.settings.notes}</AppText>
                            <AppText fontType={SF_PRO_DISPLAY_SEMIBOLD} style={styles.yourCode}>Your Code</AppText>
                            <AppTextInput
                                removeLeftSpace={true}
                                placeholderTextColor="#DEDEDE" 
                                placeholder={this.state.user.refId ? this.state.user.refId : "Code to be generated"} 
                                fontFamily={SF_PRO_DISPLAY_MEDIUM}
                                fontSize={18}
                                isCenter={true}
                                editable={false}
                                style={styles.input}/>
                            {this.state.settings.refNotesShow ? <AppText fontType={SF_PRO_DISPLAY} style={styles.codeMsg}>{this.state.settings.refNotes}</AppText> : null }
                            <AppButton text="Share" style={styles.btnShare} textStyle={styles.share} onPress={this.onShare}/>
                            <TouchableOpacity onPress={this.TCApplied}><AppText style={styles.tc}>{`*T&C Applied`}</AppText></TouchableOpacity>
                        </CardView>
                    </KeyboardAwareScrollView>
                </View>
                }
            </MasterView>
        );
    }
}
