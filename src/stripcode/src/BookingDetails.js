import { BackHandler, Linking, Alert, View, Text, SafeAreaView, StyleSheet, ImageBackground, Image, Modal, StatusBar, FlatList, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import React, { Component } from 'react'
// 

import { mobileH, mobileW, localimag, Colors, Font, Lang_chg, config } from '../../Provider/utilslib/Utils';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'



export default class BookingDetails extends Component {

    render() {
        return (
            <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
                <SafeAreaView style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
                    <StatusBar 
                    barStyle={'dark-content'}
                        hidden={false}
                        backgroundColor={Colors.whiteColor}
                        networkActivityIndicatorVisible={true} />

                    {/* booking details container */}

                 
                        <View style={{ borderBottomWidth:1, borderBottomColor: Colors.border_color, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', height : mobileH * 8/100 }}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', width: mobileW * 40 / 100, justifyContent: 'space-between' }}>

                                <TouchableOpacity
                                    style={{ width: mobileW * 10 / 100,  marginLeft: mobileW * 4.5 / 100, alignItems: 'center', justifyContent: 'center', borderRadius: mobileW * 4.5 / 100 }}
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
                                }}>{Lang_chg.bookingDetailsTxt[config.language]}</Text>

                            </View>
                            {/* menu image container */}

                            <View style={{  marginRight: mobileW * 5 / 100 }}>
                                <TouchableOpacity activeOpacity={0.7}>
                                    <Image source={localimag.menu} resizeMode='contain' style={{ width: mobileW * 5 / 100, height: mobileW * 5 / 100, }}  ></Image>
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* divider */}

                        {/* <View style={styles.LineContainer}>
                            <View style={styles.line}></View>
                        </View> */}

<KeyboardAwareScrollView contentContainerStyle={{ paddingBottom: mobileW * 20 / 100 }} >

                        <View style={{ paddingVertical:mobileH*2/100 , width : mobileW * 95/100, alignSelf :  'center', flexDirection: 'row', justifyContent: 'space-between' }}>
                            <View style = {{width : mobileW * 70/100}}>
                            
                        <Text style={{ fontSize: mobileW * 4 / 100, color: Colors.bookingIdtxt, fontFamily: Font.FontRegular }}>{Lang_chg.bookingId[config.language]}</Text>
                        </View>
                            <View style={{width : mobileW * 30/100, flexDirection : 'row', alignItems : 'center'}}>

                                {/* Dot View */}

                                <View style = {{height : mobileW * 2/100, width : mobileW * 2/100, borderRadius : mobileW * 10/100, backgroundColor : Colors.complete_color}}>

                                </View>

                                <Text style={{ marginLeft : mobileW * 2/100,fontSize: mobileW * 4 / 100, color: Colors.complete_color, fontFamily: Font.FontBold }}>{Lang_chg.completedTxt[config.language]}</Text>
                            </View>
                        </View>

                        {/* divider */}

                        <View style={styles.LineContainer}>
                            <View style={styles.line}></View>
                        </View>
                  




                        {/* Booking Details Heading */}

                        <View style={{ backgroundColor: Colors.backGroundColor }}>
                            <View style={{ marginTop: mobileW * 1.5 / 100, marginBottom: mobileW * 2 / 100, marginLeft: mobileW * 5 / 100 }}>
                                <Text style={{ fontSize: mobileW * 5 / 100, color: Colors.black_color, fontFamily: Font.FontSemiBold }}>{Lang_chg.bookingDetailsTxt[config.language]}</Text>
                            </View>
                        </View>

                        {/* date,time and charges */}

                        <View style={{ backgroundColor: Colors.whiteColor, paddingVertical: mobileH * 1.5 / 100, justifyContent: 'center' }}>

                            <View style={{ flexDirection: 'row', width: mobileW, marginLeft: mobileW * 5 / 100, justifyContent: 'space-around' }}>

                                <View style={{ flexDirection: "row", marginLeft: mobileW * 9 / 100 }}>
                                    <Text style={{ fontSize: mobileW * 4 / 100, color: Colors.bookingIdtxt, fontFamily: Font.FontSemiBold, width: mobileW * 15 / 100 }}>{Lang_chg.dateTxt[config.language]}</Text>
                                    <Text style={{ fontSize: mobileW * 4 / 100, color: Colors.bookingIdtxt, fontFamily: Font.FontRegular, width: mobileW * 50 / 100 }}>{Lang_chg.dateNumberTxt[config.language]}</Text>
                                </View>

                                <View style={{ flexDirection: "row" }}>
                                    <Text style={{ fontSize: mobileW * 4 / 100, color: Colors.bookingIdtxt, fontFamily: Font.FontSemiBold }}>{Lang_chg.timeTxt[config.language]}</Text>
                                    <Text style={{ fontSize: mobileW * 4 / 100, color: Colors.bookingIdtxt, fontFamily: Font.FontRegular, width: mobileW * 50 / 100 }}>{Lang_chg.timeNumberTxt[config.language]}</Text>
                                </View>

                            </View>

                            <View style={{ flexDirection: "row", marginLeft: mobileW * 5 / 100, marginTop: mobileW * 2 / 100 }}>
                                <Text style={{ fontSize: mobileW * 4 / 100, color: Colors.bookingIdtxt, fontFamily: Font.FontSemiBold, width: mobileW * 38 / 100 }}>{Lang_chg.VisitingChargesTxt[config.language]}</Text>
                                <Text style={{ fontSize: mobileW * 4 / 100, color: Colors.bookingIdtxt, fontFamily: Font.FontRegular, width: mobileW * 50 / 100 }}>{Lang_chg.rs[config.language]}</Text>
                            </View>


                        </View>

                        {/* Service Details */}

                        <View style={{ backgroundColor: Colors.backGroundColor }}>
                            <View style={{ marginTop: mobileW * 1.5 / 100, marginLeft: mobileW * 5 / 100, marginBottom: mobileW * 2 / 100 }}>
                                <Text style={{ fontSize: mobileW * 5 / 100, color: Colors.black_color, fontFamily: Font.FontSemiBold }}>{Lang_chg.serviceDetailsTxt[config.language]}</Text>
                            </View>
                        </View>

                        <View style={{ height: mobileH * 30 / 100, justifyContent: 'center', backgroundColor: Colors.whiteColor, }}>

                            <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: mobileW * 5 / 100 }}>

                                <Image source={localimag.basinImage} style={{ height: mobileW * 20 / 100, width: mobileW * 28 / 100, borderRadius: mobileW * 3 / 100 }}></Image>

                                <Text style={{ fontSize: mobileW * 3.8 / 100, color: Colors.black_color, fontFamily: Font.FontSemiBold, marginLeft: mobileW * 3 / 100 }}>{Lang_chg.wastePipeTxt[config.language]}</Text>
                            </View>

                            {/* divider */}

                            <View style={styles.dividerContainer}>
                                <View style={styles.dividerline}></View>
                            </View>

                            {/* second Image */}

                            <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: mobileW * 5 / 100 }}>

                                <Image source={localimag.basinImage} style={{ height: mobileW * 20 / 100, width: mobileW * 28 / 100, borderRadius: mobileW * 3 / 100, marginTop: mobileW * 5 / 100 }}></Image>
                                <View>
                                    <Text style={{ fontSize: mobileW * 3.8 / 100, color: Colors.black_color, fontFamily: Font.FontSemiBold, marginLeft: mobileW * 3 / 100 }}>{Lang_chg.blockageTxt[config.language]}</Text>
                                    <Text style={{ fontSize: mobileW * 3.8 / 100, color: Colors.black_color, fontFamily: Font.FontSemiBold, marginLeft: mobileW * 3 / 100 }}>{Lang_chg.removalTxt[config.language]}</Text>
                                </View>
                            </View>
                        </View>

                        {/* Customer Details heading */}

                        <View style={{ backgroundColor: Colors.backGroundColor }}>
                            <View style={{ marginTop: mobileW * 1.5 / 100, marginLeft: mobileW * 5 / 100, marginBottom: mobileW * 2 / 100, }}>
                                <Text style={{ fontSize: mobileW * 5 / 100, color: Colors.black_color, fontFamily: Font.FontSemiBold }}>{Lang_chg.customerDetailsTxt[config.language]}</Text>
                            </View>
                        </View>


                        {/* MAP conatiner View */}

                        <View style={{ height: mobileH * 68 / 100, backgroundColor: Colors.whiteColor, }}>

                            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: mobileW * 5 / 100, marginLeft: mobileW * 5 / 100 }}>

                                <View >
                                    <Text style={{ fontSize: mobileW * 3.8 / 100, color: Colors.black_color, fontFamily: Font.FontSemiBold }}>{Lang_chg.customerNAmeTxt[config.language]}</Text>
                                    <Text style={{ fontSize: mobileW * 3.8 / 100, color: Colors.black_color, fontFamily: Font.FontRegular, marginTop: mobileW * 2 / 100 }}>{Lang_chg.Avinash[config.language]}</Text>
                                </View>

                                <View style={{ marginLeft: mobileW * 20 / 100 }}>
                                    <Text style={{ fontSize: mobileW * 3.8 / 100, color: Colors.black_color, fontFamily: Font.FontSemiBold }}>{Lang_chg.mobile_no_txt[config.language]}</Text>
                                    <Text style={{ fontSize: mobileW * 3.8 / 100, color: Colors.black_color, fontFamily: Font.FontRegular, marginTop: mobileW * 2 / 100 }}>{Lang_chg.numberTxt[config.language]}</Text>
                                </View>
                            </View>

                            <View style={{ marginTop: mobileW * 2 / 100, marginLeft: mobileW * 5 / 100 }}>
                                <Text style={{ fontSize: mobileW * 3.8 / 100, color: Colors.black_color, fontFamily: Font.FontSemiBold }}>{Lang_chg.email_txt[config.language]}</Text>
                                <Text style={{ fontSize: mobileW * 3.8 / 100, color: Colors.black_color, fontFamily: Font.FontRegular, marginTop: mobileW * 2 / 100 }}>{Lang_chg.avinashMail[config.language]}</Text>
                            </View>

                            <View style={{ marginTop: mobileW * 2 / 100, marginLeft: mobileW * 5 / 100 }}>
                                <Text style={{ fontSize: mobileW * 3.8 / 100, color: Colors.black_color, fontFamily: Font.FontSemiBold }}>{Lang_chg.customerAddress[config.language]}</Text>
                                <Text style={{ fontSize: mobileW * 3.4 / 100, color: Colors.black_color, fontFamily: Font.FontRegular, marginTop: mobileW * 2 / 100 }}>{Lang_chg.addressTxt[config.language]}</Text>
                            </View>

                            <View style={{ marginTop: mobileW * 2 / 100, width: mobileW }}>
                                <Image source={localimag.map} style={{ width: mobileW * 95 / 100, height: mobileW * 40 / 100, alignSelf: 'center', borderRadius: mobileW * 3 / 100 }}></Image>
                            </View>

                            <View style={{ marginTop: mobileW * 2 / 100, marginLeft: mobileW * 5 / 100 }}>
                                <Text style={{ fontSize: mobileW * 4 / 100, color: Colors.black_color, fontFamily: Font.FontSemiBold }}>{Lang_chg.problemImg[config.language]}</Text>
                                <View style={{ flexDirection: 'row',justifyContent:'space-between',width:mobileW*55/100 }}>


                                    <Image source={localimag.basinImage} style={{ height: mobileW * 20 / 100, width: mobileW * 25 / 100, borderRadius: mobileW * 3 / 100, marginTop: mobileW * 5 / 100 }}></Image>
                                    {/* <View style={{ marginLeft: mobileW * 4 / 100 }}> */}
                                        <Image source={localimag.basinImage} style={{ height: mobileW * 20 / 100, width: mobileW * 25 / 100, borderRadius: mobileW * 2 / 100, marginTop: mobileW * 5 / 100 }}></Image>
                                    {/* </View> */}

                                </View>
                            </View>


                        </View>

                        {/* Provider View */}

                        <View style={{ backgroundColor: Colors.backGroundColor }}>
                            <View style={{ marginTop: mobileW * 1.5 / 100, marginLeft: mobileW * 5 / 100, marginBottom: mobileW * 2 / 100 }}>
                                <Text style={{ fontSize: mobileW * 5 / 100, color: Colors.black_color, fontFamily: Font.FontSemiBold }}>{Lang_chg.providerDetailsTxt[config.language]}</Text>
                            </View>
                        </View>

                        <View style={{ height: mobileH * 18 / 100, justifyContent: 'center', backgroundColor: Colors.whiteColor, }}>

                            <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: mobileW * 5 / 100 }}>

                                <Image source={localimag.providerImg} style={{ height: mobileW * 20 / 100, width: mobileW * 20 / 100, borderRadius: mobileW * 20 / 100 }}></Image>
                                <View>
                                    <Text style={{ fontSize: mobileW * 5 / 100, color: Colors.black_color, fontFamily: Font.FontSemiBold, marginLeft: mobileW * 3 / 100 }}>{Lang_chg.mayankTxt[config.language]}</Text>
                                    <Text style={{ fontSize: mobileW * 3.8 / 100, color: Colors.black_color, fontFamily: Font.FontRegular, marginLeft: mobileW * 3 / 100 }}>{Lang_chg.mayankNoTxt[config.language]}</Text>
                                    <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: mobileW * 2.5 / 100 }}>
                                        <Image source={localimag.ratingImg} style={{ height: mobileW * 3.8 / 100, width: mobileW * 3.8 / 100 }} />
                                        <Text style={{ fontSize: mobileW * 3.8 / 100, color: Colors.black_color, fontFamily: Font.FontRegular, marginLeft: mobileW * 1 / 100 }}>{Lang_chg.rating[config.language]}</Text>
                                    </View>
                                </View>
                            </View>

                        </View>

                        {/* Tracking View */}


                        <View style={{ backgroundColor: Colors.backGroundColor }}>
                            <View style={{ marginTop: mobileW * 1.5 / 100, marginLeft: mobileW * 5 / 100, marginBottom: mobileW * 2 / 100 }}>
                                <Text style={{ fontSize: mobileW * 5 / 100, color: Colors.black_color, fontFamily: Font.FontSemiBold }}>{Lang_chg.trackingTxt[config.language]}</Text>
                            </View>
                        </View>

                        <View style={{ backgroundColor: Colors.whiteColor, marginTop: mobileW * 5 / 100, flexDirection: 'row' }}>

                            <Image source={localimag.listImg} style={{ height: mobileW * 60 / 100, width: mobileW * 15 / 100, resizeMode: 'contain' }}></Image>

                            {/* Text View */}

                            <View >

                                <View >
                                    <Text style={{ fontSize: mobileW * 3.8 / 100, color: Colors.black_color, fontFamily: Font.FontSemiBold }}>{Lang_chg.acceptedtx[config.language]}</Text>
                                    <Text style={{ fontSize: mobileW * 3 / 100, color: Colors.back_color, fontFamily: Font.FontRegular }}>{Lang_chg.trackingDetailsTxt[config.language]}</Text>
                                </View>

                                <View style = {{marginTop : mobileH * 2/100}}>
                                <Text style={{ fontSize: mobileW * 3.8 / 100, color: Colors.black_color, fontFamily: Font.FontSemiBold }}>{Lang_chg.ontTheWayTxt[config.language]}</Text>
                                <Text style={{ fontSize: mobileW * 3 / 100, color: Colors.back_color, fontFamily: Font.FontRegular }}>{Lang_chg.trackingDetailsTxt[config.language]}</Text>
                                </View>

                                <View style = {{marginTop : mobileH * 2/100}}>
                                    <Text style={{ fontSize: mobileW * 3.8 / 100, color: Colors.black_color, fontFamily: Font.FontSemiBold }}>{Lang_chg.reachedTxt[config.language]}</Text>
                                    <Text style={{ fontSize: mobileW * 3 / 100, color: Colors.back_color, fontFamily: Font.FontRegular }}>{Lang_chg.trackingDetailsTxt[config.language]}</Text>
                                </View>

                                <View style = {{marginTop : mobileH * 2/100}}>
                                    <Text style={{ fontSize: mobileW * 3.8 / 100, color: Colors.black_color, fontFamily: Font.FontSemiBold }}>{Lang_chg.startWorkTxt[config.language]}</Text>
                                    <Text style={{ fontSize: mobileW * 3 / 100, color: Colors.back_color, fontFamily: Font.FontRegular }}>{Lang_chg.trackingDetailsTxt[config.language]}</Text>
                                </View>

                                <View style = {{marginTop : mobileH * 2/100}}>
                                    <Text style={{ fontSize: mobileW * 3.8 / 100, color: Colors.black_color, fontFamily: Font.FontSemiBold }}>{Lang_chg.completeWorkTxt[config.language]}</Text>
                                    <Text style={{ fontSize: mobileW * 3 / 100, color: Colors.back_color, fontFamily: Font.FontRegular }}>{Lang_chg.trackingDetailsTxt[config.language]}</Text>
                                </View>
                            </View>
                        </View>

                        {/* Show less  View */}

                                <View style = {{marginLeft : mobileW * 15/100, marginTop : mobileW * 3/100, flexDirection : 'row', alignItems :"center"}}>
                                    <TouchableOpacity style = {{flexDirection : 'row', alignItems : 'center', justifyContent : 'center',}} activeOpacity={ 0.7}>
                                    <Text style = {{fontSize : mobileW * 4/100, color : Colors.redColor}}>{Lang_chg.showLessTxt[config.language]}</Text>
                                    <View style = {{marginLeft : mobileW * 2/100}}>
                                    <Image source={localimag.up_arrow} style = {{height : mobileW *3/100, width : mobileW * 3/100}}></Image>
                                    </View>
                                    </TouchableOpacity>
                                </View>
                        {/* Rate Now button */}

                        <TouchableOpacity
                            onPress={() => {
                                this.props.navigation.navigate('Ratenow')
                            }}

                            activeOpacity={0.7}
                            style={{
                                height: mobileW * 15 / 100,
                                width: mobileW * 90 / 100,
                                backgroundColor: Colors.OtpVerifyBtnColor,
                                alignSelf: 'center',
                                borderRadius: mobileW * 2 / 100,
                                alignItems: "center",
                                justifyContent: 'center',
                                marginTop: mobileW * 10 / 100
                            }} >
                            <View style={{ flexDirection: 'row', alignSelf: 'flex-end', width: mobileW * 50 / 100, justifyContent: 'space-around' }}>
                                <View style={{ marginRight: mobileW * 25 / 100, justifyContent : 'center' , alignItems : 'center'}}>
                                    <Text style={{
                                        fontSize: mobileW * 5 / 100,
                                        color: Colors.whiteColor,
                                        fontFamily: Font.FontBold,

                                    }}>

                                        {Lang_chg.rateNowTxt[config.language]}
                                    </Text>

                                </View>
                                <View style={{ marginRight: mobileW * 5 / 100 }}>
                                    <Image source={localimag.rightArrow} style={{ height: mobileW * 6 / 100, height: mobileW * 6 / 100, resizeMode: 'contain' }} />
                                </View>

                            </View>

                        </TouchableOpacity>


                    </KeyboardAwareScrollView>
                </SafeAreaView>
            </View>
        )
    }
}

const styles = StyleSheet.create({
    LineContainer: {
        width: mobileW,
        flexDirection: "row",
        justifyContent: 'center',
        alignSelf: 'center',
        // paddingHorizontal: mobileW * 10 / 100
    },

    line: {
        // marginTop: mobileH * 2 / 100,
        height: mobileW * 0.5 / 100,
        width: mobileW,
        backgroundColor: Colors.lineColor
    },
    dividerContainer: {
        width: mobileW,
        flexDirection: "row",
        justifyContent: 'center',
        alignSelf: 'center',
        paddingHorizontal: mobileW * 10 / 100
    },

    dividerline: {
        marginTop: mobileH * 2 / 100,
        height: mobileW * 0.5 / 100,
        width: mobileW * 90 / 100,
        alignSelf: 'center',
        backgroundColor: Colors.lineColor
    },
})