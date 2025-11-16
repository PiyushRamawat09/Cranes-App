import React, { Component } from 'react';
import { Text, BackHandler, SafeAreaView, StatusBar, KeyboardAvoidingView, Alert, View, StyleSheet, Keyboard, Dimensions, ImageBackground, TouchableOpacity, Image, Modal, FlatList, ScrollView, RadioButton, Button, TextInput } from 'react-native'
import { config, msgProvider, localStorage, apifuntion, msgText, msgTitle, consolepro, Lang_chg, Font, Colors, mobileH, mobileW, localimag } from '../Provider/utilslib/Utils';
import Entypo from 'react-native-vector-icons/Entypo'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import LinearGradient from 'react-native-linear-gradient';
import { DrawerActions } from '@react-navigation/native';
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

class DeleteAccount extends Component {

  constructor(props) {

    super(props)

    this.state = {
      message: '',
      user_id: '',
      reason: ''
    }
  }
  componentDidMount() {
    consolepro.consolelog('iamdelete account')
  }
  //-----------------------------function for submit report-------------

  submit_btn = async () => {
    if (config.app_status == 0) {
      this.props.navigation.navigate('Login')
      return false
    } else {
      let { reason } = this.state;
      let user_arr = await localStorage.getItemObject('user_arr')
      let langCode = await localStorage.getItemString('languageCode')
      var language = await localStorage.getItemObject('language');
      var languagecathc = await localStorage.getItemObject('languagecathc');
      var languagesetenglish = await localStorage.getItemObject('languagesetenglish');
      consolepro.consolelog('user_arr', user_arr);

      consolepro.consolelog({ reason })
      //-----------------------message--------------
      if (reason.trim().length <= 0) {
        msgProvider.toast(msgText.emptyDeleteReasonMessage[config.language], 'center')
        return false
      }
      // if (reason.trim().length <= 2) {
      //   msgProvider.toast(msgText.enterMinimumThree[config.language], 'center')
      //   return false
      // }
      //-------------------api calling--------------

      let url = config.baseURL + "Delete_account.php";
      let userId = user_arr.user_id;
      var data = new FormData();
      data.append('user_id', userId)
      data.append('reason', reason.trim())
      consolepro.consolelog('data', data)

      apifuntion.postApi(url, data, 0).then((obj) => {
        consolepro.consolelog('res_arr', obj)

        if (obj.success == 'true') {

          localStorage.clear();

          localStorage.setItemObject('language', language)
          localStorage.setItemObject('languagecathc', languagecathc)
          localStorage.setItemObject('languagesetenglish', languagesetenglish)

          localStorage.setItemString('languageCode', langCode)

          consolepro.consolelog('langcode', langCode)

          setTimeout(() => {
            msgProvider.toast(obj.msg[config.language], 'center');
          }, 300);
          this.props.navigation.navigate('Login')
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
            }}>{Lang_chg.delete_acc_txt[config.language]}</Text>
          </View>
        </View>
        {/* ===================header end=========== */}
        <KeyboardAwareScrollView showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false} contentContainerStyle={{ width: mobileW, }}
          keyboardShouldPersistTaps='handled'>

          <View style={{
            width: mobileW * 88 / 100,
            alignSelf: 'center',
            marginTop: mobileH * 2 / 100
          }}>
            <Text style={{
              fontSize: mobileW * 4 / 100,
              fontFamily: Font.FontSemiBold,
              color: Colors.placeholderColor_3,
              textAlign: config.language == 1 ? 'left' : 'left'
            }}>{Lang_chg.reason_txt[config.language]}</Text>
          </View>

          <View style={{
            width: mobileW * 90 / 100,
            marginTop: mobileH * 2 / 100,
            borderRadius: 30,
            borderColor: "#ebebeb",
            borderWidth: mobileW * 0.3 / 100,
            backgroundColor: Colors.Otp_backgroundColor,
            alignSelf: 'center'
          }}>



            <TextInput style={{

              fontFamily: Font.FontMedium, width: mobileW * 85 / 100, fontSize: mobileW * 4 / 100,
              marginLeft: config.device_type == 'ios' ? mobileW * 3 / 100 : mobileW * 2.4 / 100, color: Colors.black_color,

              height: 150,
              textAlignVertical: 'top',
              marginTop: config.device_type == 'ios' ? mobileH * 1.5 / 100 : mobileH * 1 / 100,
              textAlign: config.textalign
            }}
              multiline={true}
              maxLength={250}
              placeholderTextColor={Colors.placeholderColor_3}
              placeholder={Lang_chg.enterReason[config.language]}
              keyboardType='default'
              returnKeyLabel='done'
              returnKeyType='done'
              ref={(input) => { this.mobilefield = input; }}
              onSubmitEditing={() => { Keyboard.dismiss() }}
              onFocus={() => { this.setState({ errorno: 0, activeinput: 1 }) }}
              onChangeText={(txt) => { this.setState({ reason: txt }) }}
              value={this.state.reason}
            />
          </View>

          {/* -------- Button-------- */}

          <TouchableOpacity
            onPress={() => this.submit_btn()}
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
              }}>{Lang_chg.submit_txt[config.language]}</Text>
            </LinearGradient>
          </TouchableOpacity>

        </KeyboardAwareScrollView>

      </SafeAreaView>


    )
  }
} export default DeleteAccount

const styles = StyleSheet.create({
  container:
  {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.white_color
  },


})

