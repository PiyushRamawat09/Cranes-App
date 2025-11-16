import React, { Component } from 'react';
import { Text, BackHandler, SafeAreaView, StatusBar, Alert, View, StyleSheet, Keyboard, TouchableOpacity, Image, TextInput } from 'react-native'
import { config, msgProvider, localStorage, apifuntion, msgText, msgTitle, consolepro, Lang_chg, Font, Colors, mobileH, mobileW, localimag, firebaseprovider } from '../Provider/utilslib/Utils';
import Fontisto from 'react-native-vector-icons/Fontisto'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import LinearGradient from 'react-native-linear-gradient';
import firebase from '../ChatProvider/Config1';

import Firebase from 'firebase';

class Login extends Component {

    _didFocusSubscription;
    _willBlurSubscription;
    constructor(props) {

        super(props)

        this.state = {
            //predefined don't change
            securetext: true,
            remember_me: false,
            email: '',
            password: '',
            //your variable start here

            number: '',
            status: false,
            countryCode: "+964",

        }
        this._didFocusSubscription = props.navigation.addListener('focus', payload =>
            BackHandler.addEventListener('hardwareBackPress', this.handleBackPress)
        );
    }

    async componentDidMount() {
        // this.checkRememberMe();
        this._willBlurSubscription = this.props.navigation.addListener('blur', payload =>
            BackHandler.removeEventListener('hardwareBackPress', this.handleBackPress)
        );

        this.focusListener = this.props.navigation.addListener('focus', () => {
            global.FirebaseInboxJson = [];
            this.setUserProfile();
        });

        // langCode = await localStorage.getItemString('languageCode')

        this.GetLanguageCode();
        this.setUserProfile();

        consolepro.consolelog('languageCode.....', langCode)
    }
    //-------do not change ------------//

    setUserProfile = async () => {
        var mobile = await localStorage.getItemString('number');
        console.log('Number', mobile);
        if (mobile != null) {
            this.setState({
                number: mobile
            })
        }
        else {
            this.setState({
                number: ""
            })
        }

        consolepro.consolelog('mobile ...', this.state.number)
    }

    GetLanguageCode = async () => {

        var code = await localStorage.getItemString('languageCode')
        consolepro.consolelog('Code...', code)

        if (code != null) {
            global.langCode = code;
        }
        else {
            global.langCode = "en";
            localStorage.setItemString('languageCode', langCode)
        }

    }


    //    for backhandler
    handleBackPress = () => {
        Alert.alert(
            Lang_chg.go_back_txt[config.language],
            Lang_chg.do_you_want_exit_txt[config.language], [{
                text: Lang_chg.no_txt[config.language],
                onPress: () => consolepro.consolelog('Cancel Pressed'),
            }, {
                text: Lang_chg.yes_txt[config.language],
                onPress: () => BackHandler.exitApp()
            }], {
            cancelable: false
        }
        ); // works best when the goBack is async
        return true;
    };
    // for password hide show
    // eyepress = () => {

    //     if (this.state.securetext) {
    //         this.setState({ securetext: false })
    //     } else {
    //         this.setState({ securetext: true })
    //     }
    // }
    // for remember me 
    // remember_me = () => {

    //     if (this.state.remember_me) {
    //         this.setState({ remember_me: false })
    //     } else {
    //         this.setState({ remember_me: true })
    //     }
    // }
    //-------function for login start---
    loginBtn = () => {
        Keyboard.dismiss()
        if (config.app_status == 0) {
            //----for prototype----------//
            consolepro.consolelog('iam prototype')
            this.props.navigation.navigate('Home')
            return false
        } else {
            //----for dynamic----------//
            consolepro.consolelog('iam dynamic')
            let { number } = this.state;
            consolepro.consolelog({ number })

            // ====================Mobile=================================

            if (number.length <= 0) {
                msgProvider.toast(msgText.emptyMobile[config.language], 'center');
                return false;
            }

            if (number.length < 6) {
                msgProvider.toast(msgText.validMobile[config.language], 'center');
                return false;
            }

            var mobileReg = config.mobilevalidation;

            if (mobileReg.test(number) !== true) {
                msgProvider.toast(msgText.validMobile[config.language], 'center')
                return false;
            }

            // =========API Calling====================

            let url = config.baseURL + "login.php";
            var data = new FormData();

            data.append("mobile", number)
            data.append("login_type", config.login_type)
            data.append("device_type", config.device_type)
            data.append("player_id", player_id_me1)

            consolepro.consolelog('data', data)
            consolepro.consolelog('url', url)
            apifuntion.postApi(url, data).then((obj) => {
                consolepro.consolelog('user_arr', obj)

                if (obj.success == 'true') {
                    global.token_Key = obj.token

                    consolepro.consolelog("Token_Key.....", token_Key)

                    var user_arr = obj.user_details;
                    var user_id = user_arr.user_id
                    localStorage.setItemObject('user_arr', user_arr);
                    localStorage.setItemString('number', JSON.stringify(user_arr.mobile));

                    consolepro.consolelog("Number...", user_arr.mobile)
                    // firebaseprovider.firebaseUserCreate();
                    // firebaseprovider.getMyInboxAllData();
                    // firebaseprovider.getMyInboxAllDataBooking();
                    // var message = Lang_chg.chatFirstMessage[config.language];
                    // consolepro.consolelog('message', message)

                    // setTimeout(() => {

                    //     firebaseprovider.firebaseUserCreate();
                    //      firebaseprovider.getMyInboxAllDataBooking();

                    // }, 1500);

    
                    // setTimeout(() => {
                    //     this.sendmessagecallbtnAdminChat('text',message , 1,user_id);                  
                    // }, 3000);
    
                    //-------otp page redirection here....
                   
                    setTimeout(() => {
                        this.ChangeLanguageId(user_id);
                        this.props.navigation.navigate('OtpVerification');
                    }, 500)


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

    SetLanguage = (index) => {
        Lang_chg.language_set(index);
        config.language = index;

        if (index == 0) {
            langCode = 'en'
        }
        else {
            langCode = 'ar'
        }
        localStorage.setItemString('languageCode', langCode)
    }


    // ======Function for setting language ID========= //

    ChangeLanguageId = async (user_id) => {

        consolepro.consolelog("user Id...", user_id);

        let url = config.baseURL + "change_language.php";

        var data = new FormData();

        data.append("user_id", user_id)
        data.append("language_id", config.language)

        consolepro.consolelog('data', data)
        consolepro.consolelog('url', url)

        apifuntion.postApi(url, data, 1).then((obj) => {
            consolepro.consolelog('user_arr', obj)

            if (obj.success == 'true') {


            }
            else {
                if (obj.active_status == 0) {
                    config.checkUserDeactivate(this.props.navigation);
                    return false;
                }
                // setTimeout(() => {
                //     msgProvider.alert(msgTitle.information[config.language], obj.msg[config.language], false);
                //     return false;
                // }, 300);

            }
        }).catch((error) => {
            consolepro.consolelog("-------- error ------- " + error);

        });

    }



    //-------function for login end---


    render() {
        return (

            <SafeAreaView style={styles.container}>
                <StatusBar
                    hidden={false}
                    translucent={false}
                    barStyle="dark-content"
                    networkActivityIndicatorVisible={true}
                    backgroundColor={Colors.whiteColor}
                />

                <KeyboardAwareScrollView showsVerticalScrollIndicator={false}
                    showsHorizontalScrollIndicator={false} contentContainerStyle={{ width: mobileW, }} keyboardShouldPersistTaps='handled'>

                    <View style={{ alignSelf: 'center', width: mobileW * 91 / 100, flexDirection: 'row', justifyContent: 'space-between' }}>

                        <Image
                            source={localimag.splash}
                            style={{ width: mobileW * 25 / 100, height: mobileW * 25 / 100 }}>
                        </Image>

                        {/* =======English/Arabic=========== */}

                        <View
                            style={{ top: mobileH * 3.5 / 100, right: mobileW * 2 / 100, position: 'absolute', }}
                        >
                            <View style={{
                                // width: mobileW * 23 / 100,
                                width: mobileW * 27 / 100,
                                alignSelf: 'center',
                                // borderRadius: mobileW * 10 / 100,
                                borderRadius: this.state.status ? mobileW * 4 / 100 : mobileW * 10 / 100,
                                borderWidth: 1,
                                borderColor: Colors.pickup_text_color,
                                paddingVertical: mobileH * 0.8 / 100,
                                paddingHorizontal: mobileW * 1 / 100
                            }}>

                                <View style={{

                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flexDirection: 'row',

                                    // backgroundColor: 'red'
                                }}>
                                    <Image
                                        source={localimag.language2}
                                        style={{
                                            width: mobileW * 3.5 / 100,
                                            height: mobileW * 3.5 / 100,
                                            resizeMode: 'contain',
                                            marginRight: mobileW * 1 / 100
                                        }}>
                                    </Image>

                                    <TouchableOpacity activeOpacity={0.7} onPress={() => {

                                        this.setState({
                                            status: !this.state.status
                                        })
                                    }}>

                                        <Text style={{
                                            fontFamily: Font.FontMedium,
                                            fontSize: mobileW * 3.2 / 100, color: Colors.black_color, marginLeft: mobileW * 1 / 100
                                        }}>
                                            {langCode == 'en' ? Lang_chg.English[config.language] : Lang_chg.Arabic[config.language]}

                                        </Text>


                                    </TouchableOpacity>

                                    {
                                        this.state.status ? <TouchableOpacity activeOpacity={0.7} onPress={() => this.setState({
                                            status: !this.state.status
                                        })}>
                                            <Image
                                                source={localimag.upper_dropdown}
                                                style={{
                                                    width: mobileW * 3.2 / 100,
                                                    height: mobileW * 3.2 / 100,
                                                    marginLeft: mobileW * 2 / 100,
                                                    marginTop: mobileH * 0.1 / 100,

                                                }}>
                                            </Image>
                                        </TouchableOpacity> : <TouchableOpacity activeOpacity={0.7} onPress={() => this.setState({
                                            status: !this.state.status
                                        })}>
                                            <Image
                                                source={localimag.caret_down12}
                                                style={{
                                                    width: mobileW * 3.2 / 100,
                                                    height: mobileW * 3.2 / 100,
                                                    marginLeft: mobileW * 2 / 100,
                                                }}>
                                            </Image>
                                        </TouchableOpacity>
                                    }



                                </View>

                                {/* ======Arabic======== */}

                                {

                                    this.state.status ? <TouchableOpacity activeOpacity={0.7} onPress={() => langCode == 'en' ? this.SetLanguage(1) : this.SetLanguage(0)} style={{
                                        // alignItems: 'center',
                                        justifyContent: 'center',
                                        borderTopWidth: mobileW * 0.1 / 100,
                                        borderTopColor: Colors.black_color,
                                        width: mobileW * 12 / 100,
                                        alignSelf: 'center',
                                        marginTop: mobileH * 0.2 / 100,
                                        marginLeft: mobileW * 1.5 / 100
                                    }}>
                                        <Text style={{
                                            fontFamily: Font.FontMedium,
                                            fontSize: mobileW * 3.5 / 100, color: Colors.black_color,
                                        }}>
                                            {langCode == 'en' ? Lang_chg.Arabic[config.language] : Lang_chg.English[config.language]}
                                        </Text>
                                    </TouchableOpacity> : null
                                }

                            </View>

                        </View>


                    </View>
                    {/* --------Sign In----------- */}

                    <View style={styles.mainView}>
                        <Text style={{
                            color: Colors.black_color,
                            fontSize: mobileW * 6 / 100,
                            fontFamily: Font.FontSemiBold,
                            textAlign: config.language == 1 ? 'left' : 'left'

                        }}>{Lang_chg.SignIn_txt[config.language]}</Text>


                        <Text style={{
                            color: Colors.subHeading_color,
                            fontSize: mobileW * 4.5 / 100,
                            fontFamily: Font.FontMedium,
                            marginTop: mobileH * 0.5 / 100,
                            textAlign: config.language == 1 ? 'left' : 'left'

                        }}>{Lang_chg.Please_enter_you_number[config.language]}</Text>

                        {/*--------------- TextInput--------------  */}

                        <View style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            marginTop: mobileH * 4 / 100,
                        }}>

                            {/* -------Image View-------------- */}

                            <View style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                backgroundColor: Colors.textInput_backgroundColor,
                                width: mobileW * 20 / 100,
                                borderWidth: 1,
                                borderRadius: mobileW * 8 / 100,
                                borderColor: Colors.border_color,
                                height: mobileH * 5.5 / 100,
                                justifyContent: 'center'
                            }}>

                                <Image source={localimag.Flag_of_Iraq} style={{
                                    width: mobileW * 5.3 / 100,
                                    height: mobileW * 5.3 / 100,
                                    resizeMode: 'contain'
                                }}></Image>

                                <Text style={{
                                    color: Colors.black_color,
                                    fontFamily: Font.FontMedium,
                                    fontSize: mobileW * 3.5 / 100,
                                    marginLeft: mobileW * 1.5 / 100
                                }}>{this.state.countryCode}</Text>

                            </View>

                            {/* ---------TextInput View------------ */}

                            <View style={{
                                marginLeft: mobileW * 2 / 100,
                                width: mobileW * 65 / 100,
                                borderWidth: 1,
                                borderRadius: mobileW * 6 / 100,
                                borderColor: Colors.border_color,
                                height: mobileH * 5.5 / 100,
                                backgroundColor: Colors.textInput_backgroundColor

                            }}>
                                <TextInput
                                    placeholder={Lang_chg.enterPhoneNumber[config.language]}
                                    placeholderTextColor={Colors.placeholder_color}
                                    returnKeyLabel='done'
                                    returnKeyType='done'
                                    ref={(input) => { this.mobilefield = input; }}
                                    onSubmitEditing={() => { Keyboard.dismiss() }}
                                    onFocus={() => { this.setState({ errorno: 0, activeinput: 1 }) }}
                                    value={this.state.number}
                                    color={Colors.black_color}
                                    maxLength={16}
                                    style={
                                        {
                                            fontSize: mobileW * 3.5 / 100,
                                            fontFamily: Font.FontMedium,
                                            color: Colors.black_color,
                                            height: mobileH * 5.5 / 100,
                                            paddingLeft: mobileW * 4 / 100,
                                            textAlign: config.language == 1 ? 'right' : 'left',
                                            paddingHorizontal: mobileW * 3 / 100
                                        }
                                    }
                                    keyboardType={'number-pad'}
                                    onChangeText={(val) => this.setState({
                                        number: val
                                    })}
                                ></TextInput>
                            </View>


                        </View>


                        {/* -------- Button-------- */}

                        <TouchableOpacity
                            onPress={() => {

                                this.loginBtn()

                                // this.props.navigation.navigate('OtpVerification')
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
                                width: mobileW * 82 / 100,
                                alignSelf: 'center'

                            }}>
                                <Text style={{
                                    color: Colors.whiteColor,
                                    fontSize: mobileW * 4 / 100,
                                    fontFamily: Font.FontMedium
                                }}>{Lang_chg.continue_txt[config.language]}</Text>
                            </LinearGradient>
                        </TouchableOpacity>


                    </View>

                    {/*===========================Bottom Image=========================== */}

                    <View style={{ marginTop: mobileH * 1 / 100, }}>
                        <Image source={localimag.login_back}
                            style={{
                                width: mobileW * 93 / 100,
                                height: mobileH * 50 / 100,
                                resizeMode: 'contain'
                            }}
                        ></Image>
                    </View>

                </KeyboardAwareScrollView>

            </SafeAreaView >


        )
    }
} export default Login

const styles = StyleSheet.create({
    container:
    {
        flex: 1,
        // justifyContent: 'center',
        // alignItems: 'center',
        backgroundColor: Colors.whiteColor


    },

    mainView: {
        width: mobileW * 86 / 100,
        alignSelf: 'center',
        marginTop: mobileH * 3.5 / 100
    },

    inptTxt: {

    },
    bottomContainer: {
        alignSelf: 'center',
        width: mobileW * 87 / 100,
        alignItems: 'center',
        marginTop: mobileW * 5.5 / 100,
        flexDirection: 'row',
        justifyContent: 'space-between',

    },
    bottomLine: {
        height: mobileW * 0.1 / 100,
        width: mobileW * 39 / 100,
        backgroundColor: Colors.black_color
    },

    bottomTxt: {
        fontSize: 16,
        color: Colors.black_color,
        fontFamily: Font.FontMedium
    }

})

