import React, { Component } from 'react';
import { Text, BackHandler, SafeAreaView, StatusBar, KeyboardAvoidingView, Alert, View, StyleSheet, Keyboard, Dimensions, ImageBackground, TouchableOpacity, Image, Modal, FlatList, ScrollView, RadioButton, Button, TextInput } from 'react-native'
import { config, msgProvider, localStorage, apifuntion, msgText, msgTitle, consolepro, Lang_chg, Font, Colors, mobileH, mobileW, localimag } from './Provider/utilslib/Utils';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import LinearGradient from 'react-native-linear-gradient';


export class Cancel_details extends Component {
    constructor(props) {
        super(props)

        this.state = {

        }
    }
    render() {
        return (
            <SafeAreaView style={styles.container}>
                <StatusBar
                    hidden={false}
                    backgroundColor={Colors.whiteColor}
                    translucent={false}
                    barStyle="dark-content"
                    networkActivityIndicatorVisible={true}
                />
                {/* ==============================for header start=================== */}

                <View style={{ width: mobileW, backgroundColor: Colors.header_color, alignItems: 'center' }}>
                    <View style={{ backgroundColor: Colors.header_color, height: mobileH * 7.5 / 100, flexDirection: 'row', alignItems: 'center', width: mobileW * 92 / 100, justifyContent: 'space-between' }}>
                        <TouchableOpacity
                            onPress={() => this.props.navigation.navigate('MyBookings')}
                            activeOpacity={1}
                            style={{ width: mobileW * 15 / 100 }}>
                            <Image resizeMode='contain' style={{ width: mobileW * 5.5 / 100, height: mobileW * 5.5 / 100, }}
                                source={localimag.header_back}></Image>
                        </TouchableOpacity>
                        <View style={{ width: mobileW * 67 / 100, alignItems: 'center', alignSelf: 'center', }}>
                            <Text style={{ fontSize: mobileW * 5.5 / 100, fontFamily: Font.FontMedium, color: Colors.white_color }}>
                                {Lang_chg.details_txt[config.language]}</Text></View>
                        <TouchableOpacity
                            activeOpacity={0.7}
                            style={{ width: mobileW * 15 / 100, alignItems: 'center', justifyContent: 'center', }} >
                            <Image resizeMode='contain' style={{ width: mobileW * 5.5 / 100, height: mobileW * 5.5 / 100, }}
                                source={localimag.white_menu}></Image>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* ========================header end =============== */}
                <KeyboardAwareScrollView showsVerticalScrollIndicator={false}
                    scrollEnabled={true}
                    showsHorizontalScrollIndicator={false} contentContainerStyle={{ width: mobileW, alignItems: 'center', paddingBottom: mobileH * 6 / 100 }} keyboardShouldPersistTaps='handled'>
                    {/* ==============================for Complete booking view================F */}
                    <View style={{ width: mobileW, paddingVertical: mobileH * 1.5 / 100, alignSelf: 'center', backgroundColor: Colors.placeholder_bg_color, paddingHorizontal: mobileW * 4 / 100, flexDirection: 'row', justifyContent: 'space-between' }}>
                        <Text style={{ fontSize: mobileW * 4 / 100, fontFamily: Font.FontMedium, color: Colors.please_color, width: mobileW * 72 / 100 }}>
                            {Lang_chg.BookingsID_text[config.language]}</Text>
                        <View style={{ alignItems: 'center', width: mobileW * 23 / 100, flexDirection: 'row', justifyContent: 'center' }}>
                            <View style={{ width: mobileW * 1.5 / 100, height: mobileW * 1.5 / 100, backgroundColor: Colors.cancelled_color, borderRadius: mobileW * 5 / 100 }}>
                            </View>
                            <Text style={{ color: Colors.cancelled_color, fontSize: mobileW * 3.5 / 100, fontFamily: Font.FontMedium, marginLeft: mobileW * 1 / 100 }}>{Lang_chg.cancelledTxt[config.language]}</Text>
                        </View>
                    </View>
                    {/* =======================================for location text=================== */}
                    <View style={{ width: mobileW * 95 / 100, alignSelf: 'center', marginTop: mobileH * 2 / 100 }}>
                        <Text style={{ color: Colors.header_color, fontSize: mobileW * 4.5 / 100, fontFamily: Font.FontSemiBold, marginLeft: mobileW * 1 / 100 }}>{Lang_chg.Location_text[config.language]}</Text>
                    </View>

                    {/* ====================for dotted view============== */}
                    <View style={{ alignSelf: 'center', width: mobileW * 90 / 100, flexDirection: 'row', marginTop: mobileH * 2.5 / 100 }}>
                        <View style={{ width: mobileW * 11 / 100, marginTop: mobileH * 2 / 100 }}>
                            <Image resizeMode='contain'
                                source={localimag.select_location}
                                style={{
                                    width: mobileW * 8 / 100,
                                    height: mobileW * 21 / 100,
                                }}>
                            </Image>
                        </View>
                        {/* ============ */}
                        <View style={{ width: mobileW * 73 / 100, }}>
                            <Text style={{ color: Colors.pickup_text_color, fontSize: mobileW * 3.3 / 100, fontFamily: Font.FontMedium, }}>{Lang_chg.Pick_up_text[config.language]}</Text>
                            <Text style={{ color: Colors.black_color, fontSize: mobileW * 3.5 / 100, fontFamily: Font.FontMedium, marginTop: mobileH * 0.3 / 100 }}>{Lang_chg.Floor_Yes_text[config.language]}</Text>

                            <View style={{ width: mobileW * 73 / 100, alignSelf: 'center', borderBottomWidth: 0.5, borderColor: Colors.detail_border_color, marginTop: mobileH * 1 / 100, }}>
                            </View>

                            <Text style={{ color: Colors.pickup_text_color, fontSize: mobileW * 3.3 / 100, fontFamily: Font.FontMedium, marginTop: mobileH * 2.8 / 100, }}>{Lang_chg.Drop_off_text[config.language]}</Text>
                            <Text style={{ color: Colors.black_color, fontSize: mobileW * 3.5 / 100, fontFamily: Font.FontMedium, marginTop: mobileH * 0.3 / 100 }}>{Lang_chg.NO18_text[config.language]}</Text>

                            <View style={{ width: mobileW * 73 / 100, alignSelf: 'center', borderBottomWidth: 0.5, borderColor: Colors.detail_border_color, marginTop: mobileH * 1 / 100, }}>
                            </View>
                        </View>
                    </View>

                    {/* =======================================for Towing Type text=================== */}
                    <View style={{ width: mobileW * 95 / 100, alignSelf: 'center', marginTop: mobileH * 2.7 / 100 }}>
                        <Text style={{ color: Colors.header_color, fontSize: mobileW * 4.5 / 100, fontFamily: Font.FontSemiBold, marginLeft: mobileW * 1 / 100 }}>{Lang_chg.Towing_Type_text[config.language]}</Text>
                    </View>
                    {/* ============================== */}
                    <View style={{ alignSelf: 'center', width: mobileW * 90 / 100, flexDirection: 'row', marginTop: mobileH * 1.5 / 100 }}>
                        <View style={{ width: mobileW * 22 / 100, }}>
                            <Image resizeMode='contain'
                                source={localimag.normal_towing}
                                style={{
                                    width: mobileW * 20 / 100,
                                    height: mobileW * 20 / 100,
                                }}>
                            </Image>
                        </View>
                        {/* ============ */}
                        <View style={{ width: mobileW * 68 / 100, justifyContent: 'center' }}>
                            <View style={{ alignSelf: 'center', width: mobileW * 68 / 100, justifyContent: 'space-between', flexDirection: 'row', }}>
                                <Text style={{ color: Colors.black_color, fontSize: mobileW * 4 / 100, fontFamily: Font.FontSemiBold, }}>{Lang_chg.normalTowing[config.language]}</Text>
                                <Text style={{ color: Colors.header_color, fontSize: mobileW * 3.8 / 100, fontFamily: Font.FontSemiBold, }}>{Lang_chg.distance_Km_txt[config.language]}</Text>
                            </View>
                            <Text style={{ color: Colors.please_color, fontSize: mobileW * 3.5 / 100, fontFamily: Font.FontMedium, marginTop: mobileH * 0.6 / 100 }}>{Lang_chg.suitable_for_txt[config.language]}</Text>
                        </View>
                    </View>
                    {/* =======================================for Billing Details text=================== */}
                    <View style={{ width: mobileW * 93 / 100, alignSelf: 'center', marginTop: mobileH * 2.8 / 100 }}>
                        <Text style={{ color: Colors.header_color, fontSize: mobileW * 4.5 / 100, fontFamily: Font.FontSemiBold }}>{Lang_chg.billDetails[config.language]}</Text>
                    </View>

                    <View style={{ alignSelf: 'center', width: mobileW * 93 / 100, justifyContent: 'space-between', flexDirection: 'row', marginTop: mobileH * 2 / 100, paddingVertical: mobileH * 0.8 / 100, borderBottomWidth: 1, borderBottomColor: Colors.detail_border_color }}>
                        <Text style={{ color: Colors.black_color, fontSize: mobileW * 3.8 / 100, fontFamily: Font.FontSemiBold, }}>{Lang_chg.totalKms[config.language]}</Text>
                        <Text style={{ color: Colors.black_color, fontSize: mobileW * 3.7 / 100, fontFamily: Font.FontMedium, }}>{Lang_chg.twelve_kms[config.language]}</Text>
                    </View>
                    <View style={{ alignSelf: 'center', width: mobileW * 93 / 100, justifyContent: 'space-between', flexDirection: 'row', marginTop: mobileH * 2 / 100, paddingVertical: mobileH * 0.8 / 100, borderBottomWidth: 1, borderBottomColor: Colors.detail_border_color }}>
                        <Text style={{ color: Colors.black_color, fontSize: mobileW * 3.8 / 100, fontFamily: Font.FontSemiBold, }}>{Lang_chg.total_price[config.language]}</Text>
                        <View>
                            <Text style={{ color: Colors.black_color, fontSize: mobileW * 3.7 / 100, fontFamily: Font.FontMedium, marginLeft: mobileW * 27 / 100 }}>{Lang_chg.price_txt[config.language]}</Text>
                            <Text style={{ color: Colors.header_color, fontSize: mobileW * 3 / 100, fontFamily: Font.FontMedium, marginTop: mobileH * 0.5 / 100 }}>{Lang_chg.tranasaction_id_txt[config.language]}</Text>
                        </View>
                    </View>

                    {/* ============================for Driver details view================ */}
                    <View style={{ width: mobileW, alignSelf: 'center', marginTop: mobileH * 4 / 100, backgroundColor: Colors.placeholder_bg_color, paddingHorizontal: mobileW * 4 / 100, paddingVertical: mobileH * 1 / 100 }}>

                        <Text style={{ color: Colors.cancelled_color, fontSize: mobileW * 3 / 100, fontFamily: Font.FontMedium }}>{Lang_chg.cancellationReasontxt[config.language]}</Text>
                        <Text style={{ color: Colors.black_color, fontSize: mobileW * 3 / 100, fontFamily: Font.FontMedium,textAlign : 'justify' ,marginTop : mobileH * 0.5/100,lineHeight : mobileH * 2/100}}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</Text>
                    </View>



                    {/* ========Rate Now Button============= */}

                    {/*  */}




                </KeyboardAwareScrollView>
            </SafeAreaView>
        )
    }
}
const styles = StyleSheet.create({
    container:
    {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.whiteColor
    },
})

export default Cancel_details