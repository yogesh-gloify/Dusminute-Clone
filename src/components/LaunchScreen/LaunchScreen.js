import React, { Component } from 'react';
import { ActivityIndicator, Image, View, LogBox } from 'react-native';
import { MasterView, logEvent, ANALYTICS } from '../../components/shared';
import styles from './style';
import { getUser, getAccessToken } from '../../utilities/AppStorage';

export default class LaunchScreen extends Component {
    constructor(props){
        super(props)
    }

    componentDidMount(){
        logEvent(ANALYTICS.LaunchScreen, ANALYTICS.LaunchScreen);
        setTimeout(async ()=>{
            let accessToken = await getAccessToken()
            console.log("accessToken",accessToken)
            if(accessToken == "")
                this.props.navigation.replace('Walkthrough1')
            else
                this.props.navigation.replace("Home");
         },500);
    }

    render() {
        return (
            <MasterView style={styles.container}>
                <View style={styles.content}>
                    <Image style={styles.logo} source={require('../../images/launchlogo.png')} resizeMode="contain" />
                </View>
                {/* <View style={styles.loader}>
                   <ActivityIndicator color="white" size="small" />
                </View> */}
            </MasterView>
        );
    }
}
