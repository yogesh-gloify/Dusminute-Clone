import React, { Component } from 'react';
import { View, Image, Linking , ScrollView} from 'react-native';
import { MasterView, Header, AppText, LeftActionType, AppButton } from '../shared';
import styles from './style';
import { SF_PRO_DISPLAY_MEDIUM, NUNITO_SANS } from '../shared/AppTheme';

var pageProps = {};
export default class SectionScreen extends Component {
    constructor(props){
        super(props);
        pageProps = props.route.params || {};
        this.buttonPress = this.buttonPress.bind(this);
    }

    buttonPress(){
        if(pageProps.item.webUrl)
            Linking.openURL(pageProps.item.webUrl);
    }

    render() {
        return (
            <MasterView>
                <Header title={pageProps.title} headerTitle={styles.headerTitle} leftAction={LeftActionType.back} navigation={this.props.navigation}/>
                <ScrollView contentContainerStyle={{paddingBottom: 20}} style={styles.mainContainer}>
                    <View style={styles.container}>
                            {pageProps.item.section1 ? <AppText fontType={SF_PRO_DISPLAY_MEDIUM} style={styles.section1}>{pageProps.item.section1}</AppText> : null}
                            {pageProps.item.section2 ? <Image style={styles.sectionImage} source={{uri: pageProps.item.section2}} resizeMode="contain" /> : null }
                            {/* {pageProps.item.section3 ? <AppText style={styles.section3}>{pageProps.item.section3}</AppText> : null} */}
                            {/* {pageProps.item.section4 ? <AppText style={styles.section4}>{pageProps.item.section4}</AppText> : null} */}
                            {pageProps.item.section5 ?<View style={styles.section5Contwainer}>
                                {pageProps.item.section5.map((desc)=> <AppText fontType={NUNITO_SANS} style={styles.section5}>{desc}</AppText>)}
                            </View> : null}
                            {/* {pageProps.item.section6 ? <AppText style={styles.section6}>{pageProps.item.section6}</AppText> : null} */}
                            {pageProps.item.section7 ? <AppButton style={styles.section7} text={pageProps.item.section7} onPress={this.buttonPress}/> : null}
                            {pageProps.item.section8 ? <AppText style={styles.section6}>{pageProps.item.section8}</AppText> : null}
                            {/* {pageProps.item.section9 ? <AppText style={styles.section6}>{pageProps.item.section9}</AppText> : null} */}
                            {pageProps.item.section10 ? <AppText style={styles.section10}>{pageProps.item.section10}</AppText> : null}
                        </View>
                </ScrollView>
            </MasterView>
        );
    }
}
