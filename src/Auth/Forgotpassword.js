import React, { Component } from 'react';
import { Text, BackHandler, SafeAreaView, StatusBar, KeyboardAvoidingView, Alert, View, StyleSheet, Keyboard, Dimensions, ImageBackground, TouchableOpacity, Image, Modal, FlatList, ScrollView, RadioButton, Button, TextInput, keyboardType } from 'react-native'
import { config, msgProvider, localStorage, apifuntion, msgText, msgTitle, consolepro, Lang_chg, Font, Colors, mobileH, mobileW, localimag, notification } from '../Provider/utilslib/Utils';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

class Forgotpassword extends Component {
    constructor(props) {
        super(props)
        this.state = {
            email: '',
            type: 1 ,//1=email,2=mobile
            mobileNumber : 0
        }
    }
    componentDidMount() {
        consolepro.consolelog('I am on forgot password page')
    }

    forgot_btn = () => {
        Keyboard.dismiss()
        if (config.app_status == 0) {
            this.props.navigation.navigate('ForgotOTPVerify', {
                forgot_type: this.state.type,
                email_mobile: 'jack@mailinator.com',
                user_id: 0,
                forgot_id: 0,
                otp: 4512,
                otp_auto_fill: true
            })

        } else {
            let { email, type } = this.state;

            if (type == 1) {
                //=======================================email============================
                if (email.length <= 0) {
                    msgProvider.toast(msgText.emptyEmail[config.language], 'center')
                    return false
                }
                var reg = config.emailvalidation;
                if (reg.test(email) !== true) {
                    msgProvider.toast(msgText.validEmail[config.language], 'center')
                    return false
                }
            } else {
                if (email.length <= 0) {
                    msgProvider.toast(msgText.emptyMobile[config.language], 'center')
                    return false
                }
                if (email.length < 7) {
                    msgProvider.toast(msgText.mobileMinLength[config.language], 'center')
                    return false
                }
                var mobilevalidation = config.mobilevalidation;
                if (mobilevalidation.test(email) !== true) {
                    msgProvider.toast(msgText.validMobile[config.language], 'center')
                    return false
                }
            }

            let url = config.baseURL + "forgot_password.php";
            var data = new FormData();
            data.append('email_mobile', email)
            data.append('forgot_type', type) //----1=email,2=mobile
            consolepro.consolelog('data', data)
            apifuntion.postApi(url, data).then((obj) => {
                consolepro.consolelog('res', obj)
                if (obj.success == 'true') {

                    var user_id = obj.user_id;
                    var forgot_id = obj.forgot_id;
                    var otp = obj.otp;

                    var otp_auto_fill = obj.otp_auto_fill;

                    if (otp_auto_fill == false) {
                        otp = ''
                    }

                    consolepro.consolelog({ user_id })
                    this.props.navigation.navigate('ForgotOTPVerify', {
                        forgot_type: type,
                        email_mobile: email,
                        user_id: user_id,
                        forgot_id: forgot_id,
                        otp: otp,
                        otp_auto_fill: otp_auto_fill
                    })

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
                    // backgroundColor={Colors.back_color}
                    translucent={false}
                    barStyle="light-content"
                    networkActivityIndicatorVisible={true}


                />
                <KeyboardAwareScrollView showsVerticalScrollIndicator={false}
                    showsHorizontalScrollIndicator={false} contentContainerStyle={{ width: mobileW, }} keyboardShouldPersistTaps='handled'>

                    {/* / forget password/ */}

                    <View style={{ flexDirection: 'row', alignSelf: 'flex-start', width: mobileW * 50 / 100, justifyContent: 'space-between' }}>
                        <TouchableOpacity
                            style={{ width: mobileW * 10 / 100, height: mobileW * 9 / 100, marginLeft: mobileW * 4.5 / 100, alignItems: 'center', justifyContent: 'center', borderRadius: mobileW * 4.5 / 100 }}
                            onPress={() => this.props.navigation.goBack()}
                        >
                            <View style={{ width: mobileW * 10 / 100 }}>
                                <Image resizeMode='contain' style={{ width: mobileW * 5 / 100, height: mobileW * 5 / 100, }}
                                    source={localimag.backArrowBlack}></Image>
                            </View>

                        </TouchableOpacity>

                        <Text style={{
                            fontSize: mobileW * 6 / 100,
                            color: Colors.black_color,
                            fontFamily: Font.FontBold
                        }}>{Lang_chg.forget_password[config.language]}</Text>

                    </View>

                    {/* divider */}

                    <View style={styles.LineContainer}>
                        <View style={styles.line}></View>
                    </View>

                    {/* Mobile Number */}

                    <View style={styles.InptContainer}>
                        <View style={{ width: mobileW * 90 / 100, }}>
                            <Text style={styles.txt}>{Lang_chg.mobile_no_txt[config.language]}</Text>
                            <View style={{ flexDirection: 'row', borderWidth: 1, borderColor: Colors.greyColor, borderRadius: mobileW * 2 / 100, }}>
                                <View style={{ justifyContent: 'center', width: mobileW * 9 / 100 }}>
                                    <Image source={localimag.call} style={{ width: mobileW * 5 / 100, height: mobileW * 5 / 100, alignSelf: 'center' }} />
                                </View>

                                <TextInput
                                maxLength={16}
                                    placeholder={Lang_chg.Number[config.language]}
                                    keyboardType='number-pad'
                                    style={styles.inptTxt}
                                    onChangeText={(val) => this.setState({
                                        mobileNumber: val
                                    })}
                                ></TextInput>
                            </View>
                        </View>
                    </View>

                    {/* Send Button */}

                    <TouchableOpacity

                        style={{
                            height: mobileW * 15 / 100,
                            width: mobileW * 90 / 100,
                            backgroundColor: Colors.OtpVerifyBtnColor,
                            alignSelf: 'center',
                            borderRadius: mobileW * 2 / 100,
                            alignItems: "center",
                            justifyContent: 'center',
                            marginTop: mobileW * 7 / 100
                        }}
                        activeOpacity={0.7}

                        onPress={() => this.props.navigation.navigate("CreatePassword")}

                    >
                        <View style={{ flexDirection: 'row', alignSelf: 'flex-end', width: mobileW * 50 / 100, justifyContent: 'space-between' }}>
                            <Text style={{
                                fontSize: mobileW * 5 / 100,
                                color: Colors.whiteColor,
                                fontFamily: Font.FontBold
                            }}>
                                {Lang_chg.Send_txt[config.language]}
                            </Text>


                                <Image source={localimag.rightArrow} style={{ height: mobileW * 6 / 100, height: mobileW * 6 / 100, resizeMode: 'contain' }} />
                    
                        </View>

                    </TouchableOpacity>
                </KeyboardAwareScrollView>

            </SafeAreaView>


        )
    }
} export default Forgotpassword

const styles = StyleSheet.create({
    container:
    {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.whiteColor


    },
    view1:
    {
        backgroundColor: Colors.back_color,
        height: mobileH * 8 / 100,

        flexDirection: 'row',
        width: mobileW * 88 / 100,
        alignSelf: 'center',
        alignItems: 'center',

    },

    InptContainer: {
        marginTop: mobileH * 2.5 / 100,
        width: mobileW * 90 / 100,
        alignSelf: 'center'
    },

    inptTxt: {
        width: mobileW * 80 / 100,
        paddingVertical: mobileH * 2 / 100,
        fontSize: 18,
        fontSize: mobileW * 4 / 100,
        height: mobileH * 8 / 100,
    },
    txt: {
        fontSize: mobileW * 5 / 100,
        color: Colors.black_color,
        fontFamily: Font.FontSemiBold,
        // fontWeight: '600',
        marginLeft: mobileW * 3 / 100,
        marginVertical: mobileH * 1 / 100
    },
    LineContainer: {
        width: mobileW,
        flexDirection: "row",
        justifyContent: 'center',
        alignSelf: 'center',
        paddingHorizontal: mobileW * 10 / 100
    },

    line: {
        marginTop: mobileH * 2 / 100,
        height: mobileW * 0.5 / 100,
        width: mobileW,
        backgroundColor: Colors.dividerColor
    },

})

