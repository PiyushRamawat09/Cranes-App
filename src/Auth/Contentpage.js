import React, { Component } from 'react';
import { Text, BackHandler, SafeAreaView, StatusBar, KeyboardAvoidingView, Alert, View, StyleSheet, Keyboard, Dimensions, ImageBackground, TouchableOpacity, Image, Modal, FlatList, ScrollView, RadioButton, Button, TextInput } from 'react-native'
import { config, msgProvider, localStorage, apifuntion, msgText, msgTitle, consolepro, Lang_chg, Font, Colors, mobileH, mobileW, localimag } from '../Provider/utilslib/Utils';
import HTMLView from 'react-native-htmlview';
import WebView from 'react-native-webview'
import { DrawerActions } from '@react-navigation/native';
class Contentpage extends Component {
    constructor(props) {
        super(props)
        this.state = {
            pagename: this.props.route.params.pagename,
            contentpage: this.props.route.params.contentpage,
            data_not_found: '',
            datafound: 'NA',
            content_url: '',
        }
    }

    async componentDidMount() {
        this.getContent();

        // if (config.app_status == 1) {
        //     consolepro.consolelog('global content arr', this.state.contentpage)
        //     var content_arr1 = await localStorage.getItemObject('content_arr')

        //     consolepro.consolelog('global content arr', content_arr1)

        //     for (let i = 0; i < content_arr1.length; i++) {
        //         if (this.state.contentpage == content_arr1[i].content_type) {
        //             consolepro.consolelog('content_arr1[i].content_url', content_arr1[i].content_url)
        //             let content_url_with_language = content_arr1[i].content_url
        //             // let content_url_with_language = content_arr1[i].content_url + "&language_id=" + config.language
        //             consolepro.consolelog('content_url_with_language', content_url_with_language)
        //             this.setState({ content_url: content_url_with_language })
        //             break;
        //         }
        //     }
        // }

    }

    getContent = async () => {
        var user_arr = await localStorage.getItemObject('user_arr')
        var userId = user_arr.user_id;
        consolepro.consolelog("User ID...", userId)
        let url = config.baseURL + "get_all_content.php?user_type=1&user_id=" + userId;
        consolepro.consolelog('url', url)
        apifuntion.getApi(url, 1).then((obj) => {

            consolepro.consolelog(obj)
            if (obj.success == true) {

                localStorage.setItemObject('content_arr', obj.content_arr)

                consolepro.consolelog('content_obj', obj);
                consolepro.consolelog('content_arr', obj.content_arr)
                consolepro.consolelog('rateappios', obj.content_arr[2].content)
                consolepro.consolelog('rateappandroid', obj.content_arr[1].content)
                consolepro.consolelog('sharemsg', obj.content_arr[3].content)
                var rateappurl = '';
                global.content_arr = obj.content_arr;
                var content_arr1 = obj.content_arr

                consolepro.consolelog('global content arr', content_arr1)

                for (let i = 0; i < content_arr1.length; i++) {
                    if (this.state.contentpage == content_arr1[i].content_type) {
                        consolepro.consolelog('content_arr1[i].content_url', content_arr1[i].content_url)
                        let content_url_with_language = content_arr1[i].content_url
                        // let content_url_with_language = content_arr1[i].content_url + "&language_id=" + config.language
                        consolepro.consolelog('content_url_with_language', content_url_with_language)
                        this.setState({ content_url: content_url_with_language })
                        break;
                    }
                }
                // if (config.device_type == 'ios') {
                //     rateappurl = obj.content_arr[2].content;
                // }
                // if (config.device_type == 'android') {
                //     rateappurl = obj.content_arr[1].content;
                // }
                // consolepro.consolelog('sharemsg', obj.content_arr[3].content)
                // this.setState({ sharemsg: obj.content_arr[3].content})
                // consolepro.consolelog('rateapp', rateappurl)
                // this.setState({ rateappurl: rateappurl });
            }
            else {
                return false;
            }

        }).catch((error) => {
            consolepro.consolelog("-------- error ------- " + error);
            msgProvider.alert(msgTitle.internet[config.language], msgText.networkconnection[config.language], false);
        })
    }


    render() {
        return (
            <View style={{ flex: 1, backgroundColor: '#ffffff' }}>
                <StatusBar
                    hidden={false}
                    backgroundColor={Colors.whiteColor}
                    translucent={false}
                    barStyle="dark-content"
                    networkActivityIndicatorVisible={true}
                />
                {/* .....................App Bar........................ */}

                <View style={{
                    backgroundColor: Colors.header_color, justifyContent: 'space-between', flexDirection: 'row', alignItems: 'center', paddingHorizontal: mobileW * 4 / 100, paddingVertical: mobileH * 2 / 100, width: mobileW
                }}>
                    <TouchableOpacity
                        onPress={() => {
                            this.props.navigation.goBack()

                        }}
                        activeOpacity={0.9}
                        style={{ width: mobileW * 4 / 100, height: mobileW * 9 / 100, alignItems: 'center', justifyContent: 'center' }}>
                        <Image
                            resizeMode='contain'
                            style={{
                                width: mobileW * 5.5 / 100, height: mobileW * 5.5 / 100,
                                transform: [config.language == 1 ? { scaleX: -1, } : { scaleX: 1, },],
                            }}
                            source={localimag.header_back}
                        ></Image>
                    </TouchableOpacity>
                    <Text style={{ fontFamily: Font.FontMedium, fontSize: mobileW * 5.5 / 100, color: Colors.whiteColor }}>{this.state.pagename}</Text>
                    <View style={{ width: mobileW * 9 / 100, height: mobileW * 9 / 100, alignItems: 'center', justifyContent: 'center' }}></View>
                </View>
                {/*................Terms and conditions.............................*/}


                {consolepro.consolelog('content url', this.state.content_url)

                }

                {/* {this.state.webViewShow==true&& */}
                {/* <View style={{ flex: 1, paddingHorizontal: mobileW * 3 / 100, backgroundColor: Colors.whiteColor, marginTop: mobileH * 1 / 100 }}>
                    <WebView
                        source={{ uri: this.state.content_url }}

                        javaScriptEnabled={true}
                        domStorageEnabled={true}

                        containerStyle={{ flex: 1, backgroundColor: Colors.whiteColor }}
                        showsVerticalScrollIndicator={false}
                    //  textZoom={100}
                    />
                </View> */}
                {/* }  */}

                {/* <HTMLView 
                        stylesheet={styles}
                            value={content_arr[2].content[0]}>
                        </HTMLView> */}

                {consolepro.consolelog('content url', global.content_arr[0].content)}

                <ScrollView
                    showsVerticalScrollIndicator={false}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ width: mobileW }}
                    keyboardShouldPersistTaps="handled">
                    <View
                        style={{
                            alignItems: 'center',
                            //   marginTop: (mobileH * 2) / 100,
                            width: (mobileW * 90) / 100,
                            alignSelf: 'center',
                        }}>
                        <HTMLView
                            value={

                                global.content_arr[this.state.contentpage + 4].content[config.language]
                            }
                            stylesheet={styles12}
                        />
                    </View>
                </ScrollView>


            </View>
        )
    }
} export default Contentpage

const styles = StyleSheet.create({
    container:
    {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.whiteColor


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
})
const styles12 = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        // backgroundColor: 'red'
    },
    button:
    {
        marginBottom: 13,
        borderRadius: 6,
        paddingVertical: 12,
        width: '50%',
        margin: 15,
        backgroundColor: '#fa5252'
    },
    textbutton: {
        
        borderBottomColor: '#f2f2f2'
        , borderBottomWidth: 1,
        paddingVertical: 16,
        width: '95%',
        alignSelf: 'center'
    },
    textfont: {
        textAlign:'justify',
        fontSize: 13,
        paddingLeft: 10
    },
    p: {
        textAlign:'justify',
        fontWeight: '300',
        color: 'black',
        marginBottom: -50,
        lineHeight: 24,
        letterSpacing: 0.8,
        fontStyle: 'normal',
    },

})