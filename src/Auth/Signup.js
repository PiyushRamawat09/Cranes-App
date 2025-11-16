import React, { Component } from 'react';
import { Text, BackHandler, SafeAreaView, StatusBar, KeyboardAvoidingView, Alert, View, StyleSheet, Keyboard, Dimensions, ImageBackground, TouchableOpacity, Image, Modal, FlatList, ScrollView, RadioButton, Button, TextInput, ActivityIndicator, } from 'react-native'
import { config, msgProvider, localStorage, apifuntion, msgText, msgTitle, consolepro, Lang_chg, Font, Colors, mobileH, mobileW, localimag, notification } from '../Provider/utilslib/Utils';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import CountDown from 'react-native-countdown-component';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons'
import { colors } from 'react-native-elements';
import { fonts } from 'react-native-elements/dist/config';


class Signup extends Component {

    constructor(props) {

        super(props)

        this.state = {
            firstName: "",
            lastName: "",
            mobileNumber: 0,
            email: '',
            password: "",
            confirmPassword: "",
            visible: true,
            confirmVisivble: true,
            show: false,
            tab: 0,
            mobile: '',
            btn: true,
            email: '',
            password: '',
            securetext1: true,
            securetext2: true,
            password: '',
            confirmpassword: '',
            firstname: '',
            lastname: '',
            remember_me: false,
            user_id: '',
            otp: '',
            showbtn: false,
            fullname: '',
            country_code: '91',
            country_code_modal: false,
            country_code_arr: [{
                code: '1',
                status: false,
                flag: localimag.canada,
                name: 'Canada'
            },
            {
                code: '91',
                status: true,
                flag: localimag.india,
                name: 'India'
            },
            ],
            social_data: 'NA',
            password_hide: false,
            email_edit: true,
            fullname_edit: true,
            otp_loader: false,

        }

    }
    // componentDidMount() {
    //     const { navigation } = this.props;
    //     this.focusListener = navigation.addListener('focus', () => {
    //         this.setProfileData();
    //     });
    //     this.setState({ social_data: 'NA' })
    //     this.setProfileData();
    // }
    // //---------set profile while social login---------//
    // setProfileData = async () => {
    //     let result = await localStorage.getItemObject('socialdata');
    //     // alert(JSON.stringify(result))
    //     consolepro.consolelog({ result })
    //     if (result != null) {
    //         let email = result.social_email;
    //         let fullname = result.social_name;
    //         if (email != null) {
    //             this.setState({ email: email, email_edit: false, social_data: result, password_hide: true })
    //         }
    //         if (fullname != null) {
    //             this.setState({ fullname: fullname, fullname_edit: false, social_data: result, password_hide: true })
    //         }
    //     }
    // }

    // //---------for password-------------
    // eyepress1 = () => {

    //     if (this.state.securetext1) {
    //         this.setState({ securetext1: false })
    //     } else {
    //         this.setState({ securetext1: true })
    //     }
    // }

    // //-----------------for confirm password-----------------
    // eyepress2 = () => {

    //     if (this.state.securetext2) {
    //         this.setState({ securetext2: false })
    //     } else {
    //         this.setState({ securetext2: true })
    //     }
    // }

    // //-------------for accept terms and conditions---------------
    // remember_me = () => {

    //     if (this.state.remember_me) {
    //         this.setState({ remember_me: false })
    //     } else {
    //         this.setState({ remember_me: true })
    //     }
    // }


    // //------------------signup function--------------
    // signup_btn = () => {
    //     Keyboard.dismiss();
    //     let { fullname, email, mobile, password, confirmpassword, remember_me, address, pincode, country_code } = this.state;
    //     consolepro.consolelog({ fullname, email, mobile, password, confirmpassword, remember_me, address, pincode, country_code })
    //     //  alert(fullname+email+mobile+password+confirmpassword)
    //     //------------------fullname===================
    //     if (fullname.length <= 0) {
    //         msgProvider.toast(msgText.emptyName[config.language], 'center')
    //         return false
    //     }
    //     if (fullname.length <= 2) {
    //         msgProvider.toast(msgText.nameMinLength[config.language], 'center')
    //         return false
    //     }
    //     //======================================mobile============================
    //     if (mobile.length <= 0) {
    //         msgProvider.toast(msgText.emptyMobile[config.language], 'center')
    //         return false
    //     }
    //     if (mobile.length < 7) {
    //         msgProvider.toast(msgText.mobileMinLength[config.language], 'center')
    //         return false
    //     }
    //     var mobilevalidation = config.mobilevalidation;
    //     if (mobilevalidation.test(mobile) !== true) {
    //         msgProvider.toast(msgText.validMobile[config.language], 'center')
    //         return false
    //     }
    //     //=======================================email============================
    //     if (email.length <= 0) {
    //         msgProvider.toast(msgText.emptyEmail[config.language], 'center')
    //         return false
    //     }
    //     var emailvalidation = config.emailvalidation;
    //     if (emailvalidation.test(email) !== true) {
    //         msgProvider.toast(msgText.validEmail[config.language], 'center')
    //         return false
    //     }


    //     //==================================password===================
    //     if (password.length <= 0) {
    //         msgProvider.toast(msgText.emptyPassword[config.language], 'center')
    //         return false
    //     }
    //     if (password.length <= 5) {
    //         msgProvider.toast(msgText.passwordMinLength[config.language], 'center')
    //         return false
    //     }
    //     if (password.length > 15) {
    //         msgProvider.toast(msgText.passwordMaxLength[config.language], 'center')
    //         return false
    //     }
    //     var pattern = config.passwordvalidation;
    //     if (pattern.test(password) !== true) {
    //         msgProvider.toast(msgText.validPassword[config.language], 'center')
    //         return false
    //     }

    //     //==================================confirmpassword===================
    //     if (confirmpassword.length <= 0) {
    //         msgProvider.toast(msgText.emptyConfirmPassword[config.language], 'center')
    //         return false
    //     }
    //     if (confirmpassword.length <= 5) {
    //         msgProvider.toast(msgText.confirmPasswordMinLength[config.language], 'center')
    //         return false
    //     }
    //     if (confirmpassword !== password) {
    //         msgProvider.toast(msgText.passwordNotMatch[config.language], 'center')
    //         return false
    //     }
    //     if (remember_me == false) {
    //         msgProvider.toast(msgText.acceptTerms[config.language], 'center')
    //         return false
    //     }
    //     let url = config.baseURL + "signup.php";
    //     var data = new FormData();
    //     data.append('name', fullname)
    //     data.append('email', email)
    //     data.append('mobile', mobile)
    //     data.append('password', password)
    //     data.append("login_type", config.login_type)
    //     data.append("device_type", config.device_type)
    //     data.append("player_id", player_id_me1)

    //     consolepro.consolelog('data', data)
    //     consolepro.consolelog('url', url)
    //    // return false
    //     apifuntion.postApi(url, data).then((obj) => {
    //         consolepro.consolelog('user_arr', obj)
    //         if (obj.success == 'true') {
    //             var user_arr = obj.user_details;
    //             var user_id = user_arr.user_id;
    //             var email_arr = obj.email_arr;
    //             var otp = user_arr.otp;
    //             var otp_verify = user_arr.otp_verify;

    //             localStorage.setItemString('user_id', JSON.stringify(user_id));
    //             localStorage.setItemObject('user_arr', user_arr);
    //             localStorage.setItemString('password', this.state.password);
    //             localStorage.setItemString('email', this.state.email);
    //             //-------otp page redirection here....
    //            this.props.navigation.navigate('OtpVerification');


    //         }
    //         else {
    //             setTimeout(() => {
    //                 msgProvider.alert(msgTitle.information[config.language], obj.msg[config.language], false);
    //                 return false;
    //             }, 300);

    //         }
    //     }).catch((error) => {
    //         consolepro.consolelog("-------- error ------- " + error);

    //     });
    // }

    //----------function for social login ----------------//

    // _btnSocialDataSubmit = () => {
    //     consolepro.consolelog('I am in social login')
    //     Keyboard.dismiss()
    //     return false
    //     let { fullname, email, mobile, password, confirmpassword, remember_me, address, pincode, country_code } = this.state;
    //     consolepro.consolelog({ fullname, email, mobile, password, confirmpassword, remember_me, address, pincode, country_code })
    //     //  alert(fullname+email+mobile+password+confirmpassword)
    //     //======================================mobile============================
    //     if (mobile.length <= 0) {
    //         msgProvider.toast(msgText.emptyMobile[config.language], 'center')
    //         return false
    //     }
    //     if (mobile.length < 9) {
    //         msgProvider.toast(msgText.mobileMinLength[config.language], 'center')
    //         return false
    //     }
    //     if (mobile.length >10) {
    //         msgProvider.toast(msgText.mobileMaxLength[config.language], 'center')
    //         return false
    //     }
    //     var mobilevalidation = config.mobilevalidation;
    //     if (mobilevalidation.test(mobile) !== true) {
    //         msgProvider.toast(msgText.validMobile[config.language], 'center')
    //         return false
    //     }


    //     //------------------address===================
    //     if (address.length <= 0) {
    //         msgProvider.toast(msgText.emptyAddress[config.language], 'center')
    //         return false
    //     }
    //     if (address.length <= 2) {
    //         msgProvider.toast(msgText.addressMinLength[config.language], 'center')
    //         return false
    //     }
    // if (address.length > 500) {
    //     msgProvider.toast(msgText.addressMaxLength[config.language], 'center')
    //     return false
    // }
    // var addressvalidation = config.addressvalidation;
    // if (addressvalidation.test(address) !== true) {
    //     msgProvider.toast(msgText.validAddress[config.language], 'center')
    //     return false
    // }


    //------------------pincode===================
    //     if (pincode.trim().length <= 0) {
    //         msgProvider.toast(msgText.emptyPincode[config.language], 'center')
    //         return false
    //     }

    //     if (pincode.trim().length >6) {
    //         msgProvider.toast(msgText.pincodeMaxLength[config.language], 'center')
    //         return false
    //     }
    //     var mobilevalidation = config.mobilevalidation;
    //     if (mobilevalidation.test(pincode) !== true) {
    //         msgProvider.toast(msgText.validPincode[config.language], 'center')
    //         return false
    //     }

    //     if (remember_me == false) {
    //         msgProvider.toast(msgText.acceptTerms[config.language], 'center')
    //         return false
    //     }



    //     let url = config.baseURL + "signup.php";
    //     var data = new FormData();
    //     data.append('name', fullname)
    //     data.append('email', email)
    //     data.append('mobile', mobile)
    //     data.append('address', address.trim())
    //     data.append('pincode', pincode)
    //     data.append('phone_code', country_code)
    //     data.append("login_type", this.state.social_data.logintype)
    //     data.append("social_id", this.state.social_data.social_id)
    //     data.append("device_type", config.device_type)
    //     data.append("player_id", player_id_me1)

    //     consolepro.consolelog('data', data)
    //     apifuntion.postApi(url, data).then((obj) => {
    //         consolepro.consolelog('user_arr', obj)
    //         // alert(JSON.stringify(obj))
    //         if (obj.success == 'true') {
    //             var user_arr = obj.user_details;
    //             var user_id = user_arr.user_id;
    //             var notification_arr = obj.notification_arr;
    //             consolepro.consolelog({ notification_arr })
    //             consolepro.consolelog({ notification_arr })
    //             if (notification_arr != "NA") {
    //                 consolepro.consolelog({ notification_arr })
    //                 notification.notification_arr(notification_arr);
    //             }


    //             localStorage.setItemString('user_id', JSON.stringify(user_id));
    //             localStorage.setItemObject('user_arr', user_arr);
    //             localStorage.setItemString('email', this.state.email);
    //             localStorage.removeItem('socialdata')
    //             this.props.navigation.navigate('Home');

    //         }
    //         else {
    //             msgProvider.alert(msgTitle.information[config.language], obj.msg[config.language], false);
    //             return false;
    //         }
    //     }).catch((error) => {
    //         consolepro.consolelog("-------- error ------- " + error);

    //     });

    // }


    // //---------------------SetCountryCode function -------------
    // SetCountryCode = (item, index) => {
    //     consolepro.consolelog({ item, index })
    //     let data = this.state.country_code_arr;
    //     let len = this.state.country_code_arr.length;
    //     for (let i = 0; i < len; i++) {
    //         data[i].status = false;
    //     }

    //     data[index].status = !data[index].status;
    //     this.setState({
    //         country_code: data[index].code,
    //         country_code_modal: false,
    //         country_code_arr: data,
    //     })
    // }

    //----------------SetCountryCode funtion end------------//

    render() {


        return (

            <View style={styles.container}>
                <SafeAreaView style={{ flex: 1 }}>

                    <StatusBar barStyle={'dark-content'}
                        hidden={false}
                        backgroundColor={Colors.whiteColor}
                        networkActivityIndicatorVisible={true} />



                    <View style={styles.imgContainer}>
                        <Image source={localimag.img_logo} style={styles.img} />
                    </View>


                    <View style={styles.TxtContainer}>
                        <TouchableOpacity activeOpacity={0.7} onPress={() => this.setState({
                            tab: 0
                        })}>
                            <Text style={[styles.txt, { fontFamily: Font.FontRegular }]}>{Lang_chg.customer[config.language]}</Text>


                        </TouchableOpacity>

                        <TouchableOpacity activeOpacity={0.7} onPress={() => this.setState({
                            tab: 1
                        })}>
                            <Text style={[styles.txt, { fontFamily: Font.FontRegular }]}>{Lang_chg.service_provider[config.language]}</Text>
                        </TouchableOpacity>

                    </View>

                    {this.state.tab === 0 ? <View style={styles.Line}>
                        <View style={styles.lineLeft}></View>
                        <View style={styles.lineRight}></View>
                    </View> : <View style={styles.Line}>
                        <View style={styles.lineRight}></View>
                        <View style={styles.lineLeft}></View>
                    </View>}

                    <KeyboardAwareScrollView>

                        <View style={styles.InptContainer}>

                            {/* First Name view */}

                            <View style={{ width: mobileW * 90 / 100, }}>

                                <Text style={styles.txt}>{Lang_chg.first_name[config.language]}</Text>

                                <View style={{ flexDirection: 'row', borderWidth: 1, borderColor: Colors.greyColor, borderRadius: mobileW * 2 / 100, }}>
                                    <View style={{ justifyContent: 'center', width: mobileW * 9 / 100 }}>
                                        <Image source={localimag.user3}
                                            style={{ width: mobileW * 5 / 100, height: mobileW * 5 / 100, alignSelf: 'center' }}
                                        />
                                    </View>
                                    <TextInput
                                        returnKeyLabel='done'
                                        returnKeyType='done'
                                        ref={(input) => { this.mobilefield = input; }}
                                        onSubmitEditing={() => { Keyboard.dismiss() }}
                                        onFocus={() => { this.setState({ errorno: 0, activeinput: 1 }) }}
                                        value={this.state.firstName}
                                        color={Colors.black_color}
                                        maxLength={16}
                                        placeholder={Lang_chg.firstName[config.language]}
                                        style={styles.inptTxt}
                                        // placeholderTextColor="#d4d0d6"
                                        keyboardType={'default'}
                                        onChangeText={(val) => this.setState({
                                            firstName: val
                                        })}
                                    ></TextInput>
                                </View>

                            </View>

                            {/* Last Name view */}

                            <View style={{ width: mobileW * 90 / 100, }}>
                                <Text style={styles.txt}>{Lang_chg.last_name[config.language]}</Text>
                                <View style={{ flexDirection: 'row', borderWidth: 1, borderColor: Colors.greyColor, borderRadius: mobileW * 2 / 100, }}>
                                    <View style={{ justifyContent: 'center', width: mobileW * 9 / 100 }}>
                                        <Image source={localimag.user3} style={{ width: mobileW * 5 / 100, height: mobileW * 5 / 100, alignSelf: 'center' }} />
                                    </View>

                                    <TextInput
                                        returnKeyLabel='done'
                                        returnKeyType='done'
                                        ref={(input) => { this.mobilefield = input; }}
                                        onSubmitEditing={() => { Keyboard.dismiss() }}
                                        onFocus={() => { this.setState({ errorno: 0, activeinput: 1 }) }}
                                        value={this.state.lastName}
                                        color={Colors.black_color}
                                        maxLength={16}
                                        placeholder={Lang_chg.lastName[config.language]}
                                        keyboardType='default'
                                        style={styles.inptTxt}
                                        onChangeText={(val) => this.setState({
                                            lastName: val
                                        })}
                                    ></TextInput>
                                </View>
                            </View>

                            {/* Phone Number View */}

                            <View style={{ width: mobileW * 90 / 100, }}>
                                <Text style={styles.txt}>{Lang_chg.phone_no_txt[config.language]}</Text>
                                <View style={{ flexDirection: 'row', borderWidth: 1, borderColor: Colors.greyColor, borderRadius: mobileW * 2 / 100, }}>
                                    <View style={{ justifyContent: 'center', width: mobileW * 9 / 100 }}>
                                        <Image source={localimag.call} style={{ width: mobileW * 5 / 100, height: mobileW * 5 / 100, alignSelf: 'center' }} />
                                    </View>

                                    <TextInput
                                        returnKeyLabel='done'
                                        returnKeyType='done'
                                        ref={(input) => { this.mobilefield = input; }}
                                        onSubmitEditing={() => { Keyboard.dismiss() }}
                                        onFocus={() => { this.setState({ errorno: 0, activeinput: 1 }) }}
                                        value={this.state.mobileNumber}
                                        color={Colors.black_color}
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

                            {/* Email View */}

                            <View style={{ width: mobileW * 90 / 100, }}>

                                <Text style={styles.txt}>{Lang_chg.email_txt[config.language]}</Text>

                                <View style={{ flexDirection: 'row', borderWidth: 1, borderColor: Colors.greyColor, borderRadius: mobileW * 2 / 100, }}>
                                    <View style={{ justifyContent: 'center', width: mobileW * 9 / 100 }}>
                                        <Image source={localimag.email} style={{ width: mobileW * 5 / 100, height: mobileW * 5 / 100, alignSelf: 'center' }} />
                                    </View>
                                    <TextInput
                                        returnKeyLabel='done'
                                        returnKeyType='done'
                                        ref={(input) => { this.mobilefield = input; }}
                                        onSubmitEditing={() => { Keyboard.dismiss() }}
                                        onFocus={() => { this.setState({ errorno: 0, activeinput: 1 }) }}
                                        value={this.state.email}
                                        color={Colors.black_color}
                                        maxLength={16}
                                        placeholder={Lang_chg.email[config.language]}
                                        keyboardType='email-address'
                                        style={styles.inptTxt}
                                        onChangeText={(val) => this.setState({
                                            email: val
                                        })}
                                    ></TextInput>
                                </View>
                            </View>

                            {/* Paswword  View*/}

                            <View style={{ width: mobileW * 90 / 100, }}>

                                <Text style={styles.txt}>
                                    {Lang_chg.enter_password[config.language]}</Text>

                                <View style={{ flexDirection: 'row', borderWidth: 1, borderColor: Colors.greyColor, borderRadius: mobileW * 2 / 100, }}>

                                    <View style={{ justifyContent: 'center', width: mobileW * 9 / 100 }}>
                                        <Image
                                            resizeMode='contain'
                                            source={localimag.pass_icon} style={{ height: mobileW * 5 / 100, width: mobileW * 8 / 100, justifyContent: 'center' }} />
                                    </View>
                                    <TextInput
                                        returnKeyLabel='done'
                                        returnKeyType='done'
                                        ref={(input) => { this.mobilefield = input; }}
                                        onSubmitEditing={() => { Keyboard.dismiss() }}
                                        onFocus={() => { this.setState({ errorno: 0, activeinput: 1 }) }}
                                        value={this.state.password}
                                        color={Colors.black_color}
                                        maxLength={16}
                                        style={{ width: mobileW * 70 / 100, fontSize: mobileW * 4 / 100, height: mobileH * 8 / 100 }}
                                        placeholder={Lang_chg.pwd[config.language]}
                                        secureTextEntry={this.state.visible}

                                        onChangeText={(val) => this.setState({
                                            password: val
                                        })}
                                    ></TextInput>

                                    <TouchableOpacity activeOpacity={0.7} style={{ justifyContent: 'center', width: mobileW * 50 / 100, }} onPress={() => this.setState({
                                        visible: !this.state.visible
                                    })}>
                                        {this.state.visible ? <Image source={localimag.hide} style={{ height: mobileW * 5 / 100, width: mobileW * 5 / 100, justifyContent: 'center' }} /> : <Image source={localimag.show} style={{ height: mobileW * 5 / 100, width: mobileW * 5 / 100, justifyContent: 'center' }} />}

                                    </TouchableOpacity>

                                </View>
                            </View>

                            {/* Confirm Password View */}

                            <View style={{ width: mobileW * 90 / 100, }}>

                                <Text style={styles.txt}>
                                    {Lang_chg.cpass_txt[config.language]}</Text>

                                <View style={{ flexDirection: 'row', borderWidth: 1, borderColor: Colors.greyColor, borderRadius: mobileW * 2 / 100, }}>

                                    <View style={{ justifyContent: 'center', width: mobileW * 9 / 100 }}>
                                        <Image
                                            resizeMode='contain'
                                            source={localimag.pass_icon} style={{ height: mobileW * 5 / 100, width: mobileW * 8 / 100, justifyContent: 'center' }} />
                                    </View>
                                    <TextInput
                                        returnKeyLabel='done'
                                        returnKeyType='done'
                                        ref={(input) => { this.mobilefield = input; }}
                                        onSubmitEditing={() => { Keyboard.dismiss() }}
                                        onFocus={() => { this.setState({ errorno: 0, activeinput: 1 }) }}
                                        value={this.state.confirmPassword}
                                        color={Colors.black_color}
                                        maxLength={16}
                                        style={{ width: mobileW * 70 / 100, fontSize: mobileW * 4 / 100, height: mobileH * 8 / 100 }}
                                        placeholder={Lang_chg.cpwd[config.language]}
                                        secureTextEntry={this.state.confirmVisivble}
                                        onChangeText={(val) => this.setState({
                                            confirmPassword: val
                                        })}

                                    ></TextInput>

                                    <TouchableOpacity activeOpacity={0.7} style={{ justifyContent: 'center', width: mobileW * 50 / 100, }} onPress={() => this.setState({
                                        confirmVisivble: !this.state.confirmVisivble
                                    })}>
                                        {this.state.confirmVisivble ? <Image source={localimag.hide} style={{ height: mobileW * 5 / 100, width: mobileW * 5 / 100, justifyContent: 'center' }} /> : <Image source={localimag.show} style={{ height: mobileW * 5 / 100, width: mobileW * 5 / 100, justifyContent: 'center' }} />}
                                    </TouchableOpacity>
                                </View>


                            </View>

                            {/* Check Box View */}

                            <View style={styles.checkBoxContainer}>

                                {this.state.show ? <TouchableOpacity activeOpacity={0.7} onPress={() => {
                                    this.setState({
                                        show: !this.state.show
                                    })
                                }} style={{ flexDirection: 'row' }}>
                                    <Image source={localimag.chechBox_fill} style={{ height: mobileW * 5 / 100, width: mobileW * 5 / 100 }} />
                                    <Text style={{ fontSize: mobileW * 3.5 / 100, color: Colors.black_color, marginLeft: mobileW * 3 / 100 }}>{Lang_chg.iaccept_txt[config.language]}</Text>
                                </TouchableOpacity>

                                    :

                                    <TouchableOpacity activeOpacity={0.7} onPress={() => {
                                        this.setState({
                                            show: !this.state.show
                                        })
                                    }} style={{ flexDirection: 'row' }}>
                                        <Image source={localimag.chechBox_empty} style={{ height: mobileW * 5 / 100, width: mobileW * 5 / 100 }} />

                                        <Text style={{ fontSize: mobileW * 3.5 / 100, color: Colors.black_color, marginLeft: mobileW * 3 / 100 }}>{Lang_chg.iaccept_txt[config.language]}</Text>

                                    </TouchableOpacity>
                                }

                                <TouchableOpacity
                                    style={{}}
                                    activeOpacity={0.7}>

                                    <Text style={{ fontSize: mobileW * 3.5 / 100, color: Colors.black_color, }}> {Lang_chg.terms_txt[config.language]}</Text>
                                </TouchableOpacity>

                                <Text style={{ fontSize: mobileW * 3.5 / 100, color: Colors.black_color, }}> {Lang_chg.and_txt[config.language]}</Text>

                                <TouchableOpacity activeOpacity={0.7}>
                                    <Text style={{ fontSize: mobileW * 3.5 / 100, color: Colors.black_color, }}> {Lang_chg.Privacy_policy_txt[config.language]}</Text>
                                </TouchableOpacity>
                            </View>

                            <View style={{ flexDirection: 'row', alignSelf: 'flex-end', alignItems: 'center' }}>

                                <View style={{ width: mobileW * 30 / 100, borderBottomWidth: 1, borderBottomColor: Colors.black_color, marginRight: mobileW * 8 / 100 }}>
                                </View>

                                <View style={{
                                    width: mobileW * 22 / 100, borderBottomWidth: 1, borderBottomColor: Colors.black_color,
                                    marginRight: mobileW * 1.8 / 100
                                }}>
                                </View>

                            </View>
                            {/* Singup */}

                            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: 'flex-end', marginRight: mobileW * 2 / 100, marginTop: mobileW * 5 / 100 }}>

                                <Text style={[styles.signUpTxt, { textDecorationLine: 'none' }]}>{Lang_chg.signup_txt[config.language]}</Text>

                                <TouchableOpacity activeOpacity={0.7} onPress={() => this.props.navigation.navigate('OtpVerification')}>

                                    <Image source={localimag.Group2601} style={{ height: 40, width: 40, marginLeft: 20 }} />
                                </TouchableOpacity>
                            </View>

                        </View>

                        {/* Login */}
                        <View style={styles.loginContainer}>
                            <Text style={{
                                fontSize: mobileW * 5 / 100, textAlign: 'center', color: Colors.black_color, fontFamily: Font.FontSemiBold
                            }}>{Lang_chg.you_already_txt}</Text>

                            <TouchableOpacity onPress={() => this.props.navigation.navigate('Login')}>
                                <Text style={{ color: Colors.redColor, fontSize: 18, fontWeight: 'bold' }}> {Lang_chg.login_txt[config.language]}</Text>
                            </TouchableOpacity>

                        </View>
                    </KeyboardAwareScrollView>
                </SafeAreaView>

            </View>

        )
    }
} export default Signup

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.whiteColor
    },
    imgContainer: {
        marginTop: mobileH * 2 / 100,
        alignItems: 'center'
    },
    img: {
        height: mobileH * 20 / 100,
        width: mobileW * 70 / 100,
        marginBottom: mobileH * 3 / 100
    },
    TxtContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingHorizontal: mobileW * 2 / 100,
    },
    txt: {
        fontSize: 20,
        color: Colors.black_color,
        fontFamily: Font.FontSemiBold,
        marginLeft: mobileW * 3 / 100,
        marginVertical: mobileH * 1 / 100
    },

    Line: {
        width: mobileW * 95 / 100,
        flexDirection: "row", justifyContent: 'center', alignSelf: 'center',
        paddingHorizontal: mobileW * 10 / 100
    },
    lineLeft: {
        marginTop: mobileH * 2 / 100,
        height: mobileW * 0.5 / 100,
        width: mobileW * 42 / 100,
        backgroundColor: Colors.redColor
    },
    lineRight: {
        marginTop: mobileH * 2 / 100,
        height: mobileW * 0.5 / 100,
        width: mobileW * 42 / 100,
        backgroundColor: Colors.greyColor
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
        width: mobileW * 80 / 100,
        fontSize: mobileW * 4 / 100,
        height: mobileH * 8 / 100,
    },

    checkBoxContainer: {
        alignSelf: 'center',
        marginTop: mobileH * 3 / 100,
        flexDirection: 'row',
        justifyContent: 'center',
    },

    loginContainer: {
        width: mobileW * 90 / 100,
        alignSelf: 'center',
        borderWidth: 1,
        borderRadius: 10,
        borderColor: Colors.greyColor,
        marginBottom: mobileH * 5 / 100,
        marginTop: mobileH * 5 / 100,
        height: mobileH * 8 / 100,
        justifyContent: 'center',
        flexDirection: 'row',
        alignItems: 'center'
    },
    signUpTxt: {
        fontSize: 20,
        textDecorationLine: 'underline',
        fontFamily: Font.FontSemiBold,
        color: Colors.black_color
    },
})

