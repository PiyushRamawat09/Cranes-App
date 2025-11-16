
import React, { Component } from 'react';
import {
    Text, View, ScrollView, SafeAreaView, Image, StyleSheet, TouchableOpacity, ImageBackground, Modal, Alert, StatusBar, Linking,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import {
    msgProvider, msgText, msgTitle, mediaprovider, localStorage, apifuntion,
    config, Lang_chg, AppProvider, Colors, Font, Mapprovider, validation,
    localimag, mobileW, consolepro, mobileH,
} from './Provider/utilslib/Utils';

import { Switch } from 'react-native-paper';
import { DrawerActions } from '@react-navigation/native';

import Share from 'react-native-share';

export default class DrawerScreen extends Component {
    constructor(props) {
        super(props);
        this.state = {
            modalVisible3: false,
            user_id: 0,
            loding: false,
            availability_status: '',
            availability_id: 2,
            isEnable: true,
            isLogoutModelVisible: false,
            company_name: '',
            name: '',
            image: '',
            how_to_used_arr: '',
            number: '',
            rateappurl: '',

        };
    }

    componentDidMount() {
        consolepro.consolelog('I am on Setting page')
        this.focusListener = this.props.navigation.addListener('focus', () => {
            this.setUserProfile();
            this.getContent();
        });

        this.getContent();
        this.setUserProfile();
    }


    //-------------------------get user details-------------------
    setUserProfile = async () => {
        var result = await localStorage.getItemObject('user_arr');
        console.log('result', result);
        
        if (result != null) {
            this.setState({
                name: result.name,
               // image: config.img_url + result.image,
                number: result.mobile
            })

            if(result.image!=''){
                this.setState({
                    image: config.img_url + result.image

                })
            }else{
                this.setState({
                    image:''
                })
            }
        }
        consolepro.consolelog('name...', this.state.name)
        consolepro.consolelog('Image ...', this.state.image)
        consolepro.consolelog('mobile ...', this.state.number)
    }


    //-------------- function for get content arr--------------//
    getContent = async () => {

        let url = config.baseURL + "get_all_content.php?user_type=1";
        consolepro.consolelog('url', url)
        apifuntion.getApi(url, 1).then((obj) => {

            consolepro.consolelog(obj)
            if (obj.success == true) {

                localStorage.setItemObject('content_arr', obj.content_arr)

                consolepro.consolelog('content_obj', obj);
                consolepro.consolelog('content_arr', obj.content_arr)
                consolepro.consolelog('rateappios', obj.content_arr[2].content[0])
                consolepro.consolelog('rateappandroid', obj.content_arr[1].content[0])
                consolepro.consolelog('sharemsg', obj.content_arr[3].content[0])
                var rateappurl = '';
                global.content_arr = obj.content_arr;
                if (config.device_type == 'ios') {
                    rateappurl = obj.content_arr[2].content[0];
                }
                if (config.device_type == 'android') {
                    rateappurl = obj.content_arr[1].content[0];
                }
                consolepro.consolelog('sharemsg', obj.content_arr[3].content[0])
                this.setState({ sharemsg: obj.content_arr[3].content[0] })
                consolepro.consolelog('rateapp', rateappurl)
                this.setState({ rateappurl: rateappurl });
            }
            else {
                return false;
            }

        }).catch((error) => {
            consolepro.consolelog("-------- error ------- " + error);
            msgProvider.alert(msgTitle.internet[config.language], msgText.networkconnection[config.language], false);
        })
    }



    //--------rate us ------------------==
    rate_app = () => {
        consolepro.consolelog('I am in rate app ')
        if (config.app_status == 1) {
            Linking.openURL(this.state.rateappurl).catch(err =>
                alert('Please check for the Google Play Store')
            );
        }
    }
    //------------------function for share app message-------------------
    shareappbtn = () => {
        console.log(this.state.sharemsg)
        if (config.app_status == 1) {
            let shareOptions = {
                message: this.state.sharemsg,
                failOnCancel: false,
            };
            Share.open(shareOptions)
        }
    }
    //--------------------------- function for notification on/off=-----------

    //--------------------------- function for notification on/off=-----------

    // onToggleSwitch = () => {
    //     this.setState({ isSwitchOn: !this.state.isSwitchOn })
    //     let { user_id, isSwitchOn } = this.state;
    //     consolepro.consolelog({ user_id, isSwitchOn })
    //     if (user_id != 0) {
    //         let notification_status = 0;
    //         if (isSwitchOn == true) {
    //             notification_status = 0;
    //         }
    //         else {
    //             notification_status = 1;
    //         }
    //         let url = config.baseURL + "notification_update.php";
    //         var data = new FormData();
    //         data.append('user_id', user_id)
    //         data.append('notification_status', notification_status)
    //         consolepro.consolelog('data', data)
    //         apifuntion.postApi(url, data, 1).then((obj) => {
    //             consolepro.consolelog('user_arr', obj)
    //             if (obj.success == 'true') {
    //                 var user_arr = obj.user_details;
    //                 var user_id = user_arr.user_id;
    //                 localStorage.setItemString('user_id', JSON.stringify(user_id));
    //                 localStorage.setItemObject('user_arr', user_arr);
    //                 //  firebaseprovider.firebaseUserCreate();
    //                 //  firebaseprovider.getMyInboxAllData();
    //             }
    //             else {
    //                 if (obj.active_status == 0) {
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
    //------delete account-----------//
    delete_account = () => {
        consolepro.consolelog('I am in delete account....')
        Alert.alert(
            Lang_chg.delete_account_txt[config.language],
            Lang_chg.are_you_sure_delete_txt[config.language],
            [
                {
                    text: Lang_chg.no_txt[config.language],
                },
                {
                    text: Lang_chg.yes_txt[config.language],
                    onPress: () => { this.props.navigation.navigate('DeleteAccount'), this.props.navigation.dispatch(DrawerActions.closeDrawer()) },
                },
            ],
            { cancelable: false },
        );
    }

    //--------for logout ---------//
    logoutbtn = () => {

        Alert.alert(Lang_chg.Logout_txt[config.language], Lang_chg.are_you_logout[config.language], [
            {
                text: Lang_chg.no_txt[config.language],
                onPress: () => { consolepro.consolelog('nothing') },
            },
            { text: Lang_chg.yes_txt[config.language], onPress: () => config.AppLogout(this.props.navigation) }
        ], { cancelable: false });
    }


    //----for terms and condition
    TermsCondition = () => {
        consolepro.consolelog('iam terms')
        this.props.navigation.navigate('Contentpage', { pagename: Lang_chg.terms_txt[config.language], contentpage: 2, user_type: 2, })
    }

    //----for PrivacyPolicy
    PrivacyPolicy = () => {
        consolepro.consolelog('iam privacy')
        this.props.navigation.navigate('Contentpage', { pagename: Lang_chg.privacy_policy_txt[config.language], contentpage: 1, user_type: 2, })
    }

    //----for AboutUs
    AboutUs = () => {
        consolepro.consolelog('iam aboutus')
        this.props.navigation.navigate('Contentpage', { pagename: Lang_chg.about_us_txt[config.language], contentpage: 0, user_type: 2, })
    }


    logoutbtn = () => {

        Alert.alert(Lang_chg.Logout_txt[config.language], Lang_chg.are_you_logout[config.language], [
            {
                text: Lang_chg.no_txt[config.language],
                onPress: () => { consolepro.consolelog('nothing') },
            },
            {
                text: Lang_chg.yes_txt[config.language], onPress: () => {
                    this.props.navigation.dispatch(DrawerActions.closeDrawer())
                    config.AppLogout(this.props.navigation)

                }
            }
        ], { cancelable: false });
    }

    render() {
        return (
            <SafeAreaView style={styles.container}>
                <StatusBar
                    hidden={false}
                    translucent={false}
                    backgroundColor={Colors.whiteColor}
                    barStyle="dark-content"
                    networkActivityIndicatorVisible={true}
                />


                <KeyboardAwareScrollView scrollEnabled={false} showsVerticalScrollIndicator={false}
                    showsHorizontalScrollIndicator={false} contentContainerStyle={{ width: mobileW }} keyboardShouldPersistTaps='handled'>
                    {/* ------for header------------------------- */}




                    <View
                        style={{
                            marginTop: mobileH * 3.5 / 100,
                            marginLeft: mobileW * 5 / 100,
                            flexDirection: 'row',
                            alignItems: 'center'
                        }}
                    >
                        <View style={{
                            width: mobileW * 19 / 100
                        }}>
                            <Image
                                style={{
                                    height: mobileW * 18.5 / 100,
                                    width: mobileW * 18.5 / 100,
                                    borderRadius: mobileW * 50 / 100,
                                }}
                                resizeMode='cover'
                                source={ this.state.image!=''?{ uri: this.state.image } : localimag.userplaceholder}>
                            </Image>
                        </View>

                        <View style={{
                            marginLeft: mobileW * 3 / 100
                        }}>

                            <Text style={{ fontSize: mobileW * 4.5 / 100, color: Colors.black_color, fontFamily: Font.FontMedium }}>{this.state.name}</Text>
                            <Text style={{ fontSize: mobileW * 3.5 / 100, color: Colors.black_color, fontFamily: Font.FontRegular }}>{"+964 " + this.state.number}</Text>

                        </View>

                    </View>

                    <View style={{ marginTop: mobileH * 3.5 / 100, height: 1, width: mobileW * 90 / 100, backgroundColor: Colors.divider_color }}></View>


                    {/* -----------home------------------- */}
                    <TouchableOpacity
                        activeOpacity={1}
                        // onPress={() => this.props.navigation.navigate('Videos')}
                        onPress={() => { this.props.navigation.navigate('Home'), this.props.navigation.dispatch(DrawerActions.closeDrawer()) }}
                        style={styles.contain}>
                        <View style={{ width: mobileW * 9 / 100 }}>
                            <Image style={styles.contain_icon}
                                source={localimag.Home_icon}>
                            </Image>
                        </View>
                        <View style={styles.second_view}>

                            <Text style={styles.heading_color}>
                                {Lang_chg.home_txt[config.language]}
                            </Text>

                            {/* <View style={{ width: mobileW * 10 / 100, alignItems: 'flex-end' }}>
                                <Image style={styles.arrow_icon}
                                    source={localimag.right_arrow}>
                                </Image>
                            </View> */}
                        </View>
                    </TouchableOpacity>

                    {/* -----------Inbox------------------- */}
                    <TouchableOpacity
                        activeOpacity={1}
                        // onPress={() => this.props.navigation.navigate('Videos')}
                        onPress={() => { this.props.navigation.navigate('InboxBooking'), this.props.navigation.dispatch(DrawerActions.closeDrawer()) }}
                        style={[styles.contain, { marginTop: mobileH * 0.2 / 100 }]}>
                        <View style={{ width: mobileW * 9 / 100 }}>
                            <Image style={styles.contain_icon}
                                source={localimag.inbox}>
                            </Image>
                        </View>
                        <View style={styles.second_view}>

                            <Text style={styles.heading_color}>
                                {Lang_chg.Inbox_txt[config.language]}
                            </Text>

                            {/* <View style={{ width: mobileW * 10 / 100, alignItems: 'flex-end' }}>
                                <Image style={styles.arrow_icon}
                                    source={localimag.right_arrow}>
                                </Image>
                            </View> */}
                        </View>
                    </TouchableOpacity>

                    {/* -----------My Bookings------------------- */}

                    <TouchableOpacity
                        activeOpacity={1}
                        // onPress={() => this.props.navigation.navigate('Videos')}
                        onPress={() => { this.props.navigation.navigate('MyBookings'), this.props.navigation.dispatch(DrawerActions.closeDrawer()) }}
                        style={[styles.contain, { marginTop: mobileH * 0.2 / 100 }]}>
                        <View style={{ width: mobileW * 9 / 100 }}>
                            <Image style={styles.contain_icon}
                                source={localimag.my_booking}>
                            </Image>
                        </View>
                        <View style={styles.second_view}>

                            <Text style={styles.heading_color}>
                                {Lang_chg.myBooking_txt[config.language]}
                            </Text>

                            {/* <View style={{ width: mobileW * 10 / 100, alignItems: 'flex-end' }}>
                                <Image style={styles.arrow_icon}
                                    source={localimag.right_arrow}>
                                </Image>
                            </View> */}
                        </View>
                    </TouchableOpacity>

                    {/* -----------Profile------------------- */}

                    <TouchableOpacity
                        activeOpacity={1}
                        // onPress={() => this.props.navigation.navigate('Videos')}
                        onPress={() => { this.props.navigation.navigate('MyProfile'), this.props.navigation.dispatch(DrawerActions.closeDrawer()) }}
                        style={[styles.contain, { marginTop: mobileH * 0.2 / 100 }]}>
                        <View style={{ width: mobileW * 9 / 100 }}>
                            <Image style={styles.contain_icon}
                                source={localimag.profile_icon}>
                            </Image>
                        </View>
                        <View style={styles.second_view}>

                            <Text style={styles.heading_color}>
                                {Lang_chg.profile_txt[config.language]}
                            </Text>

                            {/* <View style={{ width: mobileW * 10 / 100, alignItems: 'flex-end' }}>
                                <Image style={styles.arrow_icon}
                                    source={localimag.right_arrow}>
                                </Image>
                            </View> */}
                        </View>
                    </TouchableOpacity>

                    {/* -----------My Wallet------------------- */}

                    <TouchableOpacity
                        activeOpacity={1}
                        // onPress={() => this.props.navigation.navigate('Videos')}
                        onPress={() => { this.props.navigation.navigate('Mywallet'), this.props.navigation.dispatch(DrawerActions.closeDrawer()) }}
                        style={[styles.contain, { marginTop: mobileH * 0.2 / 100 }]}>
                        <View style={{ width: mobileW * 9 / 100 }}>
                            <Image style={styles.contain_icon}
                                source={localimag.my_wallet}>
                            </Image>
                        </View>
                        <View style={styles.second_view}>

                            <Text style={styles.heading_color}>
                                {Lang_chg.myWallet_txt[config.language]}
                            </Text>

                            {/* <View style={{ width: mobileW * 10 / 100, alignItems: 'flex-end' }}>
                                <Image style={styles.arrow_icon}
                                    source={localimag.right_arrow}>
                                </Image>
                            </View> */}
                        </View>
                    </TouchableOpacity>


                    {/*===============================divider============================= */}

                    <View style={{ marginTop: mobileH * 2.4 / 100, height: 1, width: mobileW * 90 / 100, backgroundColor: Colors.divider_color }}></View>

                    {/* ===========Settings========== */}


                    <View style={{
                        marginLeft: mobileW * 5 / 100,
                        marginTop: mobileH * 1.5 / 100
                    }}>
                        <Text style={{
                            fontSize: mobileW * 5 / 100,
                            fontFamily: Font.FontMedium,
                            color: Colors.settings_color,
                            textAlign: config.language == 1 ? 'left' : 'left'
                        }}>{Lang_chg.Setting_txt[config.language]}</Text>
                    </View>


                    {/* -----------Contact Us------------------- */}

                    <TouchableOpacity
                        activeOpacity={1}
                        // onPress={() => this.props.navigation.navigate('Videos')}
                        onPress={() => { this.props.navigation.navigate('Contactus'), this.props.navigation.dispatch(DrawerActions.closeDrawer()) }}
                        style={[styles.contain, { marginTop: mobileH * 1.5 / 100 }]}>
                        <View style={{ width: mobileW * 9 / 100 }}>
                            <Image style={styles.contain_icon}
                                source={localimag.contact_us_icon}>
                            </Image>
                        </View>
                        <View style={styles.second_view}>

                            <Text style={styles.heading_color}>
                                {Lang_chg.Contactus[config.language]}
                            </Text>

                            {/* <View style={{ width: mobileW * 10 / 100, alignItems: 'flex-end' }}>
                                <Image style={styles.arrow_icon}
                                    source={localimag.right_arrow}>
                                </Image>
                            </View> */}
                        </View>
                    </TouchableOpacity>
                    {/* -----------Language------------------- */}

                    <TouchableOpacity
                        activeOpacity={1}
                        // onPress={() => this.props.navigation.navigate('Videos')}
                        onPress={() => { this.props.navigation.navigate('Language'), this.props.navigation.dispatch(DrawerActions.closeDrawer()) }}
                        style={[styles.contain, { marginTop: mobileH * 0.2 / 100 }]}>
                        <View style={{ width: mobileW * 9 / 100 }}>
                            <Image style={styles.contain_icon}
                                source={localimag.language2}>
                            </Image>
                        </View>
                        <View style={styles.second_view}>
                            <Text style={styles.heading_color}>
                                {Lang_chg.Language[config.language]}
                            </Text>
                        </View>
                    </TouchableOpacity>

                    {/* -----------Terms and Condition------------------- */}

                    <TouchableOpacity
                        activeOpacity={1}
                        // onPress={() => this.props.navigation.navigate('Videos')}
                        onPress={() => { this.TermsCondition(), this.props.navigation.dispatch(DrawerActions.closeDrawer()) }}
                        style={[styles.contain, { marginTop: mobileH * 0.2 / 100 }]}>
                        <View style={{ width: mobileW * 9 / 100 }}>
                            <Image style={styles.contain_icon}
                                source={localimag.terms_and_condition}>
                            </Image>
                        </View>
                        <View style={styles.second_view}>

                            <Text style={styles.heading_color}>
                                {Lang_chg.terms_txt[config.language]}
                            </Text>
                        </View>
                    </TouchableOpacity>

                    {/* -----------Privacy Policy------------------- */}

                    <TouchableOpacity
                        activeOpacity={1}
                        // onPress={() => this.props.navigation.navigate('Videos')}
                        onPress={() => { this.PrivacyPolicy(), this.props.navigation.dispatch(DrawerActions.closeDrawer()) }}
                        style={[styles.contain, { marginTop: mobileH * 0.2 / 100 }]}>
                        <View style={{ width: mobileW * 9 / 100 }}>
                            <Image style={styles.contain_icon}
                                source={localimag.privacy_policy}>
                            </Image>
                        </View>
                        <View style={styles.second_view}>

                            <Text style={styles.heading_color}>
                                {Lang_chg.privacy_policy_txt[config.language]}
                            </Text>
                        </View>
                    </TouchableOpacity>

                    {/* -----------About us------------------- */}

                    <TouchableOpacity
                        activeOpacity={1}
                        // onPress={() => this.props.navigation.navigate('Videos')}
                        onPress={() => { this.AboutUs(), this.props.navigation.dispatch(DrawerActions.closeDrawer()) }}
                        style={[styles.contain, { marginTop: mobileH * 0.2 / 100 }]}>
                        <View style={{ width: mobileW * 9 / 100 }}>
                            <Image style={styles.contain_icon}
                                source={localimag.about_us}>
                            </Image>
                        </View>
                        <View style={styles.second_view}>

                            <Text style={styles.heading_color}>
                                {Lang_chg.about_us_txt[config.language]}
                            </Text>

                            {/* <View style={{ width: mobileW * 10 / 100, alignItems: 'flex-end' }}>
                                <Image style={styles.arrow_icon}
                                    source={localimag.right_arrow}>
                                </Image>
                            </View> */}
                        </View>
                    </TouchableOpacity>

                    {/* -----------Rate app------------------- */}

                    <TouchableOpacity
                        activeOpacity={1}
                        // onPress={() => this.props.navigation.navigate('Videos')}
                        onPress={() => { this.rate_app() }}
                        style={[styles.contain, { marginTop: mobileH * 0.2 / 100 }]}>
                        <View style={{ width: mobileW * 9 / 100 }}>
                            <Image style={styles.contain_icon}
                                source={localimag.rate_app}>
                            </Image>
                        </View>
                        <View style={styles.second_view}>

                            <Text style={styles.heading_color}>
                                {Lang_chg.rate_app[config.language]}
                            </Text>

                            {/* <View style={{ width: mobileW * 10 / 100, alignItems: 'flex-end' }}>
                                <Image style={styles.arrow_icon}
                                    source={localimag.right_arrow}>
                                </Image>
                            </View> */}
                        </View>
                    </TouchableOpacity>
                    {/* -----------share app------------------- */}

                    <TouchableOpacity
                        activeOpacity={1}
                        // onPress={() => this.props.navigation.navigate('Videos')}
                        onPress={() => { this.shareappbtn() }}
                        style={[styles.contain, { marginTop: mobileH * 0.2 / 100 }]}>
                        <View style={{ width: mobileW * 9 / 100 }}>
                            <Image style={styles.contain_icon}
                                source={localimag.share_app}>
                            </Image>
                        </View>
                        <View style={styles.second_view}>

                            <Text style={styles.heading_color}>
                                {Lang_chg.share_app[config.language]}
                            </Text>

                            {/* <View style={{ width: mobileW * 10 / 100, alignItems: 'flex-end' }}>
                                <Image style={styles.arrow_icon}
                                    source={localimag.right_arrow}>
                                </Image>
                            </View> */}
                        </View>
                    </TouchableOpacity>
                    {/* -----------delete account------------------- */}

                    <TouchableOpacity
                        activeOpacity={1}
                        // onPress={() => this.props.navigation.navigate('Videos')}
                        onPress={() => {
                            this.delete_account()
                            // this.logoutbtn()
                        }}
                        style={[styles.contain, { marginTop: mobileH * 0.2 / 100 }]}>
                        <View style={{ width: mobileW * 9 / 100 }}>
                            <Image style={styles.contain_icon}
                                source={localimag.delete_account}>
                            </Image>
                        </View>
                        <View style={styles.second_view}>

                            <Text style={styles.heading_color}>
                                {Lang_chg.delete_account_txt[config.language]}
                            </Text>

                            {/* <View style={{ width: mobileW * 10 / 100, alignItems: 'flex-end' }}>
                                <Image style={styles.arrow_icon}
                                    source={localimag.right_arrow}>
                                </Image>
                            </View> */}
                        </View>
                    </TouchableOpacity>

                    {/* ===========Logout btn================= */}

                    <TouchableOpacity
                        activeOpacity={1}
                        // onPress={() => this.props.navigation.navigate('Videos')}
                        onPress={() => this.logoutbtn()}
                        style={{
                            marginTop: config.device_type == 'ios' ? mobileH * 1 / 100 : mobileH * 2.7/ 100,
                           
                            width: mobileW,
                            backgroundColor: 'red',
                            height: mobileH * 6 / 100,
                            flexDirection: 'row',
                            alignItems: 'center',
                            flex : 1
                        }}>

                        <View style={{ width: mobileW * 9 / 100, marginLeft: mobileW * 5 / 100 }}>
                            <Image style={styles.contain_icon}
                                source={localimag.logout_icon}>
                            </Image>
                        </View>
                        <View style={styles.second_view}>

                            <Text style={{ color: Colors.whiteColor, fontFamily: Font.FontMedium, fontSize: mobileW * 4 / 100 }}>
                                {Lang_chg.Logout_btn_txt[config.language]}
                            </Text>

                            {/* <View style={{ width: mobileW * 10 / 100, alignItems: 'flex-end' }}>
                                <Image style={styles.arrow_icon}
                                    source={localimag.right_arrow}>
                                </Image>
                            </View> */}
                        </View>
                    </TouchableOpacity>

                </KeyboardAwareScrollView>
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
    HDview_2:
    {
        width: mobileW * 20 / 100,
        marginLeft: mobileW * 3 / 100,
        marginTop: mobileH * 3 / 100,
        borderRadius: mobileW * 30 / 100,


    },

    contain:
    {
        width: mobileW * 80 / 100,
        paddingVertical: mobileH * 0.8/ 100,
        flexDirection: 'row',
        marginTop: mobileH * 2 / 100,
        alignItems: 'center',
        marginLeft: mobileW * 5 / 100,

    },
    contain_icon: {
        width: mobileW * 5 / 100,
        height: mobileW * 5 / 100,
    },
    arrow_icon: {
        width: mobileW * 4.5 / 100,
        height: mobileW * 4.5 / 100,
    },
    second_view: {
        alignItems: 'center',
        width: mobileW * 70 / 100, flexDirection: 'row', justifyContent: 'space-between'
    },
    heading_color: {
        fontSize: mobileW * 4 / 100, color: Colors.black_color, fontFamily: Font.FontMedium
    }


})
