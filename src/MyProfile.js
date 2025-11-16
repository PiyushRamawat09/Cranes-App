import React, { Component } from 'react';
import { Text, BackHandler, SafeAreaView, StatusBar, KeyboardAvoidingView, Alert, View, StyleSheet, Keyboard, Dimensions, ImageBackground, TouchableOpacity, Image, Modal, FlatList, ScrollView, RadioButton, Button, TextInput, RefreshControl } from 'react-native'
import { config, msgProvider, localStorage, apifuntion, msgText, msgTitle, consolepro, Lang_chg, Font, Colors, mobileH, mobileW, localimag } from './Provider/utilslib/Utils';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { DrawerActions } from '@react-navigation/native';

export class MyProfile extends Component {
    constructor(props) {
        super(props)
        this.state = {
            name : '',
            image : '',
            number : '',
        }
    }

    componentDidMount() {
        consolepro.consolelog('I am on Setting page')
        this.focusListener = this.props.navigation.addListener('focus', () => {
            this.setUserProfile();
        });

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
                            onPress={() => this.props.navigation.goBack()        
                            }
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
                        }}>{Lang_chg.profile_txt[config.language]}</Text>
                    </View>
                </View>
                {/* ===================header end=========== */}

                <KeyboardAwareScrollView style={{ backgroundColor: Colors.whiteColor, }}
                    showsVerticalScrollIndicator={false}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ width: mobileW, paddingBottom: mobileH * 10 / 100 }}
                    keyboardShouldPersistTaps='handled'>

                    <View style = {{
                        justifyContent : 'center',
                        alignItems : 'center',
                        marginTop : mobileH * 7/100
                    }}>
                        <Image  source={this.state.image!=''?{ uri: this.state.image } : localimag.userplaceholder} style={{
                            height: mobileW * 28 / 100,
                            width: mobileW * 28 / 100,
                            borderRadius: mobileW * 50 / 100,
                            resizeMode: 'cover',
                        }}>
                        </Image>

                        <View style = {{
                            marginTop : mobileH * 2/100
                        }}>
                            <Text style = {{
                                color : Colors.black_color,
                                fontSize : mobileW * 5.5/100,
                                fontFamily : Font.FontMedium,
                                textAlign : 'center'
                            }}>{this.state.name}</Text>

                            <Text style = {{
                                textAlign : 'center',
                                color : Colors.black_color,
                                fontSize : mobileW * 3.5/100,
                                fontFamily : Font.FontMedium
                            }}>{"+964 " + this.state.number}</Text>
                        </View>

                        <TouchableOpacity activeOpacity={0.7} onPress={() => this.props.navigation.navigate('Editprofile')} style = {{
                            flexDirection : 'row',
                            alignItems : 'center',
                            borderBottomWidth : mobileW * 0.2/100,
                            borderBottomColor : Colors.edit_color,
                            justifyContent : 'space-around',
                            marginTop : mobileH * 0.5/100
                        }}>
                            <Image source={localimag.edit_pen} style = {{
                                height : mobileW * 3.5/100,
                                width : mobileW * 3.5/100,
                                resizeMode : 'contain',
                                // transform: [config.language == 1 ? { scaleX: -1, } : { scaleX: 1, },],
                            }}></Image>
                            <Text style = {{
                                textAlign : 'center',
                                color : Colors.theme_color,
                                fontSize : mobileW * 3.5/100,
                                fontFamily : Font.FontMedium,
                                marginLeft : mobileW * 1/100
                            }}>{Lang_chg.editProfileTxt[config.language]}</Text>

                        </TouchableOpacity>

                    </View>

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

export default MyProfile