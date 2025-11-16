import React, { Component, useRef } from 'react'
import { View, Text, SafeAreaView, StatusBar, ImageBackground, Image, TouchableOpacity, TextInput, BackHandler, Alert, Keyboard } from 'react-native'
import OTPTextView from 'react-native-otp-textinput'
import { config, msgProvider, localStorage, apifuntion, msgText, msgTitle, consolepro, Lang_chg, Font, Colors, mobileH, mobileW, localimag, notification } from '../Provider/utilslib/Utils';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import CountDown from 'react-native-countdown-component';
import LinearGradient from 'react-native-linear-gradient';
export default class OtpVerification extends Component {
    constructor(props) {
        super(props)
        this.state = {
            otpText: '',
            otp: '',
            user_id: 0,
            showbtn: false,
            number: ''
        }
    }
    componentDidMount() {
        consolepro.consolelog('Iam otp page ')
        this.setUserProfile()
    }

    setUserProfile = async () => {
        var result = await localStorage.getItemObject('user_arr');
        console.log('result', result);
        if (result != null) {
            this.setState({
                number: result.mobile
            })
        }

        consolepro.consolelog('mobile ...', this.state.number)
    }


    //--------------------------resend funcation ---------------------
    Resendotpbtn = async () => {

        if (config.app_status == 0) {
            this.setState({ showbtn: false, })
            return false
        } else {
            Keyboard.dismiss()
            let user_arr = await localStorage.getItemObject('user_arr');
            consolepro.consolelog('result', user_arr);

            let url = config.baseURL + "resend_otp.php";
            var data = new FormData();
            data.append('user_id', user_arr.user_id)
            consolepro.consolelog('data', data)
            apifuntion.postApi(url, data, 0).then((obj) => {
                consolepro.consolelog('user_arr', obj)
                if (obj.success == 'true') {
                    let otp = (obj.otp).toString();
                    // var email_arr = obj.email_arr;
                    consolepro.consolelog('resend', obj);
                    this.setState({ showbtn: false, })
                }
                else {
                    msgProvider.alert(msgTitle.information[config.language], obj.msg[config.language], false);
                    return false;
                }
            }).catch((error) => {
                consolepro.consolelog("-------- error ------- " + error);

            });
        }
    }

    //-------------------otp verification funcation----------------------


    Otpveryfication = async () => {

        if (config.app_status == 0) {
            this.props.navigation.navigate('Home')
            return false
        } else {
            Keyboard.dismiss()
            let user_arr = await localStorage.getItemObject('user_arr');
            consolepro.consolelog('user_arr74', user_arr)
            //    return false
            var otp = this.state.otp;
            if (otp.length <= 0) {
                msgProvider.toast(msgText.emptyOtp[config.language], 'center')
                return false
            }
            if (otp.length < 4) {
                msgProvider.toast(msgText.otpMinLength[config.language], 'center')
                return false
            }
            let url = config.baseURL + "otp_verify.php";
            var data = new FormData();
            data.append('user_id', user_arr.user_id)
            data.append('otp', otp)
            data.append('user_type', 1)
            consolepro.consolelog('data', data)
            apifuntion.postApi(url, data, 0).then((obj) => {
                consolepro.consolelog('otp res', obj)
                if (obj.success == 'true') {
                    var user_arr = obj.user_details;
                    var profile_complete = user_arr.profile_complete
                    consolepro.consolelog("Complete Profile...", profile_complete)
                    localStorage.setItemObject('user_arr', user_arr);
                    if (profile_complete == 1) {
                        this.props.navigation.navigate('Home')
                    } else {
                        this.props.navigation.navigate('AddProfile')
                    }

                    setTimeout(() => {
                        msgProvider.toast(msgText.OtpSentSuccessful[config.language], 'center');
                        return false;
                    }, 300);

                    // msgProvider.toast(msgText.OtpSentSuccessful[config.language], 'center');
                    // let profile_complete = user_arr.profile_complete;
                    // var notification_arr = obj.notification_arr;
                }
                else {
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

            <SafeAreaView style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
                <StatusBar
                    hidden={false}
                    translucent={false}
                    barStyle="dark-content"
                    networkActivityIndicatorVisible={true}
                    backgroundColor={Colors.whiteColor} />


                {/* ==============================for header start=================== */}
                <View style={{
                    width: mobileW,
                    alignSelf: 'center',
                    height: mobileH * 7.5 / 100,

                    justifyContent: 'center'
                }}>

                    <TouchableOpacity
                        style={{
                            marginLeft: mobileW * 5 / 100,
                            width: mobileW * 30 / 100
                        }}
                        activeOpacity={0.7}
                        onPress={() => this.props.navigation.goBack()}
                    >
                        <Image source={localimag.backArrowBlack}
                            resizeMode='contain'
                            style={{
                                width: mobileW * 5.5 / 100,
                                height: mobileW * 5.5 / 100,
                                transform: [config.language == 1 ? { scaleX: -1, } : { scaleX: 1, },],
                            }}
                        />
                    </TouchableOpacity>


                </View>
                {/* ===================header end=========== */}
                {/* ........................Background...................... */}


                <KeyboardAwareScrollView
                    showsVerticalScrollIndicator={false}
                    showsHorizontalScrollIndicator={false} contentContainerStyle={{ width: mobileW, }} keyboardShouldPersistTaps='handled'>

                    <View style={{
                        width: mobileW * 86 / 100,
                        alignSelf: 'center',
                        marginTop: mobileH * 4 / 100
                    }}>
                        <Image source={localimag.Login_img} style={{
                            height: mobileW * 25 / 100,
                            width: mobileW * 25 / 100,

                            resizeMode: 'contain'
                        }} ></Image>

                    </View>


                    {/* .....................Text input............... */}

                    <View style={{ Width: mobileW * 90 / 100, marginTop: mobileH * 7.5 / 100, marginLeft: mobileW * 7 / 100 }}>
                        <Text style={{ fontSize: mobileW * 5.8 / 100, color: Colors.black_color, fontFamily: Font.FontSemiBold, textAlign: config.language == 1 ? 'left' : 'left' }}>{Lang_chg.Otp_verfication_txt[config.language]}</Text>
                        <Text style={{ fontSize: mobileW * 4 / 100, color: Colors.subHeading_color, fontFamily: Font.FontRegular, marginTop: mobileW * 4 / 100, textAlign: config.language == 1 ? 'left' : 'left' }}>{Lang_chg.weAreSendingAnOtp_txt[config.language]}</Text>
                        <View style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            marginTop: mobileH * 0.5 / 100
                        }}>
                            <Text style={{ fontSize: mobileW * 4.5 / 100, color: Colors.subHeading_color, fontFamily: Font.FontRegular, }}>{"+964 " + this.state.number}</Text>
                            <TouchableOpacity activeOpacity={0.7} onPress={() => this.props.navigation.goBack()}>
                                <Text style={{ fontSize: mobileW * 4.5 / 100, color: Colors.edit_color, fontFamily: Font.FontRegular, marginLeft: mobileW * 2 / 100, textDecorationLine: 'underline', textAlign: config.textalign }}>{Lang_chg.edit_txt[config.language]}</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <OTPTextView
                        handleTextChange={(text) => {
                            this.setState({ otp: text }),
                                console.log(text)
                        }}
                        containerStyle={{
                            marginTop: mobileW * 10 / 100,
                            width: mobileW * 88 / 100,
                            alignSelf: 'center',


                        }}
                        textInputStyle={{
                            borderRadius: mobileW * 1 / 100,
                            borderLeftWidth: mobileW * 0.1 / 100,
                            borderRightWidth: mobileW * 0.1 / 100,
                            borderBottomWidth: mobileW * 0.1 / 100,
                            borderTopWidth: mobileW * 0.1 / 100,
                            width: mobileW * 17 / 100,
                            color: Colors.black_color,
                            alignSelf: 'center',
                            height: mobileH * 8 / 100,
                            backgroundColor: Colors.Otp_backgroundColor

                        }}
                        inputCount={4}
                        inputCellLength={1}
                        tintColor={Colors.otp_border_color}
                        offTintColor={Colors.otp_border_color}
                    />
                    {/* ..............Verify button............. */}

                    <TouchableOpacity
                        onPress={() => {

                            this.Otpveryfication();

                            // this.props.navigation.navigate('AddProfile')

                        }}
                        activeOpacity={0.7}
                    >
                        <LinearGradient colors={['#4264AA', '#324B80']} style={{
                            borderWidth: 1,
                            borderRadius: mobileW * 20 / 100,
                            borderColor: Colors.whiteColor,
                            marginTop: mobileH * 3.5 / 100,
                            height: mobileH * 6.2 / 100,
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: Colors.btn_background,
                            width: mobileW * 80 / 100,
                            alignSelf: 'center'

                        }}>
                            <Text style={{
                                color: Colors.whiteColor,
                                fontSize: mobileW * 4 / 100,
                                fontFamily: Font.FontMedium
                            }}>{Lang_chg.verify_txt[config.language]}</Text>
                        </LinearGradient>
                    </TouchableOpacity>

                    {
                        this.state.showbtn == false ? (global.langCode == 'en' ? <CountDown
                            until={59.5 * 2}
                            size={mobileW * 3.3 / 100}
                            onFinish={() => { this.setState({ showbtn: true }) }}
                            digitStyle={{ backgroundColor: Colors.whiteColor }}
                            digitTxtStyle={{ color: Colors.redColor }}
                            timeLabelStyle={{ color: Colors.time_lable_color, fontSize: 1, }}
                            timeToShow={['M', 'S']}
                            timeLabels={{ m: '', s: '' }}
                            showSeparator={true}
                            separatorStyle={{ color: Colors.redColor }}
                            style={{
                                paddingTop: 5.5,
                                paddingBottom: 5.5
                            }}
                        />
                         :

                            <View style={{ flexDirection: 'row', alignItems: 'center' ,justifyContent :'center' }}>
                                <CountDown
                                    until={59.5 * 2}
                                    size={mobileW * 3.3 / 100}
                                    onFinish={() => { this.setState({ showbtn: true }) }}
                                    digitStyle={{ backgroundColor: Colors.whiteColor }}
                                    digitTxtStyle={{ color: Colors.redColor }}
                                    timeLabelStyle={{ color: Colors.time_lable_color, fontSize: 1, }}
                                    timeToShow={['S']}
                                    timeLabels={{ s: '' }}
                                    showSeparator={true}
                                    separatorStyle={{ color: Colors.redColor }}
                                    style={{
                                        paddingTop: 5.5,
                                        paddingBottom: 5.5
                                    }}
                                />
                                <Text
                                    style={{ color: Colors.redColor }}
                                >
                                   {":"}

                                </Text>

                                <CountDown
                                    until={59.5 * 2}
                                    size={mobileW * 3.3 / 100}
                                    onFinish={() => { this.setState({ showbtn: true }) }}
                                    digitStyle={{ backgroundColor: Colors.whiteColor }}
                                    digitTxtStyle={{ color: Colors.redColor }}
                                    timeLabelStyle={{ color: Colors.time_lable_color, fontSize: 1, }}
                                    timeToShow={['M']}
                                    timeLabels={{ m: '' }}
                                    showSeparator={true}
                                    separatorStyle={{ color: Colors.redColor }}
                                    style={{
                                        paddingTop: 5.5,
                                        paddingBottom: 5.5
                                    }}
                                />
                            </View>
                        ) : <TouchableOpacity
                            onPress={() => this.Resendotpbtn()}
                            activeOpacity={0.7}
                            style={{ alignItems: 'center', marginTop: mobileW * 5 / 100 }}
                        >
                            <View >
                                <Text style={{ color: Colors.resend_Color, fontSize: mobileW * 4.5 / 100, fontFamily: Font.FontSemiBold, alignItems: 'center' }}>{Lang_chg.resend_txt[config.language]}</Text>
                            </View>
                        </TouchableOpacity>
                    }


                </KeyboardAwareScrollView>
            </SafeAreaView>
        )
    }
}
