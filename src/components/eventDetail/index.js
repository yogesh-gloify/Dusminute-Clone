import React, { Component } from 'react';
import { View, Image, ScrollView, AppState } from 'react-native';
import { MasterView, Header, AppText, LeftActionType, AppButton, Progressbar, AppIcon, IconType, logEvent, ANALYTICS } from '../shared';
import styles from './style';
import { SF_PRO_DISPLAY_BOLD, SF_PRO_DISPLAY_MEDIUM, SF_PRO_DISPLAY, SF_PRO_DISPLAY_SEMIBOLD, SECONDRY_COLOR, PRIMARY_COLOR, CHECK_BOX_COLOR } from '../shared/AppTheme';
import Service from '../../utilities/Service';
import moment from 'moment';
import { getUser } from '../../utilities/AppStorage';
import Toast, {DURATION} from 'react-native-easy-toast';
import CheckBox from 'react-native-check-box';

var pageProps = {};
export default class EventDetails extends Component {
    constructor(props){
        super(props);
        this.state = { eventDetail: {}, isLoading: true, user: {} };
        pageProps = props.route.params;
        this.registerEvent = this.registerEvent.bind(this);
        this.handleAppStateChange = this.handleAppStateChange.bind(this);
    }

    componentDidMount(){
        logEvent(pageProps.event.name, ANALYTICS.Events);
        this.initPage();
        AppState.addEventListener('change', this.handleAppStateChange);
    }

    componentWillUnmount(){
        AppState.removeEventListener('change', this.handleAppStateChange);
    }

    handleAppStateChange(nextAppState){
        if(nextAppState === "active"){
            this.initPage();
        }
    }

    initPage(){
        this.getUser();
        this.getEventDetail();
    }

    getUser(){
        getUser().then((dbuser)=>{
            if(dbuser != null){
                var user = JSON.parse(dbuser);
                this.setState({ user });
            }
        });
    }

    getEventDetail(){
        var eventId = pageProps.event._id;
        Service.getEventDetail({eventId}).then((response) => {
            if(response.success){
                this.setState({ eventDetail: response.data, isLoading: false });
            }
        });
    }

    registerEvent(){
            // var eventServiceId = this.state.eventDetail._id;
            // var amount = this.state.eventDetail.event_type == "A" ? this.state.eventDetail.typeA.price :  this.state.eventDetail.typeB[0].category_price - this.state.eventDetail.typeB[0].category_discount_price;
            // var communityId = user.communityId._id;
            // this.createSingleEvent({ eventServiceId, amount, communityId });
            
        if(this.state.eventDetail.event_type == "A"){
            // this.props.navigation.push("EventSlotSelection", { eventDetail: this.state.eventDetail, user: this.state.user, eventTypeA: true });
            var startEndTime = [`${moment(this.state.eventDetail.start_time).format('hh A')} - ${moment(this.state.eventDetail.end_time).format('hh A')}`]
            this.props.navigation.push("EventPayment", { eventDetail: this.state.eventDetail, startEndTime, user: this.state.user, eventTypeA: true });
        }else{
            var type = this.state.eventDetail.typeB.find(x => x.isChecked);
            if(type)
                this.props.navigation.push("EventSlotSelection", { eventDetail: this.state.eventDetail, selectedType: type, user: this.state.user });
            else
                this.toast.show("Please select type", 2000); 
        }
    }

    createSingleEvent({ eventServiceId, amount, communityId }){
        Service.registerEvent({ eventServiceId, amount, communityId }).then((response) => {
            if(response.sucess){
                this.toast.show(response.message, 2000); 
            }else{
                this.toast.show(response.message, 2000);  
            }
        });
    }

    onChangeCheck(index, checked){
        var eventDetail = this.state.eventDetail;
        eventDetail.typeB.map((eventB, index) => {
            eventB.isChecked = false
        });
        eventDetail.typeB[index].isChecked = !checked
        this.setState({ eventDetail });
    }

    render() {
        var eventSDate = moment(this.state.eventDetail.start_date).isSame(this.state.eventDetail.end_date, 'month') ? `${moment(this.state.eventDetail.start_date).format('MMM DD')}-${moment(this.state.eventDetail.end_date).format('DD')}` : `${moment(this.state.eventDetail.start_date).format('MMM DD')}-${moment(this.state.eventDetail.end_date).format('MMM DD')}`
        var price = this.state.eventDetail.event_type ? (this.state.eventDetail.event_type == "A" ? this.state.eventDetail.typeA.price :  this.state.eventDetail.typeB[0].category_price - this.state.eventDetail.typeB[0].category_discount_price) : "";
        // var catDisPrice = this.state.eventDetail.event_type == "B" ?  this.state.eventDetail.typeB[0].category_price : "";
        // var discount = this.state.eventDetail.event_type == "B" ? (this.state.eventDetail.typeB[0].category_discount_price / this.state.eventDetail.typeB[0].category_price) * 100 : 0;

        return (
            <MasterView>
                <View style={styles.mainCotainer}>
                    {/*resizeMode="contain"*/}
                    <Image style={styles.eventImage} source={{ uri: this.state.eventDetail.image }}  resizeMode="contain"/> 
                    <Header style={styles.headerStyle} leftAction={LeftActionType.back} navigation={this.props.navigation}/>
                    { this.state.isLoading ?
                    <View style={styles.progressbar}>
                        <Progressbar color={PRIMARY_COLOR} size="small" />
                    </View>  
                    :
                    <ScrollView>
                        <View style={styles.eventContainer}>
                            <View style={styles.eventTitleContainer}>
                                <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.eventName}>{ this.state.eventDetail.name }</AppText>
                                {/*discount > 0 ?
                                <View>
                                    <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.offer}>{discount} % OFF</AppText>
                                </View> : null */}
                            </View>
                            <View style={styles.datePriceContainer}>
                                <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>{eventSDate}</AppText>
                                {/* <AppText fontType={SF_PRO_DISPLAY} style={[styles.date, styles.bullet]}>{`\u2022`}</AppText>
                                <AppText fontType={SF_PRO_DISPLAY} style={styles.date}>{this.state.eventDetail.event_type == "A" ? this.state.eventDetail.typeA.max_count - this.state.eventDetail.count : -0} entries left</AppText> */}
                                <View style={styles.priceContainer}>
                                    {/* <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.price}>{`${catDisPrice && ("₹ " + catDisPrice)}`}</AppText> */}
                                    {this.state.eventDetail.event_type == "A" ?  <AppText fontType={SF_PRO_DISPLAY_SEMIBOLD} style={styles.offerPrice}>₹ {price}</AppText> : null}
                                </View>
                            </View>
                            <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.description}>Description</AppText>
                            <AppText fontType={SF_PRO_DISPLAY} style={styles.eventDesc}>{this.state.eventDetail.description}</AppText>
                            {/* <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.serviceProviderLbl}>Services provided</AppText>
                            <AppText fontType={SF_PRO_DISPLAY} style={styles.serviceProvider}>{`\u2022`} Complete inspection and servicing for all major/minor repairs</AppText>
                            <AppText fontType={SF_PRO_DISPLAY} style={styles.serviceProvider}>{`\u2022`} Plumber | Electrician | Carpenter</AppText> */}
                             
                            {
                                this.state.eventDetail.event_type == "B" ?
                                <View>
                                    <AppText fontType={SF_PRO_DISPLAY_BOLD} style={styles.selectBHKTitle}>Select your BHK type</AppText>
                                    <View style={styles.eventTypeCon}>
                                        <View style={styles.checkBox}/>
                                        <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={[styles.catText, styles.header]}>Type</AppText>
                                        <View style={styles.tablepriceContainer}>
                                            <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={[styles.catText, styles.header]}>Price</AppText>
                                        </View>
                                        <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={[styles.catText, styles.header]}>Duration</AppText>  
                                    </View>
                                    {
                                        this.state.eventDetail.typeB.map((eventB, index)=>{
                                            return(<View key={index} style={[styles.eventTypeCon, styles.items]}>
                                                <CheckBox style={styles.checkBox} isChecked={eventB.isChecked} onClick={()=>this.onChangeCheck(index, eventB.isChecked)} />
                                                <View style={styles.tableContainer}>
                                                    <AppText fontType={SF_PRO_DISPLAY} style={styles.catText}>{eventB.category_type}</AppText>
                                                    <View style={styles.tablepriceContainer}>
                                                        {eventB.category_discount_price > 0 ? <AppText fontType={SF_PRO_DISPLAY} style={[ styles.price, styles.catText]}>Rs. {eventB.category_price}</AppText> : null}
                                                        <AppText fontType={SF_PRO_DISPLAY} style={styles.catText}> Rs.{eventB.category_price - (eventB.category_discount_price ? eventB.category_discount_price : 0 )}</AppText>
                                                    </View>
                                                    <AppText fontType={SF_PRO_DISPLAY} style={styles.catText}>{eventB.interval}</AppText>
                                                </View>
                                                
                                            </View>)
                                        })
                                    }
                                </View> : null
                            }
                        </View>
                    </ScrollView>
                    }
                    <View style={styles.bottomSheet}>
                        <AppButton text={this.state.eventDetail.event_type == "A" ? "Checkout" : "Proceed" } style={styles.btnRegister} textStyle={styles.register} onPress={this.registerEvent} disable={this.state.isLoading}/>
                    </View>
                </View>
                <Toast ref={(toast) => this.toast = toast} 
                        style={{backgroundColor: 'red'}}
                        textStyle={{color:'white', fontFamily: SF_PRO_DISPLAY_BOLD}}
                        positionValue={60}
                        fadeInDuration={750}
                        fadeOutDuration={1000}
                    />
            </MasterView>
        );
    }
}
