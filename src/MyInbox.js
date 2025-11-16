import React, { Component } from 'react';
import { Text, BackHandler, SafeAreaView, StatusBar, KeyboardAvoidingView, Alert, View, StyleSheet, Keyboard, Dimensions, ImageBackground, TouchableOpacity, Image, Modal, FlatList, ScrollView, RadioButton, Button, TextInput, RefreshControl } from 'react-native'
import { config, msgProvider, localStorage, apifuntion, msgText, msgTitle, consolepro, Lang_chg, Font, Colors, mobileH, mobileW, localimag } from './Provider/utilslib/Utils';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { DrawerActions } from '@react-navigation/native';

export class MyInbox extends Component {
  constructor(props) {
    super(props)
    this.state = {
      Inbox_arr: [
        {
          id: 0,
          image: localimag.splash,
          name: 'Admin',
          date: '12-July-2023, 08:00AM',
          title: 'Hello! What can i help you?',
          booking: ''
        },
        {
          id: 1,
          image: localimag.user_1,
          name: 'Umer Malik',
          date: '12-July-2023, 08:00AM',
          title: 'Hello sir i will be coming in between 15-20',
          booking: 'minutes'
        },

        {
          id: 2,
          image: localimag.user_2,
          name: 'Humaid Malik',
          date: '09-July-2023, 08:05AM',
          title: 'Hello sir i will be coming in between 15-20',
          booking: 'minutes'
        },
        {
          id: 3,
          image: localimag.user_3,
          name: 'Umer Malik',
          date: '12-July-2023, 08:00AM',
          title: 'Hello sir i will be coming in between 15-20',
          booking: 'minutes'
        },
      ]
    }
  }

  componentDidMount() {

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
                width: mobileW * 33 / 100
              }}
              activeOpacity={0.7}
              onPress={() => this.props.navigation.navigate('Home') }
            >
              <Image source={localimag.header_back}
                resizeMode='contain'
                style={{
                  width: mobileW * 5.5 / 100,
                  height: mobileW * 5.5 / 100,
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
            }}>{Lang_chg.Inbox_txt[config.language]}</Text>
          </View>
        </View>
        {/* ===================header end=========== */}

        <KeyboardAwareScrollView style={{ backgroundColor: Colors.whiteColor, }}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ width: mobileW, paddingBottom: mobileH * 10 / 100 }}
          keyboardShouldPersistTaps='handled'>
          <>
            <FlatList
              data={this.state.Inbox_arr}
              horizontal={false}
              renderItem={({ item, index }) =>
                <TouchableOpacity
                  activeOpacity={1}>

                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: mobileW * 95 / 100, alignSelf: 'center', marginTop: mobileH * 3 / 100 }}>
                    <View style={{ width: mobileW * 14 / 100 }}>

                      <View style={{
                        width: mobileW * 13.5 / 100,
                        height: mobileW * 13.5 / 100,
                        borderRadius: mobileW * 3 / 100,
                        borderColor: index == 0 ? Colors.adminBorder : Colors.whiteColor,
                        borderWidth: mobileW * 0.2 / 100,
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>

                        <Image resizeMode='cover' style={{ width: mobileW * 12.5 / 100, height: mobileW * 12.5 / 100, borderRadius: mobileW * 3 / 100, resizeMode: 'cover' }} source={item.image}></Image>

                      </View>

                    </View>
                    {/* =============for text======== */}
                    <View style={{ width: mobileW * 80 / 100, }}>
                      <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: mobileW * 78 / 100, alignItems: 'center', marginTop: mobileH * 0.5 / 100 }}>
                        <Text style={{ color: Colors.black_color, fontFamily: Font.FontSemiBold, fontSize: mobileW * 3.8 / 100 }}>{item.name}</Text>
                        <Text style={{ color: Colors.hello_text_color, fontFamily: Font.FontMedium, fontSize: mobileW * 2.5 / 100 }}>{item.date}</Text>
                      </View>

                      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Text style={{ color: Colors.hello_text_color, fontSize: mobileW * 3 / 100, fontFamily: Font.FontMedium, }}>{item.title}</Text>

                        {index == 1 ? <View style={{
                          height: mobileW * 1.8 / 100,
                          width: mobileW * 1.8 / 100,
                          backgroundColor: Colors.pendind_color,
                          borderRadius: mobileW * 5 / 100,
                          // marginBottom: mobileH * 0.3 / 100,
                          marginRight: mobileW * 2 / 100
                        }} ></View> : (index == 3 ? <View style={{
                          height: mobileW * 1.8 / 100,
                          width: mobileW * 1.8 / 100,
                          backgroundColor: Colors.pendind_color,
                          borderRadius: mobileW * 5 / 100,
                          // marginBottom: mobileH * 0.3 / 100,
                          marginRight: mobileW * 2 / 100
                        }} ></View> : null)}

                      </View>

                      <Text style={{ color: Colors.hello_text_color, fontSize: mobileW * 2.8 / 100, fontFamily: Font.FontMedium, }}>{item.booking}</Text>
                    </View>
                  </View>
                  <View style={{ marginTop: mobileH * 2 / 100, borderBottomWidth: 0.8, borderColor: Colors.dash_border_color, width: mobileW * 95 / 100, alignSelf: 'center' }}>
                  </View>
                </TouchableOpacity>
              }
            />
          </>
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
    backgroundColor: Colors.white_color
  },
})

export default MyInbox