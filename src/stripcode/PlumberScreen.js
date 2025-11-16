import { Text, View, ImageBackground, TouchableOpacity, Image, FlatList } from 'react-native'
import React, { Component } from 'react'
import { mobileH, mobileW, localimag, Colors, Font, Lang_chg, config } from '../Provider/utilslib/Utils'
import { SafeAreaView } from 'react-native'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { StatusBar } from 'react-native'
import { TextInput } from 'react-native-gesture-handler'

export class PlumberScreen extends Component {
    constructor(props) {
        super(props)
        this.state = {
            List: [{
                id: 0,
                image: localimag.sliderImage1
            },
            {
                id: 1,
                image: localimag.sliderImage2
            },
            {
                id: 2,
                image: localimag.sliderImage3
            },
            {
                id: 3,
                image: localimag.galleryImage1
            },
            {
                id: 4,
                image: localimag.galleryImage2
            },
            {
                id: 5,
                image: localimag.cleaningImage5
            },
            {
                id: 6,
                image: localimag.architectImage4
            },

            {
                id: 7,
                image: localimag.bookedServicesImg1
            },
            {
                id: 8,
                image: localimag.bookedServicesImg2
            },
            {
                id: 9,
                image: localimag.bookedServicesImg3
            },
            {
                id: 10,
                image: localimag.bookedServicesImg4
            },
            {
                id: 11,
                image: localimag.galleryImage3
            },
            ],

            id: 0,
        }
    }
    render() {
        return (
            <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
                <SafeAreaView style={{ flex: 1 }}>
                    <StatusBar barStyle={'dark-content'}
                        hidden={false}
                        backgroundColor={Colors.whiteColor}
                        networkActivityIndicatorVisible={true} />

                    <ImageBackground style={{ width: mobileW, height: mobileH * 30 / 100 }} resizeMode='cover' source={localimag.sliderImage3} >

                        {/* Back Button */}

                        <View style={{ flexDirection: 'row', alignSelf: 'flex-start', width: mobileW * 40 / 100, justifyContent: 'space-between', marginTop: mobileW * 10 / 100 }}>
                            <TouchableOpacity
                                style={{ width: mobileW * 10 / 100, height: mobileW * 9 / 100, marginLeft: mobileW * 4.5 / 100, alignItems: 'center', justifyContent: 'center', borderRadius: mobileW * 4.5 / 100 }}
                                onPress={() => this.props.navigation.goBack()}
                            >
                                <View style={{ width: mobileW * 10 / 100 }}>
                                    <Image resizeMode='contain' style={{ width: mobileW * 5 / 100, height: mobileW * 5 / 100, }}
                                        source={localimag.backArrowWhite}></Image>
                                </View>

                            </TouchableOpacity>

                            <Text style={{
                                fontSize: mobileW * 6 / 100,
                                color: Colors.whiteColor,
                                fontFamily: Font.FontSemiBold
                            }}>{Lang_chg.plumberTxt[config.language]}</Text>

                        </View>

                        {/* Input Container */}

                        <View style={{ width: mobileW * 90 / 100, borderRadius: mobileW * 10 / 100, backgroundColor: Colors.whiteColor, borderWidth: mobileW * 0.1 / 100, alignSelf: 'center', marginTop: mobileW * 20 / 100, borderColor: Colors.searchIconcolor, flexDirection: 'row', alignItems: 'center' }}>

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
                         
                            color = {Colors.black_color}
                            keyboardType='default'
                                maxLength={20}
                                placeholder={Lang_chg.searchTxt[config.language]}
                                style={{ marginLeft: mobileW * 1 / 100, fontSize: mobileW * 4 / 100, fontFamily: Font.searchIconcolor, width: mobileW * 78 / 100 }}
                            ></TextInput>

                        </View>

                    </ImageBackground>



                    <KeyboardAwareScrollView contentContainerStyle={{ paddingBottom: mobileW * 20 / 100 }} >
                        <View style={{ flex: 1 }}>


                            {/* Image Gallery */}

                            <View style={{ marginHorizontal: mobileW * 5 / 100, marginTop: mobileW * 5 / 100, width: mobileW * 90 / 100, alignSelf: 'center', justifyContent: 'center' }}>

                                <FlatList
                                    numColumns={3}
                                    showsHorizontalScrollIndicator={false}
                                    data={this.state.List}
                                    keyExtractor={item => item.id}
                                    renderItem={({ item }) =>
                                        <View>
                                            <TouchableOpacity activeOpacity={0.7} onPress={() => {
                                                this.props.navigation.navigate('grouting')
                                                this.setState({
                                                    id: item.id,
                                                    active: true
                                                })
                                            }}>
                                                <Image source={item.image} style={{ height: mobileW * 20 / 100, width: mobileW * 28 / 100, marginRight: mobileW * 2 / 100, borderRadius: mobileW * 3 / 100 }} />
                                            </TouchableOpacity>
                                            <View style={{ marginTop: mobileW * 2 / 100, alignItems: 'center', marginBottom: mobileW * 5 / 100, color: Colors.searchIconcolor }}>
                                                <Text style={{ fontSize: mobileW * 3.5 / 100, color: (this.state.id === item.id) ? Colors.black_color : Colors.searchIconcolor, fontFamily: Font.FontSemiBold }}>{Lang_chg.basinTxt[config.language]}</Text>
                                            </View>
                                        </View>
                                    }
                                >
                                </FlatList>

                            </View>
                        </View>
                    </KeyboardAwareScrollView>
                </SafeAreaView>
            </View >
        )
    }
}

export default PlumberScreen