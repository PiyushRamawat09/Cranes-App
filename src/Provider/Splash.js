import React, { Component } from 'react'
import { Text, View, Image, StyleSheet, StatusBar } from 'react-native'
import { config, msgProvider, localStorage, apifuntion, msgText, msgTitle, consolepro, Font, Colors, mobileH, mobileW, localimag, firebaseprovider } from './utilslib/Utils';
import OneSignal from 'react-native-onesignal'
import auth from '@react-native-firebase/auth';
global.content_arr = 'NA'
global.notification_count_1 = 0
global.token_Key = '',
global.langCode = 'en',

global.pickup = '',
global.dropoff = '',
global.pickupLat = '',
global.pickupLong = '',
global.dropupLat = '',
global.dropupLong = '',
global.distance = 0,
global.booking_no = 0,

global.towingDetails = ''

export default class Splash extends Component {
    constructor(props) {
        super(props)
        this.state = {

            loading: false,
            player_id: '',
            isConnected: true,

        }

        /* O N E S I G N A L   S E T U P */
        OneSignal.setAppId(config.onesignalappid);
        OneSignal.setLogLevel(6, 0);
        OneSignal.setRequiresUserPrivacyConsent(false);
        OneSignal.promptForPushNotificationsWithUserResponse(response => {
            //this.OSLog("Prompt response:", response);
            consolepro.consolelog("Prompt response:", response);
        });
    }

    //----------for auth start ----------------------//
    firstlogin = async () => {

        auth()
            .createUserWithEmailAndPassword(config.demoemail, config.password)
            .then((user) => {
                consolepro.consolelog('user199', user)
                console.log('User account created & signed in!');

            })
            .catch(error => {
                if (error.code === 'auth/email-already-in-use') {
                    console.log('That email address is already in use!');
                    this.loginbtn()
                }

                if (error.code === 'auth/invalid-email') {
                    console.log('That email address is invalid!');
                }

                console.error(error);
            });
    }

    loginbtn = () => {
        auth()
            .signInWithEmailAndPassword(config.demoemail, config.password)
            .then((user) => {
                consolepro.consolelog('user199', user)
                console.log('User account created & signed in!');

            })
            .catch(error => {
                if (error.code === 'auth/email-already-in-use') {
                    console.log('That email address is already in use!');
                    //this.loginbtn()
                }

                if (error.code === 'auth/invalid-email') {
                    console.log('That email address is invalid!');
                }

                console.error(error);
            });
    }
    //----------for auth end ----------------------//


    async componentDidMount() {
        this.firstlogin()
        firebaseprovider.getAllUsers()
       // --------for one signal start ----------
        consolepro.consolelog("helllllllllllllllllllllll")
        OneSignal.addEmailSubscriptionObserver((event) => {
            // consolepro.consolelog("OneSignal: email subscription changed:", event);
        });
        OneSignal.addSubscriptionObserver(event => {
            // consolepro.consolelog("OneSignal: subscription changed:", event);
        });
        OneSignal.addPermissionObserver(event => {
            // consolepro.consolelog("addPermissionObserver", event);

        });

        var interval = setInterval(async () => {
            await OneSignal.getDeviceState().then(state => {
                // consolepro.consolelog({ state })
                // consolepro.consolelog('hii player', state.userId)
                if (state.isSubscribed == true) {
                    clearInterval(interval);
                }
                player_id_me1 = state.userId

            }).catch(error => {
                consolepro.consolelog({ error })
            })
        }, 500);

        //--------for one signal end ----------

       // global.langCode = await localStorage.getItemString('languageCode')

        setTimeout(() => {
            consolepro.consolelog('id', player_id_me1)
            this.authenticateSession();
            // this.props.navigation.navigate('Login')
        }, 2000);
    }

    authenticateSession = async () => {

        // localStorage.setItemString('languageCode',langCode)

        var code = await localStorage.getItemString('languageCode');

        if (code == null) {
            localStorage.setItemString('languageCode', langCode)

        }
        else {
            langCode = code
            localStorage.setItemString('languageCode', langCode)
        }

        let textalign = await localStorage.getItemObject('language');
        if (textalign != null) {
            config.language = textalign
            if (textalign == 0) {
                config.textalign = 'left';
                config.inverted = false
                localStorage.setItemObject('language', 0)
                localStorage.removeItem('languagecathc')
                localStorage.removeItem('languagesetenglish');
                config.language = 0
            }
            else {
                config.textalign = 'right';
                config.inverted = true
                localStorage.setItemObject('language', 1)
                localStorage.setItemObject('languagecathc', 0)
                config.language = 1
            }
        }

        let result = await localStorage.getItemObject('user_arr');
        consolepro.consolelog('splasedata', result)
        if (result != null) {
            if (result.login_type == 'app') {

                let user_arr = await localStorage.getItemObject('user_arr');
                // var profile_complete = localStorage.getItemString('profileComplete');
                // consolepro.consolelog('profile status...',profile_complete)
                let url = config.baseURL + "login.php";
                var data = new FormData();

                data.append("mobile", user_arr.mobile)
                data.append("login_type", config.login_type)
                data.append("device_type", config.device_type)
                data.append("player_id", player_id_me1)
                // data.append("action", 'normal_login')
                consolepro.consolelog('data', data)
                apifuntion.postApi(url, data, 1).then((obj) => {

                    consolepro.consolelog('user_arr', obj)
                    // alert(JSON.stringify(obj))
                    if (obj.success == 'true') {

                        token_Key = obj.token

                        var user_arr = obj.user_details;
                        var user_id = user_arr.user_id;
                        var mobile = user_arr.mobile;
                        var profile_complete = user_arr.profile_complete;

                        consolepro.consolelog('profile status...', profile_complete)

                        localStorage.setItemString('user_id', JSON.stringify(user_id));
                        localStorage.setItemObject('user_arr', user_arr);
                        localStorage.setItemString('mobile',JSON.stringify(mobile));

                        if (profile_complete == 1) {
                            this.props.navigation.navigate('Home')
                        }
                        else {
                            this.props.navigation.navigate('Login')
                        }

                        // firebaseprovider.firebaseUserCreate();
                        // firebaseprovider.getMyInboxAllData();
                        // firebaseprovider.getMyInboxAllDataBooking();


                    }
                    else {
                        msgProvider.toast(msgTitle.information[config.language], obj.msg[config.language], false);
                        this.props.navigation.navigate('Login')
                        return false;

                    }
                }).catch((error) => {
                    consolepro.consolelog("-------- error ------- " + error);

                });

            }
            else {

                this.props.navigation.navigate('Login')
            }

        }

        else {

            this.props.navigation.navigate('Login')
        }
    }


    render() {
        return (
            <View style={styles.container}>
                <StatusBar hidden />
                <View style={{ flexDirection: 'row', alignSelf: 'center', alignItems: 'center', justifyContent: 'center' }}>
                    <Image
                        style={styles.logo}
                        source={localimag.renderSplash}></Image>
                </View>
            </View>
        )

    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.whiteColor
    },
    logo: {
        resizeMode: 'cover',
        width: mobileW,
        height : mobileH
      

    },



});