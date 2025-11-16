import React, { Component } from 'react';
import { Text, BackHandler, SafeAreaView, StatusBar, KeyboardAvoidingView, Alert, View, StyleSheet, Keyboard, Dimensions, ImageBackground, TouchableOpacity, Image, Modal, FlatList, ScrollView, RadioButton, Button, TextInput } from 'react-native'
import { Cameragallery, mediaprovider, config, msgProvider, localStorage, apifuntion, msgText, msgTitle, consolepro, Lang_chg, Font, Colors, mobileH, mobileW, localimag, firebaseprovider } from './Provider/utilslib/Utils';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import LinearGradient from 'react-native-linear-gradient';

import firebase from './ChatProvider/Config1';

import Firebase from 'firebase';

export default class AddProfile extends Component {
    _didFocusSubscription;
    _willBlurSubscription;
    constructor(props) {
        super(props)
        this.state = {
            name: '',
            image: '',
            mediamodal: false,
            user_id: '',
        }
        this._didFocusSubscription = props.navigation.addListener('focus', payload =>
            BackHandler.addEventListener('hardwareBackPress', this.handleBackPress)
        );

    }
    componentDidMount() {

        this._willBlurSubscription = this.props.navigation.addListener('blur', payload =>
            BackHandler.removeEventListener('hardwareBackPress', this.handleBackPress)
        );

    }

    handleBackPress = () => {
        Alert.alert(
            Lang_chg.go_back_txt[config.language],
            Lang_chg.do_you_want_goback_txt[config.language], [{
                text: Lang_chg.no_txt[config.language],
                onPress: () => consolepro.consolelog('Cancel Pressed'),
            }, {
                text: Lang_chg.yes_txt[config.language],
                onPress: () => this.props.navigation.navigate('Login')
            }], {
            cancelable: false
        }
        ); // works best when the goBack is async
        return true;
    };


    Camerapopen = async () => {
        mediaprovider.launchCamera(false).then((res) => {
            console.log('camerares', res)
            this.setState({
                mediamodal: false,
                image: res.path,
            })

        }).catch((error) => {
            this.setState({ mediamodal: false, })
            consolepro.consolelog('error', error);

            if (config.device_type == "ios") {
                if (
                  error ==
                  "Error: User did not grant camera permission."
                ) {
                  consolepro.consolelog("i am here ");
                  setTimeout(() => {
                    this.open_settings();
                  }, 1000);
                }
              } else {
                if (error == "Error: Required permission missing") {
                  this.open_settings();
                }
              }
        })
    }
    
    Galleryopen = () => {
        mediaprovider.launchGellery(false).then((res) => {
            console.log('camerares', res)
            this.setState({
                mediamodal: false,
                image: res.path,
            })
        }).catch((error) => {
            this.setState({ mediamodal: false })
            consolepro.consolelog('error', error);

            if (config.device_type == "ios") {
                if (
                  error ==
                  "Error: Cannot access images. Please allow access if you want to be able to select images."
                ) {
                  consolepro.consolelog("i am here ");
                  setTimeout(() => {
                    this.open_settings();
                  }, 1000);
                }
              } else {
                if (error == "Error: Required permission missing") {
                  this.open_settings();
                }
              }
        })
    }

    open_settings = () => {
        Alert.alert(
          "Alert",
          "This app need permissions,Please allow it",
          [
            {
              text: "Close",
              onPress: () => {
                consolepro.consolelog("nothing user cancle it ");
              },
              style: "cancel",
            },
            {
              text: "Open Settings",
              onPress: () => {
                Linking.openSettings();
              },
            },
          ],
          { cancelable: false }
        );
      };

    //function for first message send to admin
    // sendmessagecallbtnAdminChat = async (messageType, message, user_id, other_user_id) => {

    //     let userdata = await localStorage.getItemObject('user_arr')

    //     // var item_id = data1.item_id;
    //     var chat_type = 'Item_chat';

    //     var user_id_send = 'u_' + user_id;
    //     var other_user_id_send = 'u_' + other_user_id;

    //     var inbox_id_me = 'u_' + other_user_id;
    //     var inbox_id_other = 'u_' + user_id+"_b_0";

    //     consolepro.consolelog('inbox_id', inbox_id_me)
    //     consolepro.consolelog('inbox_id_other', inbox_id_other)
    //     //---------------------- this code for create inbox in first time -----------
    //     consolepro.consolelog('FirebaseInboxJsonChck', FirebaseInboxJson);

    //     var jsonUserDataMe = {
    //         count: 0,
    //         lastMessageType: "",
    //         lastMsg: "",
    //         user_id: other_user_id,
    //         typing_status: 'no',
    //         block_status: 'no',
    //         booking_id: 0,
    //         booking_number: 0,
    //         lastMsgTime: Firebase.database.ServerValue.TIMESTAMP,
    //     };

    //     var jsonUserDataother = {
    //         count: 0,
    //         lastMessageType: "",
    //         lastMsg: "",
    //         user_id: user_id,
    //         typing_status: 'no',
    //         block_status: 'no',
    //         lastMsgTime: Firebase.database.ServerValue.TIMESTAMP,
    //     };

    //     firebaseprovider.UpdateUserInboxMe(user_id_send, inbox_id_me, jsonUserDataMe);
    //     firebaseprovider.UpdateUserInboxOther(other_user_id_send, inbox_id_other, jsonUserDataother);
    //     consolepro.consolelog('FirebaseUserJson', FirebaseUserJson);

    //     //---------------------- this code for create inbox in first time end -----------

    //     //---------------------- this code for send message to both -----------
    //     var messageIdME = 'u_' + user_id + '__u_' + other_user_id;
    //     var messageIdOther = 'u_' + other_user_id + '__u_' + user_id;

    //     var senderId = user_id;
    //     var inputId = 'xyz'
    //     // var timestamp = new Date().getTime();
    //     var messageJson = {
    //         message: message,
    //         messageType: messageType,
    //         senderId: senderId,
    //         timestamp: Firebase.database.ServerValue.TIMESTAMP,
    //     }
    //     // this.chatmsg.clear();
    //     firebaseprovider.SendUserMessage(messageIdME, messageJson, messageType, inputId);
    //     firebaseprovider.SendUserMessage(messageIdOther, messageJson, messageType, inputId);

    //     //---------------------- this code for send message to both end -----------


    //     //----------------update user inbox----------------------------
    //     var jsonUserDataMe = {
    //         count: 0,
    //         lastMessageType: messageType,
    //         lastMsg: message,
    //         status: 'vikas',
    //         lastMsgTime: Firebase.database.ServerValue.TIMESTAMP,
    //     };

    //     firebaseprovider.UpdateUserInboxMe(user_id_send, inbox_id_me, jsonUserDataMe);

    //     //------------------------- get other user inbox -------------------

    //     consolepro.consolelog('other_user_id_send', other_user_id_send);
    //     consolepro.consolelog('user_id_send', user_id_send);
    //     var count_new = 0;
    //     var query = firebase.database().ref('users/' + other_user_id_send + '/myInbox/' + inbox_id_other);
    //     query.once('value', (data) => {
    //         consolepro.consolelog("chat_data", data.toJSON());
    //         // consolepro.consolelog('user inbox data',data.val().count);
    //         var count_old = data.val() == null ? 0 : data.val().count;
    //         consolepro.consolelog('count_old_check', count_old);
    //         count_new = parseInt(count_old) + 1;

    //         var jsonUserDataOther = {
    //             count: count_new,
    //             lastMessageType: messageType,
    //             lastMsg: message,
    //             status: 'akash',
    //             lastMsgTime: Firebase.database.ServerValue.TIMESTAMP,
    //         };
    //         consolepro.consolelog('jsonUserDataOther', jsonUserDataOther);
    //         firebaseprovider.UpdateUserInboxOther(other_user_id_send, inbox_id_other, jsonUserDataOther);

    //     })
    // }

    sendmessagecallbtnAdminChat = async (messageType, message, user_id, other_user_id) => {

        let userdata = await localStorage.getItemObject('user_arr')

        // var item_id = data1.item_id;
        var chat_type = 'Item_chat';

        var user_id_send = 'u_' + user_id;
        var other_user_id_send = 'u_' + other_user_id;

        var inbox_id_me = 'u_' + other_user_id;
        var inbox_id_other = 'u_' + user_id;

        consolepro.consolelog('inbox_id', inbox_id_me)
        consolepro.consolelog('inbox_id_other', inbox_id_other)
        //---------------------- this code for create inbox in first time -----------
        consolepro.consolelog('FirebaseInboxJsonChck', FirebaseInboxJson);

        var jsonUserDataMe = {
            count: 0,
            lastMessageType: "",
            lastMsg: "",
            user_id: other_user_id,
            typing_status: 'no',
            block_status: 'no',
            lastMsgTime: Firebase.database.ServerValue.TIMESTAMP,
        };

        var jsonUserDataother = {

            count: 0,
            lastMessageType: "",
            lastMsg: "",
            user_id: user_id,
            typing_status: 'no',
            block_status: 'no',
            lastMsgTime: Firebase.database.ServerValue.TIMESTAMP,
        };

        firebaseprovider.UpdateUserInboxMe(user_id_send, inbox_id_me, jsonUserDataMe);
        firebaseprovider.UpdateUserInboxOther(other_user_id_send, inbox_id_other, jsonUserDataother);
        consolepro.consolelog('FirebaseUserJson', FirebaseUserJson);

        //---------------------- this code for create inbox in first time end -----------

        //---------------------- this code for send message to both -----------
        var messageIdME = 'u_' + user_id + '__u_' + other_user_id;
        var messageIdOther = 'u_' + other_user_id + '__u_' + user_id;

        var senderId = user_id;
        var inputId = 'xyz'
        // var timestamp = new Date().getTime();
        var messageJson = {
            message: message,
            messageType: messageType,
            senderId: senderId,
            timestamp: Firebase.database.ServerValue.TIMESTAMP,
        }
        // this.chatmsg.clear();
        firebaseprovider.SendUserMessage(messageIdME, messageJson, messageType, inputId);
        firebaseprovider.SendUserMessage(messageIdOther, messageJson, messageType, inputId);

        //---------------------- this code for send message to both end -----------


        //----------------update user inbox----------------------------
        var jsonUserDataMe = {
            count: 0,
            lastMessageType: messageType,
            lastMsg: message,
            status: 'vikas',
            lastMsgTime: Firebase.database.ServerValue.TIMESTAMP,
        };

        firebaseprovider.UpdateUserInboxMe(user_id_send, inbox_id_me, jsonUserDataMe);

        //------------------------- get other user inbox -------------------

        consolepro.consolelog('other_user_id_send', other_user_id_send);
        consolepro.consolelog('user_id_send', user_id_send);
        var count_new = 0;
        var query = firebase.database().ref('users/' + other_user_id_send + '/myInbox/' + inbox_id_other);
        query.once('value', (data) => {
            consolepro.consolelog("chat_data", data.toJSON());
            // consolepro.consolelog('user inbox data',data.val().count);
            var count_old = data.val() == null ? 0 : data.val().count;
            consolepro.consolelog('count_old_check', count_old);
            count_new = parseInt(count_old) + 1;

            var jsonUserDataOther = {
                count: count_new,
                lastMessageType: messageType,
                lastMsg: message,
                status: 'akash',
                lastMsgTime: Firebase.database.ServerValue.TIMESTAMP,
            };
            consolepro.consolelog('jsonUserDataOther', jsonUserDataOther);
            firebaseprovider.UpdateUserInboxOther(other_user_id_send, inbox_id_other, jsonUserDataOther);

        })
    }

    AddProfile = async () => {

        if (config.app_status == 0) {
            this.props.navigation.navigate('Home')
            return false
        } else {
            Keyboard.dismiss()
            let user_arr = await localStorage.getItemObject('user_arr');

            // ==========Validation==============

            let { name, image } = this.state;

            if (name.trim().length <= 0) {
                msgProvider.toast(msgText.emptyName[config.language], 'center');
                return false;
            }
            // if (name.trim().length <= 2) {
            //     msgProvider.toast(msgText.nameMinLength[config.language], 'center');
            //     return false;
            // }

            let url = config.baseURL + "add_profile.php";
            var data = new FormData();
            data.append('user_id', user_arr.user_id)

            data.append('name', name)

            {
                this.state.image != '' && data.append('image', {
                    uri: image,
                    type: 'image/jpg', // or photo.type
                    name: 'image.jpg'
                })
            }

            consolepro.consolelog('data', data)
            consolepro.consolelog("Token...", global.token_Key)
            apifuntion.postApi(url, data, 0).then((obj) => {
                consolepro.consolelog('Profile', obj)
                if (obj.success == 'true') {
                    var user_arr = obj.user_details;
                    localStorage.setItemObject('user_arr', user_arr);

                    var message = Lang_chg.chatFirstMessage[config.language];
                    consolepro.consolelog('message', message)

                    setTimeout(() => {

                        firebaseprovider.firebaseUserCreate();
                        firebaseprovider.getMyInboxAllDataBooking();

                    }, 1500);


                    setTimeout(() => {
                        this.sendmessagecallbtnAdminChat('text', message, 1, user_arr.user_id);
                    }, 3000);


                    this.props.navigation.navigate('Home');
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
                                width: mobileW * 30 / 100
                            }}
                            activeOpacity={0.7}
                            onPress={() => this.handleBackPress()}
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
                        }}>{Lang_chg.Add_Profile[config.language]}</Text>
                    </View>
                </View>
                {/* ===================header end=========== */}
                <KeyboardAwareScrollView
                    scrollEnabled={false}
                    showsVerticalScrollIndicator={false}
                    showsHorizontalScrollIndicator={false} contentContainerStyle={{ width: mobileW, alignItems: 'center', marginTop: mobileH * 2 / 100 }} keyboardShouldPersistTaps='handled'>
                    <View style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        marginTop: mobileH * 3 / 100,
                        width: mobileW * 90 / 100
                    }}>
                        <TouchableOpacity
                            onPress={() => this.setState({
                                mediamodal: true
                            })}
                            style={{

                                width: mobileW * 27 / 100,
                            }}
                            activeOpacity={0.8}
                        >
                            <Image source={this.state.image != "" ? { uri: this.state.image } : localimag.userplaceholder}
                                // resizeMode='contain'
                                style={{
                                    width: mobileW * 22 / 100,
                                    height: mobileW * 22 / 100,
                                    borderRadius: mobileW * 50 / 100,

                                }}
                            />
                        </TouchableOpacity>
                        <View style={{

                            width: mobileW * 70 / 100
                        }}>
                            <Text style={{
                                fontSize: mobileW * 4 / 100,
                                color: Colors.black_color,
                                fontFamily: Font.FontSemiBold,
                                textAlign: config.language == 1 ? 'left' : 'left'
                            }}>{Lang_chg.Upload_Photo[config.language]}</Text>
                            <Text style={{
                                fontSize: mobileW * 3.5 / 100,
                                color: Colors.redColor,
                                fontStyle: 'italic',
                                fontFamily: Font.FontItalic,
                                textAlign: config.language == 1 ? 'left' : 'left'
                            }}>{Lang_chg.Optional[config.language]}</Text>
                        </View>
                    </View>


                    {/* ---------TextInput View------------ */}

                    <View style={{
                        marginTop: mobileH * 6 / 100,
                        // marginLeft: mobileW * 2 / 100,
                        width: mobileW * 90 / 100,
                        borderWidth: 1,
                        borderRadius: mobileW * 6 / 100,
                        borderColor: Colors.border_color,
                        height: mobileH * 5.5 / 100,
                        backgroundColor: Colors.textInput_backgroundColor

                    }}>
                        <TextInput
                            placeholder={Lang_chg.enterName[config.language]}
                            placeholderTextColor={Colors.placeholder_color}
                            returnKeyLabel='done'
                            returnKeyType='done'
                            ref={(input) => { this.mobilefield = input; }}
                            onSubmitEditing={() => { Keyboard.dismiss() }}
                            onFocus={() => { this.setState({ errorno: 0, activeinput: 1 }) }}
                            value={this.state.name}
                            color={Colors.black_color}
                            maxLength={100}
                            style={{
                                fontSize: mobileW * 3.5 / 100,
                                fontFamily: Font.FontMedium,
                                color: Colors.black_color,
                                height: mobileH * 5.5 / 100,
                                // paddingLeft: mobileW * 4 / 100
                                paddingHorizontal: mobileW * 5 / 100,
                                textAlign: config.textalign
                            }}
                            keyboardType={'default'}
                            onChangeText={(val) => this.setState({
                                name: val
                            })}
                        ></TextInput>
                    </View>

                    {/* -------- Button-------- */}

                    <TouchableOpacity
                        onPress={() => this.AddProfile()}
                        activeOpacity={0.7}

                        style={{

                            borderRadius: mobileW * 18 / 100,
                            borderColor: Colors.whiteColor,
                            marginTop: mobileH * 5 / 100,
                        }}
                    >
                        <LinearGradient colors={['#4264AA', '#324B80']} style={{
                            borderWidth: 1,
                            borderRadius: mobileW * 20 / 100,
                            borderColor: Colors.whiteColor,
                            // marginTop: mobileH * 5 / 100,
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

                </KeyboardAwareScrollView>

                <Cameragallery mediamodal={this.state.mediamodal} Camerapopen={() => { this.Camerapopen() }}
                    Galleryopen={() => { this.Galleryopen() }} Canclemedia={() => { this.setState({ mediamodal: false }) }}
                />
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
    mainView: {
        width: mobileW * 86 / 100,
        alignSelf: 'center',
        marginTop: mobileH * 3.5 / 100
    },

    inptTxt: {
        fontSize: mobileW * 3.5 / 100,
        fontFamily: Font.FontMedium,
        color: Colors.black_color,
        height: mobileH * 5.5 / 100,
        // paddingLeft: mobileW * 4 / 100
        paddingHorizontal: mobileW * 5 / 100,
        textAlign: config.textalign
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