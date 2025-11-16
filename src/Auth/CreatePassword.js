import React, { Component } from 'react';
import { Text, BackHandler, SafeAreaView, StatusBar, KeyboardAvoidingView, Alert, View, StyleSheet, Keyboard, Dimensions, ImageBackground, TouchableOpacity, Image, Modal, FlatList, ScrollView, RadioButton, Button, TextInput } from 'react-native'
import { config, msgProvider, localStorage, apifuntion, msgText, msgTitle, consolepro, Lang_chg, Font, Colors, mobileH, mobileW, localimag, notification } from '../Provider/utilslib/Utils';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
class CreatePassword extends Component {
    _didFocusSubscription;
    _willBlurSubscription;

    constructor(props) {
        super(props)
        this.state = {
            securetext1: true,
            securetext2: true,
            securetext3: true,
            oldpassword: '',
            newpassword: '',
            cpassword: '',
            confirmpassword: '',
            // user_id:this.props.route.params.user_id
        }
        this._didFocusSubscription = props.navigation.addListener('focus', payload =>
            BackHandler.addEventListener('hardwareBackPress', this.handleBackPress)
        );


    }

    // componentDidMount() {
    //     consolepro.consolelog('iam create password')
    //     this._willBlurSubscription = this.props.navigation.addListener('blur', payload =>
    //         BackHandler.removeEventListener('hardwareBackPress', this.handleBackPress)
    //     );

    // }


    // //    for backhandler
    // handleBackPress = () => {
    //     Alert.alert(
    //         Lang_chg.go_back_txt[config.language],
    //         Lang_chg.do_you_want_goback_txt[config.language], [{
    //             text: Lang_chg.no_txt[config.language],
    //             onPress: () => consolepro.consolelog('Cancel Pressed'),
    //         }, {
    //             text: Lang_chg.yes_txt[config.language],
    //             onPress: () => this.props.navigation.navigate('Login')
    //         }], {
    //         cancelable: false
    //     }
    //     ); // works best when the goBack is async
    //     return true;
    // };

    // eyepress1 = () => {

    //     if (this.state.securetext1) {
    //         this.setState({ securetext1: false })
    //     } else {
    //         this.setState({ securetext1: true })
    //     }
    // }
    // eyepress2 = () => {

    //     if (this.state.securetext2) {
    //         this.setState({ securetext2: false })
    //     } else {
    //         this.setState({ securetext2: true })
    //     }
    // }
    // eyepress3 = () => {

    //     if (this.state.securetext3) {
    //         this.setState({ securetext3: false })
    //     } else {
    //         this.setState({ securetext3: true })
    //     }
    // }

    // onSubmit = () => {
    //     consolepro.consolelog('Iamonsubmit...')

    //     if (config.app_status == 0) {
    //         //----for prototype----------//
    //         consolepro.consolelog('iam prototype')
    //         this.props.navigation.navigate('Login')
    //         return false
    //     } else {

    //         let { user_id, newpassword, confirmpassword } = this.state;
    //         consolepro.consolelog({ user_id, newpassword, confirmpassword })
    //         var pattern = config.passwordvalidation;
    //         //======================================= newpassword===================
    //         if (newpassword.length <= 0) {
    //             msgProvider.toast(msgText.emptyNewPassword[config.language], 'center')
    //             return false
    //         }
    //         if (newpassword.length <= 5) {
    //             msgProvider.toast(msgText.newPasswordMinLength[config.language], 'center')
    //             return false
    //         }
    //         //================================confirmpassword===================
    //         if (confirmpassword.length <= 0) {
    //             msgProvider.toast(msgText.emptyConfirmPassword[config.language], 'center')
    //             return false
    //         }
    //         if (confirmpassword.length <= 5) {
    //             msgProvider.toast(msgText.confirmPasswordMinLength[config.language], 'center')
    //             return false
    //         }

    //         if (confirmpassword !== newpassword) {
    //             msgProvider.toast(msgText.passwordNotMatch[config.language], 'center')
    //             return false
    //         }
    //         //----------------------api calling----------

    //         let url = config.baseURL + "create_password.php";
    //         var data = new FormData();
    //         data.append('user_id', user_id)
    //         data.append('password', newpassword)
    //         consolepro.consolelog('data', data)
    //         // return false
    //         apifuntion.postApi(url, data).then((obj) => {
    //             consolepro.consolelog('user_arr', obj)
    //             if (obj.success == 'true') {
    //                 setTimeout(() => {
    //                     msgProvider.toast(obj.msg[config.language], 'center');
    //                 }, 300);
    //                 this.props.navigation.navigate('Login')
    //             }
    //             else {
    //                 if (obj.account_active_status == 0) {
    //                     config.checkUserDeactivate(this.props.navigation);
    //                     return false;
    //                 }
    //                 msgProvider.alert(msgTitle.information[config.language], obj.msg[config.language], false);
    //                 return false;
    //             }
    //         }).catch((error) => {
    //             consolepro.consolelog("-------- error ------- " + error);

    //         });
    //     }

    // }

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
                <View style={{ flexDirection: 'row', alignSelf: 'flex-start', justifyContent: 'space-between' ,alignItems : 'center'}}>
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
                        fontSize: mobileW * 5 / 100,
                        color: Colors.black_color,
                        fontFamily: Font.FontBold
                    }}>{Lang_chg.changepassword_txt[config.language]}</Text>

                </View>

                {/* divider */}

                <View style={styles.LineContainer}>
                    <View style={styles.line}></View>
                </View>

                <KeyboardAwareScrollView showsVerticalScrollIndicator={false}
                    showsHorizontalScrollIndicator={false} contentContainerStyle={{ width: mobileW, alignItems: 'center' }} keyboardShouldPersistTaps='handled'>

                    {/* Current Password View */}
                    <View style={styles.InptContainer}>

                        <View style={{ width: mobileW * 90 / 100, marginBottom: mobileW * 4 / 100 }}>

                            <Text style={styles.txt}>
                                {Lang_chg.currentPassword[config.language]}</Text>

                            <View style={{ flexDirection: 'row', borderWidth: 1, borderColor: Colors.greyColor, borderRadius: mobileW * 2 / 100, }}>

                                <View style={{ justifyContent: 'center', width: mobileW * 9 / 100 }}>
                                    <Image
                                        resizeMode='contain'
                                        source={localimag.pass_icon} style={{ height: mobileW * 5 / 100, width: mobileW * 8 / 100, justifyContent: 'center' }} />
                                </View>
                                <TextInput
                                maxLength={16}
                                    style={{ width: mobileW * 70 / 100, fontSize: mobileW * 4 / 100, height: mobileH * 8 / 100 }}
                                    placeholder={Lang_chg.pwd[config.language]}
                                    secureTextEntry={this.state.securetext1}

                                    onChangeText={(val) => this.setState({
                                        oldpassword: val
                                    })}
                                ></TextInput>

                                <TouchableOpacity activeOpacity={0.7} style={{ justifyContent: 'center', width: mobileW * 50 / 100, }} onPress={() => this.setState({
                                    securetext1: !this.state.securetext1
                                })}>
                                    {this.state.securetext1 ? <Image source={localimag.hide} style={{ height: mobileW * 5 / 100, width: mobileW * 5 / 100, justifyContent: 'center' }} /> : <Image source={localimag.show} style={{ height: mobileW * 5 / 100, width: mobileW * 5 / 100, justifyContent: 'center' }} />}

                                </TouchableOpacity>

                            </View>
                        </View>

                        {/* New Password View */}

                        <View style={{ width: mobileW * 90 / 100, marginBottom: mobileW * 4 / 100 }}>

                            <Text style={styles.txt}>
                                {Lang_chg.newPassword[config.language]}</Text>

                            <View style={{ flexDirection: 'row', borderWidth: 1, borderColor: Colors.greyColor, borderRadius: mobileW * 2 / 100, }}>

                                <View style={{ justifyContent: 'center', width: mobileW * 9 / 100 }}>
                                    <Image
                                        resizeMode='contain'
                                        source={localimag.pass_icon} style={{ height: mobileW * 5 / 100, width: mobileW * 8 / 100, justifyContent: 'center' }} />
                                </View>
                                <TextInput
                                maxLength={16}
                                    style={{ width: mobileW * 70 / 100, fontSize: mobileW * 4 / 100, height: mobileH * 8 / 100 }}
                                    placeholder={Lang_chg.cpwd[config.language]}
                                    secureTextEntry={this.state.securetext2}
                                    onChangeText={(val) => this.setState({
                                        newPassword: val
                                    })}

                                ></TextInput>

                                <TouchableOpacity activeOpacity={0.7} style={{ justifyContent: 'center', width: mobileW * 50 / 100, }} onPress={() => this.setState({
                                    securetext2: !this.state.securetext2
                                })}>
                                    {this.state.securetext2 ? <Image source={localimag.hide} style={{ height: mobileW * 5 / 100, width: mobileW * 5 / 100, justifyContent: 'center' }} /> : <Image source={localimag.show} style={{ height: mobileW * 5 / 100, width: mobileW * 5 / 100, justifyContent: 'center' }} />}
                                </TouchableOpacity>
                            </View>


                        </View>
                        {/* Confirm New Password View */}

                        <View style={{ width: mobileW * 90 / 100, marginBottom: mobileW * 4 / 100 }}>

                            <Text style={styles.txt}>
                                {Lang_chg.confirmNewPassword[config.language]}</Text>

                            <View style={{ flexDirection: 'row', borderWidth: 1, borderColor: Colors.greyColor, borderRadius: mobileW * 2 / 100, }}>

                                <View style={{ justifyContent: 'center', width: mobileW * 9 / 100 }}>
                                    <Image
                                        resizeMode='contain'
                                        source={localimag.pass_icon} style={{ height: mobileW * 5 / 100, width: mobileW * 8 / 100, justifyContent: 'center' }} />
                                </View>
                                <TextInput
                                maxLength={16}
                                    style={{ width: mobileW * 70 / 100, fontSize: mobileW * 4 / 100, height: mobileH * 8 / 100 }}
                                    placeholder={Lang_chg.cpwd[config.language]}
                                    secureTextEntry={this.state.securetext3}
                                    onChangeText={(val) => this.setState({
                                        confirmpassword: val
                                    })}

                                ></TextInput>

                                <TouchableOpacity activeOpacity={0.7} style={{ justifyContent: 'center', width: mobileW * 50 / 100, }} onPress={() => this.setState({
                                    securetext3: !this.state.securetext3
                                })}>
                                    {this.state.securetext3 ? <Image source={localimag.hide} style={{ height: mobileW * 5 / 100, width: mobileW * 5 / 100, justifyContent: 'center' }} /> : <Image source={localimag.show} style={{ height: mobileW * 5 / 100, width: mobileW * 5 / 100, justifyContent: 'center' }} />}
                                </TouchableOpacity>
                            </View>


                        </View>

                    </View>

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

                        onPress={() => this.props.navigation.navigate('Setting')}

                        >
                        <View style={{ flexDirection: 'row', alignSelf: 'flex-end', width: mobileW * 55 / 100, justifyContent: 'space-between' }}>
                            <Text style={{
                                fontSize: mobileW * 5 / 100,
                                color: Colors.whiteColor,
                                fontFamily: Font.FontBold
                            }}>
                                {Lang_chg.update_txt[config.language]}
                            </Text>



                            <Image source={localimag.rightArrow} style={{ height: mobileW * 6 / 100, height: mobileW * 6 / 100, resizeMode: 'contain' }} />

                        </View>

                    </TouchableOpacity>

                </KeyboardAwareScrollView>

            </SafeAreaView>


        )
    }
} export default CreatePassword

const styles = StyleSheet.create({
    container:
    {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.whiteColor


    },
    InptContainer: {
        marginTop: mobileH * 2.5 / 100,
        width: mobileW * 90 / 100,
        alignSelf: 'center'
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
    txt: {
        fontSize: 20,
        color: Colors.black_color,
        fontFamily: Font.FontSemiBold,
        marginLeft: mobileW * 3 / 100,
        marginVertical: mobileH * 1 / 100
    },




})

