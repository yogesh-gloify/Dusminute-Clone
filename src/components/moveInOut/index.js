import React, { Component } from 'react';
import { View, Image, ScrollView, TouchableOpacity, Modal } from 'react-native';
import { MasterView, Header, AppText, LeftActionType, AppIcon, IconType, AppButton, DDMMYYYY,CustomAlert, logEvent, ANALYTICS } from '../shared';
import styles from './style';
import { SF_PRO_DISPLAY, SF_PRO_DISPLAY_SEMIBOLD, TOUCHABLE_ACTIVE_OPACITY } from '../shared/AppTheme';
import Down from '../../images/down.svg';
import moment from 'moment';
import CalendarPicker from 'react-native-calendar-picker';
import Toast, {DURATION} from 'react-native-easy-toast';
import { getCart, clearCart, setCart } from '../../utilities/AppStorage';

export default class MoveInOut extends Component {
    constructor(props){
        super(props);
        this.state = {
            selectedDate: 'Select Date',
            selectedTime: 'Time Slot',
            openDatePicker: false,
            change: '',
            activeTime: -1,
            openTimePicker: false,
            cartItem: {},
            alertVisible: false,
            TIME: ['9:00 am - 12:00 pm', '12:00 pm - 3:00 pm', '3:00 pm - 6:00 pm', '6:00 pm - 8:00 pm']
        }
        this.showDatePicker = this.showDatePicker.bind(this);
        this.showTimePicker = this.showTimePicker.bind(this);
        this.onDateChange = this.onDateChange.bind(this);
        this.onDateDone = this.onDateDone.bind(this);
        this.onDoneTime = this.onDoneTime.bind(this);
        this.confirmBooking = this.confirmBooking.bind(this);
    }

    componentDidMount(){
        logEvent(ANALYTICS.MoveInMoveOut, ANALYTICS.MoveInMoveOut);
        this.getCartItem();
    }

    getCartItem(){
        getCart().then((dbCart) => {
            if(dbCart != null){
                var cartItem = JSON.parse(dbCart);
                this.setState({ cartItem });
            }
        })
    }

    showDatePicker(){
        this.setState({ openDatePicker: true });
    }

    showTimePicker(){
        if(this.state.selectedDate != "Select Date"){
            const dateVal = this.state.selectedDate;
            var TIME = [];
            let currentTime = moment().format('HH')
            var currentDate = moment().format(DDMMYYYY);
            var selectedDate =  dateVal;
            var dayDiff = moment(selectedDate, DDMMYYYY).diff(moment(currentDate, DDMMYYYY), 'days')
         
            if(dayDiff > 0) {
                TIME = ['9:00 am - 12:00 pm', '12:00 pm - 3:00 pm', '3:00 pm - 6:00 pm', '6:00 pm - 8:00 pm'];
            }else{
                if(currentTime < 9){
                    TIME = ['9:00 am - 12:00 pm', '12:00 pm - 3:00 pm', '3:00 pm - 6:00 pm', '6:00 pm - 8:00 pm'];
                }else if(currentTime >= 9 && currentTime < 12) {
                    TIME = ['12:00 pm - 3:00 pm', '3:00 pm - 6:00 pm', '6:00 pm - 8:00 pm'];
                } else if(currentTime >= 12 && currentTime < 15) {
                    TIME = ['3:00 pm - 6:00 pm', '6:00 pm - 8:00 pm'];
                } else if(currentTime >= 15 && currentTime < 18){
                    TIME = ['6:00 pm - 8:00 pm'];
                } else if(currentTime >= 18){
                    this.toast.show('Please select next date',2000); 
                }
            }
            this.setState({ TIME, openTimePicker: TIME.length == 0 ? false : true, selectedDate :TIME.length == 0 ? "Select Date" : this.state.selectedDate });
        }else
            this.toast.show('Please select date',2000); 
    }

    onDateChange(date){
        this.setState({change: moment(date).format(DDMMYYYY)})
    }

    onDateDone(){
        this.setState({ openDatePicker: false, selectedDate: this.state.change || moment().format(DDMMYYYY) });
    }

    onSelectTime(id){
        this.setState({ activeTime: id });
    }

    onDoneTime(){
        var selectedTime = this.state.selectedTime;
        if(this.state.activeTime > -1)
            selectedTime = this.state.TIME[this.state.activeTime]
        this.setState({ selectedTime, openTimePicker: false});
    }

    confirmBooking(){
        if(this.state.selectedDate == "Select Date"){
            this.toast.show('Please select date.',2000); 
            return;
        }else if(this.state.selectedTime == "Time Slot"){
            this.toast.show('Please select time slot.',2000); 
            return
        }
        var cartItem = this.state.cartItem;
        if(cartItem.items){
            this.setState({ alertVisible: true });
        }
        else{
            this.addtoCart();
        }
    }

    okButtonClick(){
        clearCart()
        this.setState({ alertVisible: false, cartItem: {} },()=>{
            this.addtoCart();
        });
    }

    cancelButtonClick(){
        this.setState({ alertVisible: false });
    }

    addtoCart(){
        var serviceobj = {};
        serviceobj._id = "move-in-out"+this.state.selectedTime;
        serviceobj.title = "Move In/Out-Package";
        serviceobj.slug = "move-in/out"
        serviceobj.date = this.state.selectedDate;
        serviceobj.time = this.state.selectedTime;
        var cartItem = this.state.cartItem;
        var list = cartItem.list || [];
        if(list.length > 0){
            var service = list.filter((s) => {
                if(s.time == serviceobj.time && s._id == serviceobj._id){
                    return s;
                }
            })
            if(service.length == 0){
                list.push(serviceobj);
                this.toast.show('Your request has been successfully added');
            }else{
                this.toast.show('Service already added with same time slot.',2000); 
            }
        }else{
            list.push(serviceobj);
            this.toast.show('Your request has been successfully added');
        }
        cartItem.list = list;
        this.setState({ cartItem });
        // setCart(cartItem);
    }

    render() {
        return (
            <MasterView>
                <Header title="Move-In/Move-out" headerTitle={styles.headerTitle} leftAction={LeftActionType.back} navigation={this.props.navigation}/>
                <ScrollView style={styles.scrollView}>
                    <View style={styles.container}>
                        <AppText fontType={SF_PRO_DISPLAY} style={styles.ourSupport}>Our Support</AppText>
                        <Image style={styles.image} resizeMode='stretch' source={{uri: 'https://dusminutefilestore.s3.ap-south-1.amazonaws.com/FinalImages/Move+in+out.jpg'}} />
                        <View style={styles.titleContainer}>
                            <AppText fontType={SF_PRO_DISPLAY} style={styles.title}>Service Covered</AppText>
                        </View>
                        <View style={styles.serviceGrid}>
                            <View style={styles.serviceListContainer}>
                                <View style={styles.serviceList}>
                                    <Image style={styles.serviceImg} source={require('../../images/blue-bg.png')} />
                                    <AppText fontType={SF_PRO_DISPLAY} style={styles.serviceName}>Disinfection Services</AppText>
                                </View>
                                <View style={styles.divider}/>
                                <View style={styles.serviceList}>
                                    <Image style={styles.serviceImg} source={require('../../images/painting.png')} />
                                    <AppText fontType={SF_PRO_DISPLAY} style={styles.serviceName}>Interior painting</AppText>
                                </View>
                            </View>
                            <View style={[styles.divider, styles.serviceDivider]}/>
                            <View style={styles.serviceListContainer}>
                                <View style={styles.serviceList}>
                                    <Image style={styles.serviceImg} source={require('../../images/FullHouseAudit.png')} />
                                    <AppText fontType={SF_PRO_DISPLAY} style={styles.serviceName}>Full House Audit</AppText>
                                </View>
                                <View style={styles.divider}/>
                                <View style={styles.serviceList}>
                                    <Image style={styles.serviceImg} source={require('../../images/MechanizedDeepCleaning.png')} />
                                    <AppText fontType={SF_PRO_DISPLAY} style={styles.serviceName}>Deep Cleaning</AppText>
                                </View>
                            </View>
                        </View>
                        <View style={styles.titleContainer}>
                            <AppText fontType={SF_PRO_DISPLAY} style={styles.title}>Package Details</AppText>
                        </View>
                        <View style={styles.detailContainer}>
                            <View style={styles.detail}>
                                <View style={styles.bullet} />
                                <AppText fontType={SF_PRO_DISPLAY} style={styles.deatilText}>Customizable package as per requirement</AppText>
                            </View>
                            <View style={styles.detail}>
                                <View style={styles.bullet} />
                                <AppText fontType={SF_PRO_DISPLAY} style={styles.deatilText}>Free material procurement</AppText>
                            </View>
                            <View style={styles.detail}>
                                <View style={styles.bullet} />
                                <AppText fontType={SF_PRO_DISPLAY} style={styles.deatilText}>End to end execution with dedicated customer support</AppText>
                            </View>
                        </View>
                        <View style={styles.titleContainer}>
                            <AppText fontType={SF_PRO_DISPLAY} style={styles.title}>Select Appointment Date</AppText>
                        </View>
                        <View style={styles.dateTimeContainer}>
                            <TouchableOpacity
                                onPress={this.showDatePicker}
                                style={styles.dropdownContainer}>
                                <AppText fontType={SF_PRO_DISPLAY} style={styles.dropdownSelected}>{this.state.selectedDate}</AppText>
                                <View style={styles.drpdivider} />
                                <Down width={20} height={20} />
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={this.showTimePicker}
                                style={[styles.dropdownContainer, styles.drd2]}>
                                <AppText fontType={SF_PRO_DISPLAY} style={styles.dropdownSelected}>{this.state.selectedTime}</AppText>
                                <View style={styles.drpdivider} />
                                <Down width={20} height={20} />
                            </TouchableOpacity>
                        </View>
                        <AppButton text="Enquire Now" style={styles.btnEnquireNow} textStyle={styles.enquireNow} onPress={this.confirmBooking}/>
                    </View>
                </ScrollView>
                <Toast ref={(toast) => this.toast = toast} 
                        style={{backgroundColor:'red'}}
                        textStyle={{color:'white', fontFamily: SF_PRO_DISPLAY}}
                        positionValue={60}
                        fadeInDuration={750}
                        fadeOutDuration={1000}
                    />
                <Modal animationType={"fade"} transparent={true} visible={this.state.openDatePicker} onRequestClose={() => { } }>
                    <View style={styles.outerContainer}>
                        <View style={styles.dateModalContainer}>
                            <View >
                                <CalendarPicker
                                    customDayHeaderStyles={() => { return {textStyle: styles.calendarHeaderTextStyle, style: styles.calendarHeaderStyle}}}
                                    dayLabelsWrapper={{ borderTopWidth: 0}}
                                    headerWrapperStyle={{ justifyContent: 'center'}}
                                    monthTitleStyle={styles.yearStyles}
                                    startFromMonday={true}
                                    minDate={new Date()}
                                    customDatesStyles={()=>{ return {containerStyle: {paddingBottom: 10, marginTop: 10, borderBottomColor: '#F2F4F6', borderBottomWidth: 1 }}}}
                                    previousComponent={ <AppIcon iconType={IconType.materialIcons} name="keyboard-arrow-left" color="#ACB4BC" size={40} />}
                                    nextComponent={ <AppIcon iconType={IconType.materialIcons} name="keyboard-arrow-right" size={40} color="#ACB4BC"/>}
                                    selectedDayColor="#4CAD91"
                                    todayBackgroundColor="#4CAD91"
                                    selectedDayTextColor="white"
                                    onDateChange={this.onDateChange}
                                />
                            </View>
                            <AppButton style={[styles.btnDone, styles.btndDateDone]} textStyle={styles.doneText} text="DONE" onPress={this.onDateDone}/> 
                        </View>
                    </View>
                </Modal>
                <Modal animationType={"fade"} transparent={true} visible={this.state.openTimePicker} onRequestClose={() => { } }>
                    <View style={styles.outerContainer}>
                        <View style={styles.timeContainer}>
                            <AppText style={styles.modalTitle} fontType={SF_PRO_DISPLAY_SEMIBOLD}>Select time slot</AppText>
                            {
                                this.state.TIME.map((timeSlot, index)=>
                                <TouchableOpacity key={index} activeOpacity={TOUCHABLE_ACTIVE_OPACITY} style={[styles.timeList, styles.firstItem]} onPress={()=>this.onSelectTime(index)}>
                                    <AppText fontType={SF_PRO_DISPLAY_SEMIBOLD} style={[styles.timeText, this.state.activeTime == index ? styles.activeTime : null]}>{timeSlot}</AppText>
                                </TouchableOpacity>
                                )
                            }
                            <AppButton style={styles.btnDone} textStyle={styles.doneText} text="DONE" onPress={this.onDoneTime}/> 
                        </View>
                    </View>
                </Modal>
                <CustomAlert isShow={this.state.alertVisible} title="Replace cart items?" description={`Your cart already contains products. Do you want to discard the selection & add new category?`} cancelButton="No" okButton="Yes" okButtonClick={this.okButtonClick.bind(this)} cancelButtonClick={this.cancelButtonClick.bind(this)} />
            </MasterView>
        );
    }
}
