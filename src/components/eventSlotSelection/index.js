import React, { Component } from 'react';
import { View, FlatList, TouchableOpacity } from 'react-native';
import { MasterView, Header, AppText, LeftActionType, AppButton } from '../shared';
import styles from './style';
import { SF_PRO_DISPLAY_MEDIUM, SF_PRO_DISPLAY, TOUCHABLE_ACTIVE_OPACITY } from '../shared/AppTheme';
import Toast, {DURATION} from 'react-native-easy-toast';

var pageProps = {};
export default class EventSlotSelection extends Component {
    constructor(props){
        super(props);
        pageProps = props.route.params;
        this.state = { eventDetail:  pageProps.eventDetail, selectedIndex: -1, selectedType: pageProps.eventDetail.event_type == "B" ? pageProps.eventDetail.typeB.filter((time) => time.isChecked)[0] : {} }
        this.rendereItem = this.rendereItem.bind(this);
    }

    componentDidMount(){
        var eventDetail = this.state.eventDetail;
        eventDetail.time_slots.map((time) => time.selected = false);
        this.setState({ eventDetail });
    }

    selectedItem(item, index){
        // this.setState({ selectedIndex: index });
        var eventDetail = this.state.eventDetail;
        if(pageProps.eventTypeA){
            eventDetail.time_slots.map((time) => time.selected = false)
        }
        if(eventDetail.event_type == "B"){
            var eventInterval = eventDetail.typeB.filter((time) => time.isChecked)[0];
            if(eventDetail.time_slots[index].selected) {
                eventDetail.time_slots[index].selected = false;
            }
            else if(eventInterval.intervalValue > 1){
                if(eventInterval.intervalValue > eventDetail.time_slots.filter((slot)=> slot.selected).length){
                    // eventDetail.time_slots[index].selected = !eventDetail.time_slots[index].selected || false;
                    // nextSelection
                    for(i = index; i < eventDetail.time_slots.length; i++){
                        if(eventInterval.intervalValue > eventDetail.time_slots.filter((slot)=> slot.selected).length){
                            if(eventDetail.time_slots[i].count > 0){
                                eventDetail.time_slots[i].selected = !eventDetail.time_slots[i].selected || false;
                            }
                        }
                    }
                    // reverse selection
                    for(i = 0; i < index; i++){
                        if(eventInterval.intervalValue > eventDetail.time_slots.filter((slot)=> slot.selected).length){
                            if(eventDetail.time_slots[i].count > 0){
                                eventDetail.time_slots[i].selected = !eventDetail.time_slots[i].selected || false;
                            }
                        }
                    }
                }
                else // disSelect
                    eventDetail.time_slots[index].selected = false;
            }else{
                eventDetail.time_slots.map((time) => time.selected = false)
                eventDetail.time_slots[index].selected = !eventDetail.time_slots[index].selected || false;
            }
        }else{
            eventDetail.time_slots[index].selected = !eventDetail.time_slots[index].selected || false;
        }
        this.setState({ eventDetail });
    }

    register(){
        var selectedTimeSlot = this.state.eventDetail.time_slots.filter((time)=> time.selected);
        if(selectedTimeSlot.length > 0){
            if(pageProps.eventTypeA){
                this.props.navigation.push("EventPayment", { eventDetail: this.state.eventDetail, selectedTimeSlot: selectedTimeSlot, user: pageProps.user, eventTypeA: pageProps.eventTypeA });
            }else{    
                // var selectedSlot = pageProps.eventDetail.time_slots[this.state.selectedIndex];
                this.props.navigation.push("EventPayment", { eventDetail: this.state.eventDetail, selectedType: pageProps.selectedType, selectedTimeSlot: selectedTimeSlot, user: pageProps.user });
            }
        }else{
            this.toast.show("Please select type", 2000); 
        }
    }

    rendereItem({item, index}){
        return(<TouchableOpacity style={[styles.slotContainer,  item.selected ? styles.activeSlot : null, {opacity: item.count > 0 ? 1 : 0.5} ]} activeOpacity={ item.count > 0 ? TOUCHABLE_ACTIVE_OPACITY : 0.5} onPress={()=> item.count > 0 ? this.selectedItem(item, index) : null}>
            <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={[styles.slot, item.selected ? styles.selected : null]}>{item.time_period}</AppText>
        </TouchableOpacity>)
    }

    render() {
        return (
            <MasterView>
                <Header title="Event" headerTitle={styles.headerTitle} leftAction={LeftActionType.back} navigation={this.props.navigation}/>
                <View style={styles.container}>
                    <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.title}>Select a Time Slot</AppText>
                    <FlatList 
                        data={ this.state.eventDetail.time_slots }
                        renderItem={this.rendereItem}
                        numColumns={3}
                        keyExtractor={item => item._id.toString()} />
                    <AppButton text="Checkout" textStyle={styles.register} onPress={()=> this.register()} disable={this.state.selectedType.intervalValue > this.state.eventDetail.time_slots.filter((slot)=> slot.selected).length}/>
                </View>
                <Toast ref={(toast) => this.toast = toast} 
                    style={{backgroundColor: 'red'}}
                    textStyle={{color:'white', fontFamily: SF_PRO_DISPLAY_MEDIUM}}
                    positionValue={60}
                    fadeInDuration={750}
                    fadeOutDuration={1000}
                />
            </MasterView>
        );
    }
}
