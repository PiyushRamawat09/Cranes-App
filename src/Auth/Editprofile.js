import React, {Component} from 'react';
import {
  Text,
  BackHandler,
  SafeAreaView,
  StatusBar,
  KeyboardAvoidingView,
  Alert,
  View,
  StyleSheet,
  Keyboard,
  Dimensions,
  ImageBackground,
  TouchableOpacity,
  Image,
  Modal,
  FlatList,
  ScrollView,
  RadioButton,
  Button,
  TextInput,
} from 'react-native';
import {
  config,
  msgProvider,
  localStorage,
  apifuntion,
  msgText,
  msgTitle,
  consolepro,
  Lang_chg,
  Font,
  Colors,
  mobileH,
  mobileW,
  mediaprovider,
  Cameragallery,
  localimag,
} from '../Provider/utilslib/Utils';
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

class Editprofile extends Component {
  constructor(props) {
    super(props);
    this.state = {
      number: '',
      btn: true,
      securetext: true,
      remember_me: false,
      pagename: 'Edit Profile',
      isSwitchOn: false,
      firstname: '',
      lastname: '',
      name: '',
      profile_img: '',
      mediamodal: false,
      imagestatus: false,
      email: '',
      image: '',
    };
  }

  componentDidMount() {
    consolepro.consolelog('I am on Setting page');
    this.focusListener = this.props.navigation.addListener('focus', () => {
      this.setUserProfile();
    });

    this.setUserProfile();
  }

  componentWillUnmount() {}

  Camerapopen = async () => {
    mediaprovider
      .launchCamera(false)
      .then(res => {
        console.log('camerares', res);
        this.setState({
          mediamodal: false,
          imagestatus: true,
          image: res.path,
        });
      })
      .catch(error => {
        this.setState({mediamodal: false});
        consolepro.consolelog('error', error);
        if (config.device_type == 'ios') {
          if (error == 'Error: User did not grant camera permission.') {
            consolepro.consolelog('i am here ');
            setTimeout(() => {
              this.open_settings();
            }, 1000);
          }
        } else {
          if (error == 'Error: Required permission missing') {
            this.open_settings();
          }
        }
      });
  };

  Galleryopen = () => {
    mediaprovider
      .launchGellery(false)
      .then(res => {
        console.log('camerares', res);
        this.setState({
          mediamodal: false,
          imagestatus: true,
          image: res.path,
        });
      })
      .catch(error => {
        this.setState({mediamodal: false});
        consolepro.consolelog('error', error);
        if (config.device_type == 'ios') {
          if (
            error ==
            'Error: Cannot access images. Please allow access if you want to be able to select images.'
          ) {
            consolepro.consolelog('i am here ');
            setTimeout(() => {
              this.open_settings();
            }, 1000);
          }
        } else {
          if (error == 'Error: Required permission missing') {
            this.open_settings();
          }
        }
      });
  };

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

  //-------------------------get user details-------------------
  setUserProfile = async () => {
    var result = await localStorage.getItemObject('user_arr');
    console.log('result', result);

    if (result != null) {
      this.setState({
        name: result.name,
        // image: config.img_url + result.image,
        number: result.mobile,
      });

      if (result.image != '') {
        this.setState({
          image: config.img_url + result.image,
        });
      } else {
        this.setState({
          image: '',
        });
      }
    }
    consolepro.consolelog('name...', this.state.name);
    consolepro.consolelog('Image ...', this.state.image);
    consolepro.consolelog('mobile ...', this.state.number);
  };

  EditProfile = async () => {
    if (config.app_status == 0) {
      this.props.navigation.navigate('MyProfile');
      return false;
    } else {
      Keyboard.dismiss();
      let user_arr = await localStorage.getItemObject('user_arr');

      // ==========Validation==============

      let {name, image} = this.state;

      if (name.trim().length <= 0) {
        msgProvider.toast(msgText.emptyName[config.language], 'center');
        return false;
      }
      // if (name.trim().length <= 2) {
      //     msgProvider.toast(msgText.nameMinLength[config.language], 'center');
      //     return false;
      // }

      let url = config.baseURL + 'edit_profile_user.php';
      var data = new FormData();
      data.append('user_id', user_arr.user_id);
      data.append('name', name);

      {
        this.state.image != '' &&
          data.append('image', {
            uri: image,
            type: 'image/jpg', // or photo.type
            name: 'image.jpg',
          });
      }

      consolepro.consolelog('data', data);
      consolepro.consolelog('Token...', global.token_Key);
      apifuntion
        .postApi(url, data, 0)
        .then(obj => {
          consolepro.consolelog('Profile', obj);
          if (obj.success == 'true') {
            var user_arr = obj.user_details;
            localStorage.setItemObject('user_arr', user_arr);
            this.props.navigation.navigate('MyProfile');

            setTimeout(() => {
              msgProvider.toast(
                msgText.profileUpdatedSuccessfully[config.language],
                'center',
              );
              return false;
            }, 300);

            // msgProvider.toast(msgText.profileUpdatedSuccessfully[config.language], 'center');
          } else {
            if (obj.active_status == 0) {
              config.checkUserDeactivate(this.props.navigation);
              return false;
            }
            // setTimeout(() => {
            //     msgProvider.alert(msgTitle.information[config.language], obj.msg[config.language], false);
            //     return false;
            // }, 300);
          }
        })
        .catch(error => {
          consolepro.consolelog('-------- error ------- ' + error);
        });
    }
  };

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
        {/* ========================for header============= */}
        <View
          style={{
            width: mobileW,
            backgroundColor: Colors.header_color,
            alignItems: 'center',
          }}>
          <View
            style={{
              backgroundColor: Colors.header_color,
              height: (mobileH * 8) / 100,
              flexDirection: 'row',
              alignItems: 'center',
              width: (mobileW * 92) / 100,
              justifyContent: 'space-between',
            }}>
            <TouchableOpacity
              onPress={() => this.props.navigation.goBack()}
              activeOpacity={1}
              style={{width: (mobileW * 15) / 100}}>
              <Image
                resizeMode="contain"
                style={{
                  width: (mobileW * 4.5) / 100,
                  height: (mobileW * 4.5) / 100,
                  transform: [
                    config.language == 1 ? {scaleX: -1} : {scaleX: 1},
                  ],
                }}
                source={localimag.header_back}></Image>
            </TouchableOpacity>
            <View
              style={{
                width: (mobileW * 60) / 100,
                alignItems: 'center',
                alignSelf: 'center',
              }}>
              <Text
                style={{
                  fontSize: (mobileW * 5) / 100,
                  fontFamily: Font.FontMedium,
                  color: Colors.white_color,
                }}>
                {Lang_chg.Edit_Profile_text[config.language]}
              </Text>
            </View>
            <TouchableOpacity
              style={{
                width: (mobileW * 15) / 100,
                alignItems: 'center',
                justifyContent: 'center',
              }}></TouchableOpacity>
          </View>
        </View>
        {/* ===============================for header end======================= */}
        <KeyboardAwareScrollView
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            width: mobileW,
            paddingBottom: (mobileH * 5) / 100,
          }}
          keyboardShouldPersistTaps="handled">
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() =>
              this.setState({
                mediamodal: true,
              })
            }
            style={{
              width:
                config.device_type == 'ios'
                  ? (mobileW * 31) / 100
                  : (mobileW * 28) / 100,
              alignSelf: 'center',
              alignItems: 'center',
              marginTop: (mobileH * 6.5) / 100,
            }}>
            <Image
              source={
                this.state.image != ''
                  ? {uri: this.state.image}
                  : localimag.userplaceholder
              }
              resizeMode="cover"
              style={{
                width: (mobileW * 28) / 100,
                height: (mobileW * 28) / 100,
                borderRadius: (mobileW * 50) / 100,
              }}
            />
            <Text
              style={{
                fontSize: (mobileW * 3.3) / 100,
                fontFamily: Font.FontSemiBold,
                color: Colors.header_color,
                marginTop: (mobileH * 1.5) / 100,
              }}>
              {Lang_chg.Change_Profile_text[config.language]}
            </Text>
          </TouchableOpacity>
          {/* ===========================for name ======================== */}
          <View
            style={{width: mobileW, alignItems: 'center', alignSelf: 'center'}}>
            <View
              style={{
                width: (mobileW * 90) / 100,
                alignItems: 'center',
                alignSelf: 'center',
              }}>
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  marginTop: (mobileH * 4) / 100,
                  height: (mobileH * 6) / 100,
                  backgroundColor: Colors.placeholder_bg_color,
                  borderRadius: (mobileW * 10) / 100,
                  alignItems: 'center',
                  borderColor: Colors.please_color,
                  borderWidth: 0.5,
                  justifyContent: 'center',
                }}>
                <TextInput
                  style={{
                    fontFamily: Font.FontMedium,
                    width: (mobileW * 85) / 100,
                    fontSize: (mobileW * 3.8) / 100,
                    backgroundColor: Colors.placeholder_bg_color,
                    color: Colors.black_color,
                    marginLeft: (mobileW * 2) / 100,
                    borderRadius: (mobileW * 10) / 100,
                    textAlign: config.textalign,
                  }}
                  placeholderTextColor={Colors.please_color}
                  placeholder={Lang_chg.enterName[config.language]}
                  keyboardType="default"
                  returnKeyLabel="done"
                  returnKeyType="done"
                  ref={input => {
                    this.mobilefield = input;
                  }}
                  onSubmitEditing={() => {
                    Keyboard.dismiss();
                  }}
                  onFocus={() => {
                    this.setState({errorno: 0, activeinput: 1});
                  }}
                  onChangeText={txt => {
                    this.setState({name: txt});
                  }}
                  value={this.state.name}
                  maxLength={100}
                />
              </View>
              {/* =============================for number view==================== */}
              <View
                style={{
                  width: (mobileW * 90) / 100,
                  marginTop: (mobileH * 3) / 100,
                  height: (mobileH * 6) / 100,
                  backgroundColor: Colors.placeholder_bg_color,
                  borderRadius: (mobileW * 10) / 100,
                  alignItems: 'center',
                  borderColor: Colors.please_color,
                  borderWidth: 0.5,
                  flexDirection: 'row',
                }}>
                {/* -------Image View-------------- */}

                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginLeft: (mobileW * 3.5) / 100,
                    borderRightWidth: 1,
                    borderRightColor: Colors.please_color,
                    width: (mobileW * 18) / 100,
                  }}>
                  <Image
                    source={localimag.Flag_of_Iraq}
                    style={{
                      width: (mobileW * 5.5) / 100,
                      height: (mobileW * 5.5) / 100,
                      resizeMode: 'contain',
                    }}></Image>

                  <Text
                    style={{
                      color: Colors.black_color,
                      fontFamily: Font.FontMedium,
                      fontSize: (mobileW * 3.5) / 100,
                      marginLeft: (mobileW * 1.5) / 100,
                    }}>
                    +964
                  </Text>
                </View>

                {/* ---------TextInput View------------ */}

                <View
                  style={{
                    marginLeft: (mobileW * 1.5) / 100,
                    width: (mobileW * 62) / 100,
                  }}>
                  <TextInput
                    editable={false}
                    style={{
                      fontFamily: Font.FontMedium,
                      width: (mobileW * 71) / 100,
                      fontSize: (mobileW * 3.8) / 100,
                      backgroundColor: Colors.back_color,
                      color: Colors.black_color,
                      marginLeft: (mobileW * 0.6) / 100,
                      textAlign: config.textalign,
                    }}
                    placeholder={Lang_chg.enterPhoneNumber[config.language]}
                    placeholderTextColor={Colors.please_color}
                    returnKeyLabel="done"
                    returnKeyType="done"
                    ref={input => {
                      this.mobilefield = input;
                    }}
                    onSubmitEditing={() => {
                      Keyboard.dismiss();
                    }}
                    onFocus={() => {
                      this.setState({errorno: 0, activeinput: 1});
                    }}
                    value={'' + this.state.number + ''}
                    color={Colors.black_color}
                    maxLength={15}
                    keyboardType={'number-pad'}
                    // onChangeText={(val) => this.setState({
                    //     number: val
                    // })}
                  ></TextInput>
                </View>

                {/* -------Right Tick Image View--------

                                <View>
                                    <Image source={localimag.Right_img} style={{
                                        height: mobileW * 4.7 / 100,
                                        width: mobileW * 4.7 / 100,
                                        resizeMode: 'contain'
                                    }}></Image>
                                </View> */}
              </View>

              <View style={{alignItems: 'center', alignSelf: 'center'}}>
                <TouchableOpacity
                  onPress={() => this.EditProfile()}
                  activeOpacity={0.7}
                  style={{
                    backgroundColor: Colors.header_color,
                    height: (mobileH * 6) / 100,
                    width: (mobileW * 80) / 100,
                    alignSelf: 'center',
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: (mobileW * 25) / 100,
                    marginTop: (mobileH * 6) / 100,
                    shadowOffset: {
                      width: 1,
                      height: 1,
                    },
                    //   borderRadius: mobileW * 2 / 100,
                    shadowOpacity: 0.29,
                    shadowRadius: 1.65,
                    elevation: 7,
                  }}>
                  <Text
                    style={{
                      color: Colors.whiteColor,
                      fontFamily: Font.FontMedium,
                      fontSize: (mobileW * 4) / 100,
                    }}>
                    {Lang_chg.Update_text[config.language]}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </KeyboardAwareScrollView>
        <Cameragallery
          mediamodal={this.state.mediamodal}
          Camerapopen={() => {
            this.Camerapopen();
          }}
          Galleryopen={() => {
            this.Galleryopen();
          }}
          Canclemedia={() => {
            this.setState({mediamodal: false});
          }}
        />
      </SafeAreaView>
    );
  }
}
export default Editprofile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // justifyContent: 'center',
    // alignItems: 'center',
    backgroundColor: Colors.whiteColor,
  },
  view1: {
    backgroundColor: Colors.back_color,
    height: (mobileH * 8) / 100,

    flexDirection: 'row',
    width: (windowWidth * 88) / 100,
    alignSelf: 'center',
    alignItems: 'center',
  },
  setting_icons: {
    height: (windowHeight * 6) / 100,
    width: (windowWidth * 11) / 100,
    borderRadius: 10,
    backgroundColor: Colors.theme_color,
    alignItems: 'center',
    justifyContent: 'center',
  },
  setting_view: {
    flexDirection: 'row',
    height: (windowHeight * 8) / 100,
    justifyContent: 'space-between',
    width: (mobileW * 90) / 100,
    alignItems: 'center',
  },
});
