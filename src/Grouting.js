import React, { Component } from 'react';
import { Text, BackHandler, SafeAreaView, StatusBar, KeyboardAvoidingView, Alert, View, StyleSheet, Keyboard, Dimensions, ImageBackground, TouchableOpacity, Image, Modal, FlatList, ScrollView, RadioButton, Button, TextInput } from 'react-native'
import { config, msgProvider, localStorage, apifuntion, msgText, msgTitle, consolepro, Lang_chg, Font, Colors, mobileH, mobileW, localimag, notification } from './Provider/utilslib/Utils';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

export class Grouting extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
  
      }
    }
  render() {
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
        <StatusBar
            barStyle={'dark-content'}
            hidden={false}
            backgroundColor={Colors.whiteColor}
            networkActivityIndicatorVisible={true} />

        {/* Rating container */}


        <View style={{  flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', height: mobileH * 8 / 100 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', width: mobileW * 40 / 100, justifyContent: 'space-between' }}>

                <TouchableOpacity
                    style={{ width: mobileW * 10 / 100, marginLeft: mobileW * 4.5 / 100, alignItems: 'center', justifyContent: 'center', borderRadius: mobileW * 4.5 / 100 }}
                    onPress={() => this.props.navigation.goBack()}
                >
                    <View style={{ width: mobileW * 7 / 100 }}>
                        <Image resizeMode='contain' style={{ width: mobileW * 5 / 100, height: mobileW * 5 / 100, }}
                            source={localimag.backArrowBlack}></Image>
                    </View>

                </TouchableOpacity>

                <Text style={{
                    fontSize: mobileW * 5 / 100,
                    color: Colors.black_color,
                    fontFamily: Font.FontBold
                }}>{Lang_chg.groutingTxt[config.language]}</Text>

            </View>

        </View>

        <View style={{ width: mobileW * 90 / 100, borderRadius: mobileW * 10 / 100, backgroundColor: Colors.inptContainerColor, borderWidth: mobileW * 0.1 / 100, alignSelf: 'center', marginTop: mobileW * 20 / 100, borderColor: Colors.searchIconcolor, flexDirection: 'row', alignItems: 'center' }}>

                            {/* search icon */}

                            <TouchableOpacity activeOpacity={0.7} >
                                <Image source={localimag.search} style={{ height: mobileW * 5 / 100, width: mobileW * 5 / 100, marginLeft: mobileW * 5 / 100 }}></Image>
                            </TouchableOpacity>
                            <TextInput
                            returnKeyLabel='done'
                            returnKeyType='done'
                            ref={(input) => { this.mobilefield = input; }}
                            onSubmitEditing={() => { Keyboard.dismiss() }}
                            onFocus={() => { this.setState({ errorno: 0, activeinput: 1 }) }}
                            value=''
                            color = {Colors.black_color}
                            keyboardType='default'
                                maxLength={20}
                                placeholder={Lang_chg.searchTxt[config.language]}
                                style={{ marginLeft: mobileW * 1 / 100, fontSize: mobileW * 4 / 100, fontFamily: Font.searchIconcolor, width: mobileW * 78 / 100 }}
                            ></TextInput>

                        </View>
      

        

        <KeyboardAwareScrollView contentContainerStyle={{ paddingBottom: mobileW * 10 / 100 }} >
    </KeyboardAwareScrollView>
    </SafeAreaView>
    )
  }
}

export default Grouting