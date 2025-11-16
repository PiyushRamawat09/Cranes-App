import React, { Component } from 'react';
import { Text, BackHandler, SafeAreaView, StatusBar, KeyboardAvoidingView, Alert, View, StyleSheet, Keyboard, Dimensions, ImageBackground, TouchableOpacity, Image, Modal, FlatList, ScrollView, RadioButton, Button, TextInput } from 'react-native'
import { config, msgProvider, localStorage, apifuntion, msgText, msgTitle, consolepro, Lang_chg, Font, Colors, mobileH, mobileW, localimag, notification } from './Provider/utilslib/Utils';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

import StarRating from 'react-native-star-rating';

export class MyRatings extends Component {

    constructor(props) {
        super(props)

        this.state = {
            details: [
                {
                    id: 0,
                    heading: Lang_chg.wastePipeLeakageTxt[config.language],
                    secondhead: Lang_chg.removal2Txt[config.language],
                    image: localimag.providerImg,
                    rating: "5.0",
                    comments1: Lang_chg.userRivewTxt[config.language],
                    comments2: Lang_chg.processTxt[config.language]
                },
                {
                    id: 1,
                    heading: Lang_chg.wastePipeLeakageTxt[config.language],
                    secondhead: Lang_chg.removal2Txt[config.language],
                    image: localimag.providerImg,
                    rating: "5.0",
                    comments1: Lang_chg.userRivewTxt[config.language],
                    comments2: Lang_chg.processTxt[config.language]
                },
                {
                    id: 2,
                    heading: Lang_chg.wastePipeLeakageTxt[config.language],
                    secondhead: Lang_chg.removal2Txt[config.language],
                    image: localimag.providerImg,
                    rating: "5.0",
                    comments1: Lang_chg.userRivewTxt[config.language],
                    comments2: Lang_chg.processTxt[config.language]
                },
            ]
        }
    }
    render() {

        return (
           
                <SafeAreaView style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
                    <StatusBar
                        barStyle={'dark-content'}
                        hidden={false}
                        backgroundColor={Colors.whiteColor}
                        networkActivityIndicatorVisible={true} />

                    {/* Rating container */}


                    <View style={{ borderBottomWidth: 1, borderBottomColor: Colors.borderColor2, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', height: mobileH * 8 / 100 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', width: mobileW * 40 / 100, justifyContent: 'space-between' }}>

                            <TouchableOpacity
                                style={{ width: mobileW * 10 / 100, marginLeft: mobileW * 4.5 / 100, alignItems: 'center', justifyContent: 'center', borderRadius: mobileW * 4.5 / 100 }}
                                onPress={() => this.props.navigation.goBack()}
                            >
                                <View style={{ width: mobileW * 7 / 100 }}>
                                    <Image resizeMode='contain' style={{ width: mobileW * 5 / 100, height: mobileW * 5 / 100, }}
                                        source={localimag.backArrowBlack}></Image>
                                </View>

                            </TouchableOpacity>

                            <Text style={{
                                fontSize: mobileW * 5 / 100,
                                color: Colors.black_color,
                                fontFamily: Font.FontBold
                            }}>{Lang_chg.myRatingsTxt[config.language]}</Text>

                        </View>

                    </View>
                  

                    {/* wastePipe blockage view */}

                    <KeyboardAwareScrollView contentContainerStyle={{ paddingBottom: mobileW * 10 / 100 }} >
                
                        <FlatList
                            data={this.state.details}
                            keyExtractor={item => item.id}
                            renderItem={({ item, index }) => {
                                return (
                                    <View style={styles.mainContainer}>

                                             {/* booking Id */}

                    <View style={{ width: mobileW, borderBottomWidth: 1, borderColor: Colors.borderColor2 ,justifyContent : 'center', paddingBottom : mobileH * 1.5/100}}>

<Text style={{ fontSize: mobileW * 4 / 100, color: Colors.bookingIdtxt, fontFamily: Font.FontRegular, marginLeft: mobileW * 4 / 100 }}>{Lang_chg.bookingId[config.language]}</Text>
</View>
                                        <View style={{ marginLeft: mobileW * 4 / 100, marginTop : mobileH * 2/100 }}>
                                            <Text style={{ fontSize: mobileW * 4 / 100, color: Colors.black_color, fontFamily: Font.FontSemiBold }}>{item.heading}</Text>
                                            <Text style={{ fontSize: mobileW * 4 / 100, color: Colors.black_color, fontFamily: Font.FontSemiBold }}>{item.secondhead}</Text>

                                            <Text style={{ fontSize: mobileW * 3.5 / 100, color: Colors.redColor, marginTop: mobileH * 1.5 / 100 }}>{Lang_chg.providerTxt[config.language]}</Text>
                                        </View>

                                        {/* Image View */}

                                        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: mobileH * 1 / 100, marginLeft: mobileW * 4 / 100 }}>
                                            <Image source={item.image} style={{ height: mobileW * 10 / 100, width: mobileW * 10 / 100, borderRadius: mobileW * 20 / 100 }}></Image>
                                            <View>
                                                <Text style={{ fontSize: mobileW * 4 / 100, color: Colors.black_color, fontFamily: Font.FontSemiBold, marginLeft: mobileW * 3 / 100 }}>{Lang_chg.mayankTxt[config.language]}</Text>
                                            </View>
                                        </View>

                                        {/* Rating View */}

                                        <View style={{
                                            width: mobileW,
                                            marginTop: mobileH * 1 / 100,
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                            // backgroundColor: 'red',
                                            marginLeft: mobileW * 4 / 100,
                                        }}>
                                            <StarRating
                                                fullStar={localimag.star2Img}
                                                emptyStar={localimag.star2Img}
                                                // halfStarColor={Colors.redColor}
                                                // disabled={false}
                                                maxStars={5}
                                                starSize={mobileW * 4 / 100}
                                                rating={4}
                                                containerStyle={{ width: mobileW * 25 / 100 }}
                                            />
                                            <Text style={{ color: Colors.black_color, fontFamily: Font.FontSemiBold, fontSize: mobileW * 3.5 / 100, marginLeft: mobileW * 2 / 100, }}>{item.rating}
                                            </Text>
                                        </View>


                                        <View style={{ marginLeft: mobileW * 4 / 100, marginTop: mobileH * 1 / 100 }}>
                                            <Text style={{ fontSize: mobileW * 3.5 / 100, color: Colors.black_color }}>{item.comments1}</Text>
                                            <Text style={{ fontSize: mobileW * 3.5 / 100, color: Colors.black_color }}>{item.comments2}</Text>

                                            
                                        </View>
                                        
                                        
                                    </View>
                                )
                            }}

                        />

            
                    {/* </FlatList> */}




                    
                    </KeyboardAwareScrollView>
                </SafeAreaView>
        
        )
    }
}

const styles = StyleSheet.create({
    mainContainer: {
        width: mobileW,
        borderBottomWidth: 1,
        paddingVertical: mobileH * 2 / 100,
        borderBottomColor: Colors.borderColor2
    }
})

export default MyRatings