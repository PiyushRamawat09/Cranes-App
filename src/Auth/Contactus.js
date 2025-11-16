import React, { Component } from 'react';
import { Text, BackHandler, SafeAreaView, StatusBar, KeyboardAvoidingView, Alert, View, StyleSheet, Keyboard, Dimensions, ImageBackground, TouchableOpacity, Image, Modal, FlatList, ScrollView, RadioButton, Button, TextInput } from 'react-native'
import { config, msgProvider, localStorage, apifuntion, msgText, msgTitle, consolepro, Lang_chg, Font, Colors, mobileH, mobileW, localimag } from '../Provider/utilslib/Utils';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import LinearGradient from 'react-native-linear-gradient';
import { DrawerActions } from '@react-navigation/native';

class Contactus extends Component {
    constructor(props) {
        super(props)
        this.state = {
            email: '',
            name: '',
            message: '',
        }
    }

    componentDidMount() {
        consolepro.consolelog('I am on contact us  page')
        this._setUserProfile();
    }

    //-----------set user profile details from local------------------------
    _setUserProfile = async () => {
        let result = await localStorage.getItemObject('user_arr');
        console.log('result', result);
        if (result != null) {
            this.setState({
                name: result.name,
                user_id: result.user_id,
                // email: result.email,
            })
        }
    }

    //------------submit btn------------//
    submitBtn = async () => {
        consolepro.consolelog('I am in submit btn')
        if (config.app_status == 0) {
            this.props.navigation.goBack()
        } else {
            let { name, email, message } = this.state;
            consolepro.consolelog({ name, email, message })

            //------------------name===================
            if (name.trim().length <= 0) {
                msgProvider.toast(msgText.emptyName[config.language], 'center')
                return false
            }
            // if (name.trim().length <= 2) {
            //     msgProvider.toast(msgText.nameMinLength[config.language], 'center')
            //     return false
            // }
            //===========email============================
            if (email.length <= 0) {
                msgProvider.toast(msgText.emptyEmail[config.language], 'center')
                return false
            }
            var emailvalidation = config.emailvalidation;
            if (emailvalidation.test(email) !== true) {
                msgProvider.toast(msgText.validEmail[config.language], 'center')
                return false
            }

            //-----------------------message--------------
            if (message.trim().length <= 0) {
                msgProvider.toast(msgText.emptyContactMessage[config.language], 'center')
                return false
            }
            // if (message.trim().length <= 2) {
            //     msgProvider.toast(msgText.messageMinLength[config.language], 'center')
            //     return false
            // }
            // ==========API Calling ==============================================

            let user_arr = await localStorage.getItemObject('user_arr');
            consolepro.consolelog("userDetails...", user_arr)

            let user_id = user_arr.user_id;
            consolepro.consolelog('user ID...', user_id)

            let url = config.baseURL + "new_contact_us.php";
            var data = new FormData();
            data.append('user_id', user_id)
            data.append('name', name)
            data.append('email', email)
            data.append('message', message)

            consolepro.consolelog('data', data)

            apifuntion.postApi(url, data,0).then((obj) => {
                consolepro.consolelog('Contact arr...', obj)
                if (obj.success == 'true') {
                    setTimeout(() => {
                        msgProvider.toast(obj.msg[config.language], 'center');
                    }, 300);
                    this.props.navigation.goBack()
                    return false;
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
                                width: mobileW * 28 / 100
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
                        }}>{Lang_chg.Contactus[config.language]}</Text>
                    </View>
                </View>
                {/* ===================header end=========== */}


                <KeyboardAwareScrollView showsVerticalScrollIndicator={false}
                    showsHorizontalScrollIndicator={false} contentContainerStyle={{ width: mobileW, alignItems: 'center', marginTop: mobileH * 2 / 100 }} keyboardShouldPersistTaps='handled'>

                    <View style={{
                        width: mobileW * 90 / 100,
                        marginTop: mobileH * 2 / 100,
                        height: mobileH * 6.5 / 100,
                        borderRadius: 30,
                        flexDirection: 'row',
                        alignItems: 'center',
                        borderColor: "#ebebeb",
                        borderWidth: mobileW * 0.3 / 100,
                        backgroundColor: Colors.Otp_backgroundColor

                    }}>

                        <TextInput style={{
                            fontFamily: Font.FontMedium, width: mobileW * 85 / 100, fontSize: mobileW * 4 / 100,
                            marginLeft: mobileW * 2.4 / 100, color: Colors.black_color,textAlign : config.textalign

                        }}
                            placeholderTextColor={Colors.placeholderColor_3}
                            placeholder={Lang_chg.enterName[config.language]}
                            keyboardType='default'
                            returnKeyLabel='done'
                            returnKeyType='done'
                            ref={(input) => { this.mobilefield = input; }}
                            onSubmitEditing={() => { Keyboard.dismiss() }}
                            onFocus={() => { this.setState({ errorno: 0, activeinput: 1 }) }}
                            onChangeText={(txt) => { this.setState({ name: txt }) }}
                            maxLength={100}
                            value={"" + this.state.name + ""}
                        />
                    </View>
                    <View style={{
                        width: mobileW * 90 / 100,
                        marginTop: mobileH * 2 / 100,
                        height: mobileH * 6.5 / 100,
                        borderRadius: 30,
                        flexDirection: 'row',
                        alignItems: 'center',
                        borderColor: "#ebebeb",
                        borderWidth: mobileW * 0.3 / 100,
                        backgroundColor: Colors.Otp_backgroundColor
                    }}>

                        <TextInput style={{
                            fontFamily: Font.FontMedium, width: mobileW * 85 / 100, fontSize: mobileW * 4 / 100,
                            marginLeft: mobileW * 2.4 / 100, color: Colors.black_color,textAlign : config.textalign

                        }}
                            placeholderTextColor={Colors.placeholderColor_3}
                            placeholder={Lang_chg.enterEmail[config.language]}
                            keyboardType='email-address'
                            returnKeyLabel='done'
                            returnKeyType='done'
                            ref={(input) => { this.mobilefield = input; }}
                            onSubmitEditing={() => { Keyboard.dismiss() }}
                            onFocus={() => { this.setState({ errorno: 0, activeinput: 1 }) }}
                            onChangeText={(txt) => { this.setState({ email: txt }) }}
                            maxLength={100}
                            value={"" + this.state.email + ""}
                        />
                    </View>
                    <View style={{
                        width: mobileW * 90 / 100,
                        marginTop: mobileH * 2 / 100,
                        borderRadius: config.device_type == 'ios' ? 22 : 30,
                        borderColor: "#ebebeb",
                        borderWidth: mobileW * 0.3 / 100,
                        backgroundColor: Colors.Otp_backgroundColor
                    }}>

                        <TextInput style={{

                            fontFamily: Font.FontMedium, width: mobileW * 85 / 100, fontSize: mobileW * 4 / 100,
                            marginLeft: mobileW * 2.4 / 100, color: Colors.black_color,textAlign : config.textalign,

                            height: 150,
                            textAlignVertical: 'top',
                            marginVertical: mobileH * 1 / 100
                        }}
                            multiline={true}
                            maxLength={250}
                            placeholderTextColor={Colors.placeholderColor_3}
                            placeholder={Lang_chg.enterMessage[config.language]}
                            keyboardType='default'
                            returnKeyLabel='done'
                            returnKeyType='done'
                            ref={(input) => { this.mobilefield = input; }}
                            onSubmitEditing={() => { Keyboard.dismiss() }}
                            onFocus={() => { this.setState({ errorno: 0, activeinput: 1 }) }}
                            onChangeText={(txt) => { this.setState({ message: txt }) }}
                            value={this.state.message}
                        />
                    </View>

                    {/* -------- Button-------- */}

                    <TouchableOpacity
                        onPress={() => this.submitBtn()}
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
                            }}>{Lang_chg.Send_txt[config.language]}</Text>
                        </LinearGradient>
                    </TouchableOpacity>


                </KeyboardAwareScrollView>

            </SafeAreaView>
        )
    }
} export default Contactus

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

    txt: {
        fontSize: 20,
        color: Colors.black_color,
        fontFamily: Font.FontSemiBold,
        marginLeft: mobileW * 2 / 100,
        marginVertical: mobileH * 1 / 100
    },
    inptTxt: {
        width: mobileW * 80 / 100,
        paddingVertical: mobileH * 2 / 100,
        fontSize: 18,
        width: mobileW * 80 / 100,
        fontSize: mobileW * 4 / 100,
        height: mobileH * 8 / 100,
    },



})

