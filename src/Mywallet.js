import React, { Component } from 'react';
import { StyleSheet, Text, View, Image, FlatList, ImageBackground, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Font } from './Provider/Colorsfont';
import { StatusBar } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { Lang_chg, config, localimag, mobileH, mobileW } from './Provider/utilslib/Utils';
import { DrawerActions } from '@react-navigation/native';

export class Mywallet extends Component {
    // _didFocusSubscription;
    // _willBlurSubscription;
    constructor(props) {

        super(props)

        this.state = {
            activestatus: 0,

            earninghistory_arr: [
                { id: 0, orderid: "#67577368726", RM: "- 900 AED", arrow_img: localimag.red_arrow, deliveydate: "30 May 2023,09:40AM", transId: "#8748743890", name: 'Normal Towing',  },
                { id: 1, orderid: "#67577368727", RM: "+ 120 AED", arrow_img: localimag.green_arrow, deliveydate: "30 May 2023,09:40AM", transId: "#8748743891", name: 'Normal Towing',},
                { id: 2, orderid: "#67577368728", RM: "- 900 AED", arrow_img: localimag.red_arrow, deliveydate: "30 May 2023,09:40AM", transId: "#8748743892", name: 'Normal Towing', },
                { id: 3, orderid: "#67577368729", RM: "+ 120 AED", arrow_img: localimag.green_arrow, deliveydate: "30 May 2023,09:40AM", transId: "#8748743893", name: 'Normal Towing', },
            ],

        }
        // this._didFocusSubscription = props.navigation.addListener('focus', payload =>
        //     BackHandler.addEventListener('hardwareBackPress', this.handleBackPress)
        // );

    }
    componentDidMount() {
    //     this._willBlurSubscription = this.props.navigation.addListener('blur', payload =>
    //         BackHandler.removeEventListener('hardwareBackPress', this.handleBackPress)
    //     );
    // }
    //    for backhandler
    // handleBackPress = () => {
    //     return true;
    };
    render() {
        return (

            <SafeAreaView style={{
                flex: 1,
                backgroundColor: Colors.whiteColor
            }}>
                <StatusBar
                    hidden={false}
                    translucent={false}
                    barStyle="dark-content"
                    networkActivityIndicatorVisible={true}
                />

                {/* ------------------ Header--------------------- */}
                <View style={{
                        width: mobileW,
                        alignSelf: 'center',
                        height: mobileH * 7.5 / 100,
                        backgroundColor: Colors.header_color,
                        justifyContent: 'center'
                    }}>
                        <View style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            marginTop: mobileH * 1 / 100

                        }}>
                            <TouchableOpacity
                                style={{
                                    marginLeft: mobileW * 5 / 100,
                                    width: mobileW * 33/ 100
                                }}
                                activeOpacity={0.7}
                                onPress={() => {this.props.navigation.goBack()
                                    
                                }}
                            >
                                <Image source={localimag.header_back}
                                    resizeMode='contain'
                                    style={{
                                        width: mobileW * 5.5 / 100,
                                        height: mobileW * 5.5 / 100,
                                        transform: [config.language == 1 ? { scaleX: -1, } : { scaleX: 1, },],
                                    }}
                                />
                            </TouchableOpacity>
                            <Text style={{
                                fontSize: mobileW * 5.5 / 100,
                                color: Colors.whiteColor,
                                fontFamily: Font.FontSemiBold,
                                // marginLeft: mobileW * 2.5 / 100
                                textAlign: 'center',
                                // backgroundColor : 'red'
                            }}>{Lang_chg.wallet_txt[config.language]}</Text>
                        </View>
                    </View>


                    <View style={{ alignItems: 'center', justifyContent: 'center', alignSelf: 'center', height: mobileH * 60 / 100 }}>
                        <Image resizeMode='contain' style={{ width: mobileH * 40 / 100, height: mobileH * 40 / 100 }} source={localimag.no_data}></Image>
                    </View>






                {/* <View style={{
                    height: mobileH * 20 / 100,
                    width: mobileW,
                    alignSelf: 'center',
                    backgroundColor: Colors.wallet_background_color,
                    justifyContent: 'center'
                }} >

                    <View style={{
                        alignItems: 'center',
                        marginTop: mobileH * 2 / 100,

                    }} >
                        <Text style={{
                            fontSize: mobileW * 10 / 100,
                            fontFamily: Font.FontMedium,
                            color: Colors.edit_color
                        }} >300 AED
                        </Text>

                        <Text style={{
                            // bottom: 5,
                            fontSize: mobileW * 3.4 / 100,
                            fontFamily: Font.FontSemiBold,
                            color: Colors.black_color
                        }} >
                            {Lang_chg.totalwalletAmt[config.language]}
                        </Text>
                    </View>
                </View>


                <View style={{
                    paddingVertical: mobileH * 1 / 100,
                    width: mobileW,
                    backgroundColor: Colors.select_location,
                    justifyContent: 'space-between',
                    flexDirection: 'row',
                    alignItems: 'center'
                }} >
                    <Text style={{
                        marginLeft: mobileW * 5 / 100,
                        fontSize: mobileW * 4 / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.whiteColor
                    }} >{Lang_chg.transaction_txt[config.language]}</Text>

                </View> */}


                {/* ------------------ earninghistory_arr ---------- */}

                {/* <FlatList
                    data={this.state.earninghistory_arr}
                    horizontal={false}
                    contentContainerStyle={{ paddingBottom: mobileH * 5/ 100, marginTop: mobileH * 0.8/ 100 }}
                    showsVerticalScrollIndicator={false}
                    // refreshing={this.state.refresh}
                    // onRefresh={this._onRefresh}
                    renderItem={({ item, index }) =>

                        <TouchableOpacity
                            activeOpacity={0.7} style={{
                                marginVertical: mobileH * 1 / 100,
                                width: mobileW,
                                backgroundColor: Colors.whiteColor,
                                width: mobileW,
                                paddingVertical: mobileH * 0.5 / 100,
                                justifyContent: 'space-between',
                                alignSelf: 'center',
                                alignItems: 'center',
                                borderBottomWidth: mobileW * 0.2/ 100,
                                borderBottomColor: Colors.dividerColor,
                                paddingHorizontal: mobileW * 4 / 100
                            }} >
                            <View style={{
                                width: mobileW,
                                paddingHorizontal: mobileW * 4 / 100,
                                flexDirection: 'row',
                                justifyContent: 'space-between'
                            }} >
                                <Text style={{
                                    fontSize: mobileW * 3.2 / 100,
                                    fontFamily: Font.FontMedium,
                                    color: Colors.black_color
                                }} >{Lang_chg.bookingId[config.language]} : {item.orderid} </Text>

                                
                            </View> */}

{/* 
                            <View style={{
                                width: mobileW * 90 / 100,
                                paddingVertical: mobileH * 1 / 100,
                                flexDirection: 'row',
                                // paddingHorizontal : mobileW * 2/100,
                            }} >

                                <Image style={{
                                    height: mobileW * 12 / 100,
                                    width: mobileW * 12 / 100,

                                }} source={item.arrow_img}>
                                </Image>

                                <View>
                                    <View style={{
                                        justifyContent: 'space-between',
                                        flexDirection: 'row',
                                        width: mobileW * 79 / 100,


                                    }} >
                                        <View style={{
                                            width: mobileW * 47.6 / 100,
                                            paddingLeft: mobileW * 3 / 100

                                        }} >
                                            <Text style={{
                                                fontSize: mobileW * 3.8 / 100,
                                                fontFamily: Font.FontMedium,
                                                color: Colors.black_color,
                                                textAlign : config.language == 1 ? 'left' : 'left'
                                            }}>{item.name}</Text>
                                        </View>
                                        <Text style={{
                                            marginTop: mobileH * 0.5 / 100,
                                            fontFamily: Font.FontSemiBold,
                                            fontSize: mobileW * 4 / 100,
                                            color: item.arrow_img == localimag.red_arrow ? "#ff2b2b" : Colors.complete_color,
                                            
                                        }} >{item.RM}</Text>
                                    </View>

                                
                                    <View style={{
                                        width: mobileW * 78 / 100,
                                        paddingLeft: mobileW * 3 / 100,
                                        // marginTop: mobileH * 0.5 / 100
                                    }}  >
                                        <Text style={{
                                            fontSize: mobileW * 3 / 100,
                                            fontFamily: Font.FontRegular,
                                            color: Colors.placeholder_color2,
                                            textAlign : config.language == 1 ? 'left' : 'left'
                                        }} >{item.deliveydate}</Text>
                                    </View>
                                    <View style={{
                                        marginTop: mobileH * 0.5 / 100,
                                        justifyContent: 'space-between',
                                        flexDirection: 'row',
                                        width: mobileW * 78 / 100,
                                        paddingLeft: mobileW * 3 / 100
                                    }} >

                                        <Text style={{
                                            fontSize: mobileW * 2.7 / 100,
                                            fontFamily: Font.FontMedium,
                                            color: Colors.select_location,
                                            textAlign : config.language == 0 ? 'left' : 'left'
                                        }}>{Lang_chg.tranasaction_id_txt[config.language]} : {item.transId}</Text>

                                    </View>
                                </View>
                            </View>
                        </TouchableOpacity>
                    }
                /> */}
            </SafeAreaView>
        )
    }
}

export default Mywallet