import React, { Component } from 'react';
import { Text, BackHandler, SafeAreaView, StatusBar, KeyboardAvoidingView, Alert, View, StyleSheet, Keyboard, Dimensions, ImageBackground, TouchableOpacity, Image, Modal, FlatList, ScrollView, RadioButton, Button, TextInput } from 'react-native'
import { config, msgProvider, localStorage, apifuntion, msgText, msgTitle, consolepro, Lang_chg, Font, Colors, mobileH, mobileW, localimag } from '../Provider/utilslib/Utils';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import LinearGradient from 'react-native-linear-gradient';

class Report extends Component {
    constructor(props) {
        super(props)
        this.state = {
            message: '',
            user_id: "",
            other_user_id: this.props.route.params.other_user_id,
            booking_id: this.props.route.params.booking_id,
            report_type : this.props.route.params.report_type
        }
    }
    componentDidMount() {
        consolepro.consolelog('I am in chat report page...', this.state.other_user_id)
    }

    //-----------------------------function for submit report-------------

    submit_btn = async () => {

        let user_arr = await localStorage.getItemObject('user_arr');
        consolepro.consolelog("userDetails...", user_arr)

        let user_id = user_arr.user_id;
        let { other_user_id, message, booking_id } = this.state;

        consolepro.consolelog('user ID...', user_id)
        consolepro.consolelog('other user ID...', other_user_id)
        consolepro.consolelog('Booking ID...', booking_id)

        //-----------------------message--------------
        if (message.trim().length <= 0) {
            msgProvider.toast(msgText.emptyReportMessage[config.language], 'center')
            return false
        }
         //-----------------------message--------------
        //  if (message.trim().length <= 2) {
        //     msgProvider.toast(msgText.minimumReportMessage[config.language], 'center')
        //     return false
        // }
         
        
        //-------------------api calling--------------

        let url = config.baseURL + "add_report.php?user_id=" + user_id;
        var data = new FormData();

        data.append('user_id', user_id)
        data.append('other_user_id', other_user_id)
        data.append('booking_id', booking_id)
        data.append('reason', message)
        data.append('report_type', this.state.report_type)

        consolepro.consolelog('data', data)
        apifuntion.postApi(url, data,0).then((obj) => {
            consolepro.consolelog('res_arr', obj)
            if (obj.success == 'true') {
                setTimeout(() => {
                    msgProvider.toast(obj.msg[config.language], 'center');
                }, 300);
                this.props.navigation.goBack()
            }
            else {
                if (obj.active_status == 0) {
                    config.checkUserDeactivate(this.props.navigation);
                    return false;
                }
                msgProvider.alert(msgTitle.information[config.language], obj.msg[config.language], false);
                return false;
            }
        }).catch((error) => {
            consolepro.consolelog("-------- error ------- " + error);

        });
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
                <View style={{ width: mobileW, backgroundColor: Colors.header_color, alignItems: 'center' }}>
                    <View style={{ backgroundColor: Colors.header_color, height: mobileH * 8 / 100, flexDirection:'row', alignItems: 'center', width: mobileW * 92 / 100, justifyContent: 'space-between' }}>
                        <TouchableOpacity
                            style={{ width: mobileW * 9 / 100, height: mobileW * 9 / 100, alignItems: 'center', justifyContent: 'center', borderRadius: mobileW * 4.5 / 100 }}
                            onPress={() => this.props.navigation.goBack()}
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
                        <View style={{ alignItems: 'center', alignSelf: 'center', }}><Text style={{ fontSize: mobileW * 5 / 100, fontFamily: Font.FontRegular, color: Colors.white_color }}>{Lang_chg.report_txt[config.language]}</Text></View>
                        <TouchableOpacity
                            style={{ width: mobileW * 9 / 100, height: mobileW * 9 / 100, marginLeft: mobileW * 3.5 / 100, alignItems: 'center', justifyContent: 'center', borderRadius: mobileW * 4.5 / 100 }}
                        >
                        </TouchableOpacity>
                    </View>
                </View>
                <KeyboardAwareScrollView showsVerticalScrollIndicator={false}
                    showsHorizontalScrollIndicator={false} contentContainerStyle={{ width: mobileW, alignItems: 'center' }} keyboardShouldPersistTaps='handled'>
  
                    {/* ===================for Reason ============= */}

                    <View style={{
                        width: mobileW * 90 / 100,
                        marginTop: mobileH * 4/ 100,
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
                            maxLength={250}
                            value={this.state.message}
                            multiline={true}
                        />
                    </View>

                    <View style={{ alignItems: 'center', alignSelf: 'center' }} >

                        <TouchableOpacity
                            onPress={() => this.submit_btn()}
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
} export default Report

const styles = StyleSheet.create({
    container:
    {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.whiteColor


    },
})

