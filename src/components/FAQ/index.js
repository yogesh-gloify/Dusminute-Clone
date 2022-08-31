import React, {Component,createRef} from 'react';
import {View, FlatList, Image, TouchableOpacity, AppState} from 'react-native';
import Service from '../../utilities/Service';
import {
  MasterView,
  AppText,
  CardView,
  AppButton,
  Header,
  LeftActionType,
  AppIcon,
  IconType,
  TOUCHABLE_ACTIVE_OPACITY,
} from '../shared';
import styles from './style';
import {
  SF_PRO_DISPLAY_BOLD,
  SF_PRO_DISPLAY,
  HORIZONTALMARGIN,
  PRIMARY_COLOR,
  SF_PRO_DISPLAY_MEDIUM,
} from '../shared/AppTheme';
import Collapsible from 'react-native-collapsible';
import {Progressbar} from '../shared/Progressbar';
class Faq extends Component {
  constructor(props) {
    super(props);
    this.state = {
        isExpand:false,
        isLoading:true,
    faqs:[],
    activeindex:-1  
    };
    this.flatListRef = createRef();
    this.faqRender=this.faqRender.bind(this);
  }
  componentDidMount(){
    Service.faqList().then(res=>{
     this.setState({
       faqs:res.data,
       isLoading:false
     })
    })
  }
faqRender(item,index){
  // this.flatListRef.scrollToIndex();
//   if ((this.flatListRef !== null) && (this.flatListRef?.current !== null)){
//     this.flatListRef.scrollToIndex({animated: true, index:index});
// }
console.log("FAQ",item)
  return(  <View style={styles.groceryCollapseTitle}>
  
        
        <TouchableOpacity
          activeOpacity={TOUCHABLE_ACTIVE_OPACITY}
          onPress={() => {
            this.setState({
                activeindex:index,
                isExpand:this.state.activeindex===index&& this.state.isExpand?false:true
                
            })
         
          }}>
          <View style={styles.groceryItem}>
            <AppText style={styles.groceryName} fontType={SF_PRO_DISPLAY_BOLD}>
             {item.question}
            </AppText>
            <AppIcon
              style={styles.drowdowArrow}
              iconType={IconType.materialIcons}
              name={
              this.state.activeindex===index && this.state.isExpand?'keyboard-arrow-up' : 'keyboard-arrow-down'
              }
              size={20}
            />
          </View>
        </TouchableOpacity>
        <Collapsible collapsed={ this.state.activeindex===index && this.state.isExpand ?false:true}>
          <View style={styles.groceryItem}>
          <AppText style={styles.groceryName} fontType={SF_PRO_DISPLAY}>
             {item.answer}
            </AppText>
          </View>
        </Collapsible>
      </View>
    
  )
}
  render() {
    return <>
    <MasterView>
    <Header title="FAQS" headerTitle={styles.headerTitle} leftAction={LeftActionType.back} navigation={this.props.navigation}/>
     
   
        {this.state.isLoading ? (
          <View>
            <Progressbar color={PRIMARY_COLOR} size="small" />
          </View>
        ) : (<>
        <View style={styles.container}>
          <FlatList
            ref={(ref) => (this.flatListRef = ref)}
            data={this.state.faqs}
            renderItem={({item, index}) => this.faqRender(item, index)}
            showsVerticalScrollIndicator={false}
            keyExtractor={(item) => item._id.toString()}
            initialScrollIndex={this.state.activeindex}
            onScrollToIndexFailed={(info) => {
              const wait = new Promise((resolve) => setTimeout(resolve, 500));
              wait.then(() => {
                this.flatListRef.current?.scrollToIndex({
                  index: info.index,
                  animated: true,
                });
              });
            }}
          />
          </View>
          {/* <AppText>Welcome to Faqs</AppText> */}
          </>
        )}
    
    </MasterView>
        </>;
  }
}

export default Faq