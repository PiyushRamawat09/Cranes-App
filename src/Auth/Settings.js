import React, { Component } from 'react';
import { Text, BackHandler, SafeAreaView, StatusBar, KeyboardAvoidingView, Alert, View, StyleSheet, Keyboard, Dimensions, ImageBackground, TouchableOpacity, Image, Modal, FlatList, ScrollView, RadioButton, Button, TextInput, Linking } from 'react-native'
import { config, msgProvider, localStorage, apifuntion, msgText, msgTitle, consolepro, Lang_chg, Font, Colors, mobileH, mobileW, localimag } from '../Provider/utilslib/Utils';
import { Switch } from 'react-native-paper';
import Share from 'react-native-share'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
class Setting extends Component {
    constructor(props) {
        super(props)
        this.state = {
            user_id: 0,
            amount: 0,
            isSwitchOn: false,
            logoutModal: false,
            rateappurl: '',
            sharemsg: '',
            password_hide: false,
        }
    }

    // componentDidMount() {
    //     consolepro.consolelog('I am on settings page')
    //     this.getUserId()
    //     if(config.app_status==1){
    //         this.getContent()
    //     }
    // }
    // //-------------- function for get content arr--------------//
    // getContent = async () => {

    //     let url = config.baseURL + "get_all_content.php?user_id=1";
    //     consolepro.consolelog('url', url)
    //     apifuntion.getApi(url, 1).then((obj) => {
    //         consolepro.consolelog(obj)
    //         if (obj.success == 'true') {
    //             consolepro.consolelog('content_obj', obj);
    //             consolepro.consolelog('content_arr', obj.content_arr)
    //             consolepro.consolelog('rateappios', obj.content_arr[5].content)
    //             consolepro.consolelog('rateappandroid', obj.content_arr[4].content)
    //             consolepro.consolelog('sharemsg', obj.content_arr[6].content)
    //             var rateappurl = '';
    //             content_arr = obj.content_arr;
    //             if (config.device_type == 'ios') {
    //                 rateappurl = obj.content_arr[5].content;
    //             }
    //             if (config.device_type == 'android') {
    //                 rateappurl = obj.content_arr[4].content;
    //             }
    //             consolepro.consolelog('sharemsg', obj.content_arr[6].content)
    //             this.setState({ sharemsg: obj.content_arr[6].content })
    //             consolepro.consolelog('rateapp', rateappurl)
    //             this.setState({ rateappurl: rateappurl });
    //         } else {
    //             msgProvider.alert(msgTitle.information[config.language], obj.msg[config.language], false);
    //             return false;
    //         }
    //     }).catch((error) => {
    //         consolepro.consolelog("-------- error ------- " + error);
    //         msgProvider.alert(msgTitle.internet[config.language], msgText.networkconnection[config.language], false);
    //     })
    // }

    // //-------------------------get user details-------------------
    // getUserId = async () => {
    //     let result = await localStorage.getItemObject('user_arr');
    //     consolepro.consolelog('result', result);
    //     if (result != null) {
    //         let user_id_get = 0;
    //         if (result != null) {
    //             user_id_get = result.user_id
    //             if (result.notification_status == 0) {
    //                 this.setState({ isSwitchOn: false })
    //             }
    //             else {
    //                 this.setState({ isSwitchOn: true })
    //             }
    //             consolepro.consolelog('login_type', result.login_type)
    //             if (result.login_type == 'app') {

    //                 this.setState({ password_hide: false })
    //             }
    //             else {
    //                 this.setState({ password_hide: true })
    //             }
    //         }
    //         this.setState({
    //             user_id: user_id_get,
    //         })
    //     }
    // }

    // //--------rate us ------------------==
    // rate_app = () => {
    //     consolepro.consolelog('I am in rate app ')
    //     if(config.app_status==1){
    //         Linking.openURL(this.state.rateappurl).catch(err =>
    //             alert('Please check for the Google Play Store')
    //         );
    //     }
    // }
    // //------------------function for share app message-------------------
    // shareappbtn = () => {
    //     console.log(this.state.sharemsg)
    //     if(config.app_status==1){
    //     let shareOptions = {
    //         message: this.state.sharemsg,
    //         failOnCancel: false,
    //     };
    //     Share.open(shareOptions)
    // }
    // }
    // //--------------------------- function for notification on/off=-----------

    // //--------------------------- function for notification on/off=-----------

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
    // //------delete account-----------//
    // delete_account = () => {
    //     consolepro.consolelog('I am in delete account....')
    //     Alert.alert(
    //         Lang_chg.delete_account_txt[config.language],
    //         Lang_chg.are_you_sure_delete_txt[config.language],
    //         [
    //             {
    //                 text: Lang_chg.no_txt[config.language],
    //             },
    //             {
    //                 text: Lang_chg.yes_txt[config.language],
    //                 onPress: () => this.props.navigation.navigate('DeleteAccount'),
    //             },
    //         ],
    //         { cancelable: false },
    //     );
    // }

    // //--------for logout ---------//
    // logoutbtn = () => {

    //     Alert.alert(Lang_chg.Logout_txt[config.language], Lang_chg.are_you_logout[config.language], [
    //         {
    //             text: Lang_chg.no_txt[config.language],
    //             onPress: () => { consolepro.consolelog('nothing') },
    //         },
    //         { text: Lang_chg.yes_txt[config.language], onPress: () => config.AppLogout(this.props.navigation) }
    //     ], { cancelable: false });
    // }


    // //----for terms and condition
    // TermsCondition = () => {
    //     consolepro.consolelog('iam terms')
    //     this.props.navigation.navigate('Contentpage', { pagename: Lang_chg.terms_and_condition_txt[config.language], contentpage: 2, user_type: 1 })
    // }

    // //----for PrivacyPolicy
    // PrivacyPolicy = () => {
    //     consolepro.consolelog('iam privacy')
    //     this.props.navigation.navigate('Contentpage', { pagename: Lang_chg.privacy_policy_txt[config.language], contentpage: 1, user_type: 1 })
    // }

    // //----for AboutUs
    // AboutUs = () => {
    //     consolepro.consolelog('iam aboutus')
    //     this.props.navigation.navigate('Contentpage', { pagename: Lang_chg.about_us_txt[config.language], contentpage: 0, user_type: 1 })
    // }


    render() {


        return (

            <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
                <SafeAreaView style={{ flex: 1 }}>
                    <StatusBar barStyle={'dark-content'}
                        hidden={false}
                        backgroundColor={Colors.whiteColor}
                        networkActivityIndicatorVisible={true} />


                    {/* Back Button */}

                    <View style={{ borderBottomWidth: 1, borderBottomColor: Colors.border_color, flexDirection: 'row', width: mobileW, justifyContent: 'center', height: mobileH * 8.5 / 100, alignSelf: 'center', alignItems: 'center' }}>
                        {/* <TouchableOpacity
                            style={{ width: mobileW * 15 / 100, alignItems: 'center', }}
                            onPress={() => this.props.navigation.goBack()}
                        >

                            <Image resizeMode='contain' style={{ width: mobileW * 5 / 100, height: mobileW * 5 / 100, }}
                                source={localimag.backArrowBlack}></Image>


                        </TouchableOpacity> */}
                        <View style={{ width: mobileW * 85 / 100 }}>
                            <Text style={{
                                fontSize: mobileW * 5 / 100,
                                color: Colors.black_color,
                                fontFamily: Font.FontBold
                            }}>{Lang_chg.profileTxt[config.language]}</Text>
                        </View>

                    </View>


                 
                        <View style={{ flex: 1 }}>

                            {/* profile view */}

                            <View style={{ borderBottomWidth: 2.5, borderBottomColor: Colors.border_color, flexDirection: 'row', width: mobileW, justifyContent: 'center', paddingVertical: mobileH * 4 / 100,  alignItems: 'center' }}>

                                <View style={{ width: mobileW * 20 / 100, justifyContent: 'center', }}>
                                    <Image source={localimag.userImage } style={{ height: mobileW * 18 / 100, width: mobileW * 18 / 100, borderRadius: mobileW * 4 / 100 }}></Image>
                                    </View>

                                    <View style={{ width : mobileW * 70/100, justifyContent: 'center' }}>
                                        <View style = {{flexDirection : 'row'}}>
                                    <Text style={{ fontSize: mobileW * 4 / 100, color: Colors.black_color, fontFamily: Font.FontSemiBold, marginLeft: mobileW * 3 / 100 }}>{Lang_chg.Avinash[config.language]}</Text>
                                    <TouchableOpacity style = {{flexDirection : 'row', alignItems : 'center', justifyContent : 'center',marginLeft : mobileW * 15/100}} activeOpacity={ 0.7}>
                                    <Text style = {{fontSize : mobileW * 3.2/100, color : Colors.redColor,textDecorationLine : 'underline'}}>{Lang_chg.editProfileTxt[config.language]}</Text>
                                    </TouchableOpacity>
                                    </View>
                                    <Text style={{ fontSize: mobileW * 3.5 / 100, color: Colors.avinsahmail, fontFamily: Font.FontRegular, marginLeft: mobileW * 3 / 100, marginTop : mobileW*0.5/100 }}>{Lang_chg.avinashMail[config.language]}</Text>
                                    
                                        <Text style={{ fontSize: mobileW * 3 / 100, color: Colors.avinsahmail, fontFamily: Font.FontRegular, marginLeft: mobileW * 3 / 100 }}>{Lang_chg.mayankNoTxt[config.language]}</Text>
                             
                                </View>

                                
</View>


{/* Change Password */}
<KeyboardAwareScrollView contentContainerStyle={{ paddingBottom: mobileW * 20 / 100 }} >

<TouchableOpacity activeOpacity={0.7} onPress={() => this.props.navigation.navigate('CreatePassword')} style={{ borderBottomWidth: 0.5, borderBottomColor: Colors.settingsDividerColor, flexDirection: 'row', width: mobileW, justifyContent: 'center', paddingVertical: mobileH * 1.5 / 100, alignItems: 'center' }}>

    <View style = {{width : mobileW * 9/100,}}>
                        <Image source={localimag.lock} style = {styles.icon}></Image>
    </View>

    <View style = {{width : mobileW * 77/100}}>
    <Text style = {styles.containerTxt}>{Lang_chg.changepassword_txt[config.language]}</Text>
    </View>

    <View style = {{width : mobileW * 5/100}}>
    <Image source={localimag.back} style = {styles.back}></Image>
    </View>

   </TouchableOpacity>

{/* Contact US */}



    <TouchableOpacity activeOpacity={0.7} onPress={() => this.props.navigation.navigate('Contactus')} style={{ borderBottomWidth: 0.5, borderBottomColor: Colors.settingsDividerColor, flexDirection: 'row', width: mobileW, justifyContent: 'center', paddingVertical: mobileH * 1.5 / 100, alignItems: 'center' }}>

    <View style = {{width : mobileW * 9/100,}}>
                        <Image source={localimag.contact} style = {styles.icon}></Image>
    </View>

    <View style = {{width : mobileW * 77/100}}>
    <Text style = {styles.containerTxt}>{Lang_chg.Contactus[config.language]}</Text>
    </View>

    <View style = {{width : mobileW * 5/100}}>
    <Image source={localimag.back} style = {styles.back}></Image>
    </View>
    </TouchableOpacity>
    

{/* Location */}

<View style={{ borderBottomWidth: 0.5, borderBottomColor: Colors.settingsDividerColor, flexDirection: 'row', width: mobileW, justifyContent: 'center', paddingVertical: mobileH * 1.5 / 100, alignItems: 'center' }}>

    <View style = {{width : mobileW * 9/100,}}>
                        <Image source={localimag.locatiopRed} style = {styles.icon}></Image>
    </View>

    <View style = {{width : mobileW * 77/100}}>
    <Text style = {styles.containerTxt}>{Lang_chg.manageAddressTxt[config.language]}</Text>
    </View>

    <View style = {{width : mobileW * 5/100}}>
    <Image source={localimag.back} style = {styles.back}></Image>
    </View>

    </View>

{/* My Rating */}

<TouchableOpacity activeOpacity={0.7} onPress={() => this.props.navigation.navigate('myRating')} style={{ borderBottomWidth: 0.5, borderBottomColor: Colors.settingsDividerColor, flexDirection: 'row', width: mobileW, justifyContent: 'center', paddingVertical: mobileH * 1.5 / 100, alignItems: 'center' }}>

    <View style = {{width : mobileW * 9/100,}}>
                        <Image source={localimag.starImg} style = {styles.icon}></Image>
    </View>

    <View style = {{width : mobileW * 77/100}}>
    <Text style = {styles.containerTxt}>{Lang_chg.myRatingsTxt[config.language]}</Text>
    </View>

    <View style = {{width : mobileW * 5/100}}>
    <Image source={localimag.back} style = {styles.back}></Image>
    </View>

  </TouchableOpacity>

{/* FAQ's */}

<View style={{ borderBottomWidth: 0.5, borderBottomColor: Colors.settingsDividerColor, flexDirection: 'row', width: mobileW, justifyContent: 'center', paddingVertical: mobileH * 1.5 / 100, alignItems: 'center' }}>

    <View style = {{width : mobileW * 9/100,}}>
                        <Image source={localimag.faqImg} style = {styles.icon}></Image>
    </View>

    <View style = {{width : mobileW * 77/100}}>
    <Text style = {styles.containerTxt}>{Lang_chg.faqTxt[config.language]}</Text>
    </View>

    <View style = {{width : mobileW * 5/100}}>
    <Image source={localimag.back} style = {styles.back}></Image>
    </View>

    </View>

{/* About Us */}

<View style={{ borderBottomWidth: 0.5, borderBottomColor: Colors.settingsDividerColor, flexDirection: 'row', width: mobileW, justifyContent: 'center', paddingVertical: mobileH * 1.5 / 100, alignItems: 'center' }}>

    <View style = {{width : mobileW * 9/100,}}>
                        <Image source={localimag.terms} style = {styles.icon}></Image>
    </View>

    <View style = {{width : mobileW * 77/100}}>
    <Text style = {styles.containerTxt}>{Lang_chg.about_us_txt[config.language]}</Text>
    </View>

    <View style = {{width : mobileW * 5/100}}>
    <Image source={localimag.back} style = {styles.back}></Image>
    </View>

    </View>

{/* terms and condition */}

<View style={{ borderBottomWidth: 0.5, borderBottomColor: Colors.settingsDividerColor, flexDirection: 'row', width: mobileW, justifyContent: 'center', paddingVertical: mobileH * 1.5 / 100, alignItems: 'center' }}>

    <View style = {{width : mobileW * 9/100,}}>
                        <Image source={localimag.about} style = {styles.icon}></Image>
    </View>

    <View style = {{width : mobileW * 77/100}}>
    <Text style = {styles.containerTxt}>{Lang_chg.termsConditionTxt[config.language]}</Text>
    </View>

    <View style = {{width : mobileW * 5/100}}>
    <Image source={localimag.back} style = {styles.back}></Image>
    </View>

    </View>

{/* privacy and policy */}

<View style={{ borderBottomWidth: 0.5, borderBottomColor: Colors.settingsDividerColor, flexDirection: 'row', width: mobileW, justifyContent: 'center', paddingVertical: mobileH * 1.5 / 100, alignItems: 'center' }}>

    <View style = {{width : mobileW * 9/100,}}>
                        <Image source={localimag.privacy} style = {styles.icon}></Image>
    </View>

    <View style = {{width : mobileW * 77/100}}>
    <Text style = {styles.containerTxt}>{Lang_chg.privacy_policy_txt[config.language]}</Text>
    </View>

    <View style = {{width : mobileW * 5/100}}>
    <Image source={localimag.back} style = {styles.back}></Image>
    </View>

    </View>

{/* Rate App */}

<View style={{ borderBottomWidth: 0.5, borderBottomColor: Colors.settingsDividerColor, flexDirection: 'row', width: mobileW, justifyContent: 'center', paddingVertical: mobileH * 1.5 / 100, alignItems: 'center' }}>

    <View style = {{width : mobileW * 9/100,}}>
                        <Image source={localimag.rateApp} style = {styles.icon}></Image>
    </View>

    <View style = {{width : mobileW * 77/100}}>
    <Text style = {styles.containerTxt}>{Lang_chg.rate_app[config.language]}</Text>
    </View>

    <View style = {{width : mobileW * 5/100}}>
    <Image source={localimag.back} style = {styles.back}></Image>
    </View>

    </View>

{/* Share App */}

<View style={{ borderBottomWidth: 0.5, borderBottomColor: Colors.settingsDividerColor, flexDirection: 'row', width: mobileW, justifyContent: 'center', paddingVertical: mobileH * 1.5 / 100, alignItems: 'center' }}>

    <View style = {{width : mobileW * 9/100,}}>
                        <Image source={localimag.shareRed} style = {styles.icon}></Image>
    </View>

    <View style = {{width : mobileW * 77/100}}>
    <Text style = {styles.containerTxt}>{Lang_chg.share_app[config.language]}</Text>
    </View>

    <View style = {{width : mobileW * 5/100}}>
    <Image source={localimag.back} style = {styles.back}></Image>
    </View>

    </View>

{/* Delete Account */}

<View style={{ borderBottomWidth: 0.5, borderBottomColor: Colors.settingsDividerColor, flexDirection: 'row', width: mobileW, justifyContent: 'center', paddingVertical: mobileH * 1.5 / 100, alignItems: 'center' }}>

    <View style = {{width : mobileW * 9/100,}}>
                        <Image source={localimag.delete} style = {styles.icon}></Image>
    </View>

    <View style = {{width : mobileW * 77/100}}>
    <Text style = {styles.containerTxt}>{Lang_chg.delete_acc_txt[config.language]}</Text>
    </View>

    <View style = {{width : mobileW * 5/100}}>
    <Image source={localimag.back} style = {styles.back}></Image>
    </View>

    </View>

{/* Logout */}

<View style={{ borderBottomWidth: 0.5, borderBottomColor: Colors.settingsDividerColor, flexDirection: 'row', width: mobileW, justifyContent: 'center', paddingVertical: mobileH * 1.5 / 100, alignItems: 'center' }}>

    <View style = {{width : mobileW * 9/100,}}>
                        <Image source={localimag.logout} style = {styles.icon}></Image>
    </View>

    <View style = {{width : mobileW * 77/100}}>
    <Text style = {styles.containerTxt}>{Lang_chg.Logout_txt[config.language]}</Text>
    </View>

    <View style = {{width : mobileW * 5/100}}>
    <Image source={localimag.back} style = {styles.back}></Image>
    </View>
   
  
    </View>
    </KeyboardAwareScrollView>
                            </View>
                  



</SafeAreaView>


            

            </View>


        )
    }
} export default Setting

const styles = StyleSheet.create({
    container:
    {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.back_color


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
    setting_icons:
    {
        height: mobileH * 6 / 100,
        width: mobileW * 10.5 / 100,
        borderRadius: 10,
        backgroundColor: Colors.theme_color,
        alignItems: 'center',
        justifyContent: 'center'
    },
    setting_view:
    {
        flexDirection: 'row',
        height: mobileH * 8 / 100,
        justifyContent: 'space-between',
        width: mobileW * 90 / 100,
        alignItems: 'center'
    },

    icon : {
        height : mobileW * 5/100,
        width : mobileW * 5/100
    }, 

    containerTxt : {
        fontSize : mobileW * 4/100,
        color : Colors.black_color,
        fontFamily : Font.FontRegular
    }, 
    back : {
        height : mobileW * 3/100,
        width : mobileW * 3/100
    }
})

