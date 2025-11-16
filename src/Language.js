import React, { Component } from 'react';
import { Text, BackHandler, SafeAreaView, StatusBar, KeyboardAvoidingView, Alert, View, StyleSheet, Keyboard, Dimensions, ImageBackground, TouchableOpacity, Image, Modal, FlatList, ScrollView, RadioButton, Button, TextInput } from 'react-native'
import { config, msgProvider, localStorage, apifuntion, msgText, msgTitle, consolepro, Lang_chg, Font, Colors, mobileH, mobileW, localimag } from './Provider/utilslib/Utils';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { DrawerActions } from '@react-navigation/native';

export default class Language extends Component {
    constructor(props) {
        super(props)
        this.state = {
            company_arr: [
                { id: 1, name: "English", status: true },
                { id: 2, name: "Arabic", status: false },
            ],

            status_1: true,
            status_2: false
        }
    }

    async componentDidMount() {

        langCode = await localStorage.getItemString('languageCode')

        if (langCode == null) {
            this.setCode()
        }


        consolepro.consolelog('Language code', langCode)
    }
    // --------------- Company ----------------
    setCode() {
        let data = this.state.company_arr
        for (var i = 0; i < data.length; i++) {

            data[i].status = false
        }


        if (langCode == 'en') {
            data[0].status = true
        } else {
            data[1].status = true
        }

        this.setState({
            company_arr: data
        })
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

    // ======Function for setting language ID=========

    ChangeLanguageId = async (index) => {

        var user_arr = await localStorage.getItemObject('user_arr');
        var user_id = user_arr.user_id

        consolepro.consolelog("user Id...", user_id);

        let url = config.baseURL + "change_language.php";

        var data = new FormData();

        data.append("user_id", user_id)
        data.append("language_id", index)

        consolepro.consolelog('data', data)
        consolepro.consolelog('url', url)

        apifuntion.postApi(url, data, 1).then((obj) => {
            consolepro.consolelog('user_arr', obj)

            if (obj.success == 'true') {

                this.SetLanguage(index)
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

                <View style={{ width: mobileW, backgroundColor: Colors.theme_color, alignItems: 'center' }}>
                    <View style={{ backgroundColor: Colors.theme_color, height: mobileH * 8 / 100, flexDirection: 'row', alignItems: 'center', width: mobileW * 92 / 100, justifyContent: 'space-between' }}>
                        <TouchableOpacity
                            onPress={() =>{ this.props.navigation.goBack()
                             
                            }}
                            activeOpacity={0.7}
                            style={{ width: mobileW * 15 / 100 }}>
                            <Image resizeMode='contain' style={{ width: mobileW * 4.5 / 100, height: mobileW * 4.5 / 100, transform: [config.language == 1 ? { scaleX: -1, } : { scaleX: 1, },], }}
                                source={localimag.back1}></Image>
                        </TouchableOpacity>
                        <View style={{ width: mobileW * 60 / 100, alignItems: 'center', alignSelf: 'center', }}>
                            <Text style={{ fontSize: mobileW * 5 / 100, fontFamily: Font.FontMedium, color: Colors.white_color }}>
                                {Lang_chg.Language[config.language]}</Text></View>
                        <TouchableOpacity
                            style={{ width: mobileW * 15 / 100, alignItems: 'center', justifyContent: 'center', }} >
                        </TouchableOpacity>
                    </View>
                </View>

                {/* ========================header end =============== */}
                <KeyboardAwareScrollView showsVerticalScrollIndicator={false}

                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ width: mobileW, alignItems: 'center', paddingBottom: mobileH * 15 / 100 }}
                    keyboardShouldPersistTaps='handled'>
                  

                    <TouchableOpacity
                        onPress={() =>
                            {
                                langCode != 'en' ? this.ChangeLanguageId(0) : null
                               
                            }
                          
                            }
                        style={{
                            marginVertical: mobileH * 1 / 100,
                            width: mobileW * 92 / 100,
                            alignSelf: 'center',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            flexDirection: 'row',
                            borderBottomWidth: mobileW * 0.1 / 100,
                            paddingBottom: mobileH * 1 / 100,
                            color: Colors.black_color,
                            marginTop: mobileH * 2 / 100
                        }} >

                        <Text style={{
                            fontFamily: Font.FontMedium,
                            fontSize: mobileW * 3.5 / 100,
                            color: Colors.black_color
                        }} >{Lang_chg.English[config.language]}</Text>

                        {langCode == 'en' &&
                            <Image style={{
                                marginRight: mobileW * 5 / 100,
                                height: mobileW * 4 / 100,
                                width: mobileW * 4 / 100,
                            }} source={localimag.check2} ></Image>}
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => {
                            langCode != 'ar' ?  this.ChangeLanguageId(1) : null
                           
                         }}
                        style={{
                            marginVertical: mobileH * 1 / 100,
                            width: mobileW * 92 / 100,
                            alignSelf: 'center',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            flexDirection: 'row',
                            borderBottomWidth: mobileW * 0.1 / 100,
                            paddingBottom: mobileH * 1 / 100,
                            color: Colors.black_color,
                            marginTop: mobileH * 2 / 100
                        }} >

                        <Text style={{
                            fontFamily: Font.FontMedium,
                            fontSize: mobileW * 3.5 / 100,
                            color: Colors.black_color
                        }} >{Lang_chg.Arabic[config.language]}</Text>

                        {langCode == 'ar' &&
                            <Image style={{
                                marginRight: mobileW * 5 / 100,
                                height: mobileW * 4 / 100,
                                width: mobileW * 4 / 100,
                            }} source={localimag.check2} ></Image>}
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
})