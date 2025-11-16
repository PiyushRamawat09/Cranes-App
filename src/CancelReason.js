import React, { Component } from 'react';
import { Text, BackHandler, SafeAreaView, StatusBar, KeyboardAvoidingView, Alert, View, StyleSheet, Keyboard, Dimensions, ImageBackground, TouchableOpacity, Image, Modal, FlatList, ScrollView, RadioButton, Button, TextInput } from 'react-native'
import { config, msgProvider, localStorage, apifuntion, msgText, msgTitle, consolepro, Lang_chg, Font, Colors, mobileH, mobileW, localimag } from './Provider/utilslib/Utils';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import LinearGradient from 'react-native-linear-gradient';


export class CancelReason extends Component {
    constructor(props) {
        super(props)

        this.state = {
            message: '',
            user_id: '',
            bookingID : this.props.route.params.bookingID

        }
    }


    // =======Cancel Booking ============== //

    CancelBooking = async () => {
        Keyboard.dismiss()
        if (config.app_status == 0) {
            //----for prototype----------//
            consolepro.consolelog('iam prototype')
            this.props.navigation.navigate('BookingStatus')
            return false
        } else {
            //----for dynamic----------//
            consolepro.consolelog('iam dynamic')
            let { message } = this.state;
            consolepro.consolelog({ message })

            // ====================Message=================================

            if (message.trim().length <= 0) {
                msgProvider.toast(msgText.emptyContactMessage[config.language], 'center')
                return false
            }

            // =========API Calling====================

            let user_arr = await localStorage.getItemObject('user_arr');
            consolepro.consolelog("userDetails...", user_arr)

            let user_id = user_arr.user_id;
            consolepro.consolelog('user ID...', user_id)

            let url = config.baseURL + "booking_cancle.php";
            var data = new FormData();

            data.append('user_id', user_id)
            data.append('booking_id', this.state.bookingID)
            data.append('cancel_reason', message)
      
            consolepro.consolelog('data', data) 

            consolepro.consolelog('url', url)

            apifuntion.postApi(url, data).then((obj) => {
                consolepro.consolelog('user_arr', obj)

                if (obj.success == 'true') {

                    this.props.navigation.navigate('BookingStatus')

                    setTimeout(() => {
                        msgProvider.toast(msgText.bookingCancelledSuccessfully[config.language], 'center');
                        return false;
                    }, 300);

                }
                else {
                    if (obj.active_status == 0) {
                        config.checkUserDeactivate(this.props.navigation);
                        return false;
                    }
                    setTimeout(() => {
                        msgProvider.alert(msgTitle.information[config.language], obj.msg[config.language], false);
                        return false;
                    }, 300);

                }
            }).catch((error) => {
                consolepro.consolelog("-------- error ------- " + error);

            });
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
                    <View style={{ backgroundColor: Colors.header_color, height: mobileH * 8 / 100, flexDirection: 'row', alignItems: 'center', width: mobileW * 92 / 100, justifyContent: 'space-between' }}>
                        <TouchableOpacity
                            onPress={() => this.props.navigation.goBack()}
                            activeOpacity={0.7}
                            style={{ width: mobileW * 15 / 100 }}>
                            <Image resizeMode='contain' style={{ width: mobileW * 4.5 / 100, height: mobileW * 4.5 / 100, transform: [config.language == 1 ? { scaleX: -1, } : { scaleX: 1, },], }}
                                source={localimag.header_back}></Image>
                        </TouchableOpacity>
                        <View style={{ width: mobileW * 60 / 100, alignItems: 'center', alignSelf: 'center', }}>
                            <Text style={{ fontSize: mobileW * 5 / 100, fontFamily: Font.FontMedium, color: Colors.white_color, textAlign : config.language == 1 ? 'left' : 'left' }}>
                                {Lang_chg.reason_txt[config.language]}</Text></View>
                        <TouchableOpacity
                            style={{ width: mobileW * 15 / 100, alignItems: 'center', justifyContent: 'center', }} >
                        </TouchableOpacity>
                    </View>
                </View>

                {/* ========================header end =============== */}

                <KeyboardAwareScrollView showsVerticalScrollIndicator={false}
                    scrollEnabled={false}
                    showsHorizontalScrollIndicator={false} contentContainerStyle={{ width: mobileW, paddingBottom: mobileH * 5 / 100 }}
                    keyboardShouldPersistTaps='handled'>


                    <View style={{
                        width: mobileW * 90 / 100,
                        alignSelf: 'center',
                        marginTop: mobileH * 3 / 100
                    }}>
                        <Text style={{
                            color: Colors.pickup_text_color,
                            fontSize: mobileW * 3.8 / 100,
                            fontFamily: Font.FontSemiBold,
                            textAlign : config.language == 1 ? 'left' : 'left' 
                        }}>{Lang_chg.reasonForCancellationBookingtxt[config.language]}</Text>

                    </View>

                    {/* ===================for Reason ============= */}

                    <View style={{
                        width: mobileW * 90 / 100,
                        marginTop: mobileH * 2 / 100,
                        height: 155,
                        backgroundColor: Colors.placeholder_bg_color,
                        borderRadius: mobileW * 6 / 100,
                        alignItems: 'center',
                        alignSelf: 'center',
                        borderColor: Colors.please_color,
                        borderWidth: 0.5
                    }}>
                        <TextInput style={{
                            height: 135,
                            fontFamily: Font.FontMedium,
                            width: mobileW * 85 / 100,
                            fontSize: mobileW * 3.8 / 100,
                            backgroundColor: Colors.back_color,
                            color: Colors.black_color,
                            marginLeft: mobileW * 2 / 100,
                            textAlignVertical: 'top',
                            marginTop: mobileH * 1.5 / 100,
                            paddingTop: 0,
                            textAlign: config.textalign

                        }}
                            placeholderTextColor={Colors.please_color}
                            placeholder={Lang_chg.reason_txt[config.language]}
                            keyboardType='default'
                            returnKeyLabel='done'
                            returnKeyType='done'
                            ref={(input) => { this.mobilefield = input; }}
                            onSubmitEditing={() => { Keyboard.dismiss() }}
                            onFocus={() => { this.setState({ errorno: 0, activeinput: 1 }) }}
                            onChangeText={(txt) => { this.setState({ message: txt }) }}
                            value={this.state.message}
                            maxLength={250}
                            multiline={true}
                        />
                    </View>

                    <View style={{ alignItems: 'center', alignSelf: 'center' }} >

                        <TouchableOpacity
                            onPress={() => this.CancelBooking()}
                            activeOpacity={0.7}
                        >
                            <LinearGradient colors={['#4264AA', '#324B80']} style={{
                                borderWidth: 1,
                                borderRadius: mobileW * 20 / 100,
                                borderColor: Colors.whiteColor,
                                marginTop: mobileH * 3.8 / 100,
                                height: mobileH * 6.2 / 100,
                                alignItems: 'center',
                                justifyContent: 'center',

                                width: mobileW * 85 / 100,
                                alignSelf: 'center'

                            }}>
                                <Text style={{
                                    color: Colors.whiteColor,
                                    fontSize: mobileW * 4 / 100,
                                    fontFamily: Font.FontMedium
                                }}>{Lang_chg.submitTxt[config.language]}</Text>
                            </LinearGradient>
                        </TouchableOpacity>

                    </View>

                </KeyboardAwareScrollView>

            </SafeAreaView>
        )
    }
}

const styles = StyleSheet.create({
    container:
    {
        flex: 1,
        backgroundColor: Colors.whiteColor
    },
})

export default CancelReason