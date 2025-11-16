import { Text, View, ImageBackground, TouchableOpacity, Image, FlatList, StyleSheet, Keyboard } from 'react-native'
import React, { Component } from 'react'
import { mobileH, mobileW, localimag, Colors, Font, Lang_chg, config, consolepro, localStorage, msgText, apifuntion, msgProvider, msgTitle } from '../Provider/utilslib/Utils'
import { SafeAreaView } from 'react-native'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { StatusBar } from 'react-native'
import { TextInput } from 'react-native-gesture-handler'
import StarRating from 'react-native-star-rating';
import LinearGradient from 'react-native-linear-gradient'



export class RateNow extends Component {
    constructor(props) {
        super(props)

        this.state = {
            text: '',
            message: '',
            name: '',
            image: '',

            driver_name: this.props.route.params.driver_name,
            driver_image: this.props.route.params.driver_image,
            bookingID: this.props.route.params.bookingID,
            driver_id: this.props.route.params.driver_id,

            rating: 1,

        }
    }

    componentDidMount() {
        consolepro.consolelog('I am on Rate Now page')
        this.setImage();
    }

    //-----------set user profile details from local------------------------
    setImage = async () => {

        if (this.state.driver_image != '') {
            this.setState({
                driver_image: config.img_url + driver_image
            })
        } else {
            this.setState({
                driver_image: ''
            })
        }
    }

    submitBtn = async () => {
        consolepro.consolelog('I am in submit btn')
        if (config.app_status == 0) {
            this.props.navigation.navigate('BookingStatus', { pageStatus: 2 })
        } else {
            let { message } = this.state;
            consolepro.consolelog({ message })


            //-----------------------message--------------
            if (message.trim().length <= 0) {
                msgProvider.toast(msgText.emptyreview[config.language], 'center')
                return false
            }
          
            // ==========API Calling ==============================================

            let user_arr = await localStorage.getItemObject('user_arr');
            consolepro.consolelog("userDetails...", user_arr)

            let user_id = user_arr.user_id;
            consolepro.consolelog('user ID...', user_id)

            let url = config.baseURL + "rate_now.php";
            consolepro.consolelog('url', url)
            var data = new FormData();

            data.append('user_id', user_id)
            data.append('other_user_id', this.state.driver_id)
            data.append('rating', this.state.rating)
            data.append('review', message)
            data.append('booking_id', this.state.bookingID)

            consolepro.consolelog('data', data)

            apifuntion.postApi(url, data, 0).then((obj) => {
                consolepro.consolelog('review detail...', obj)
                if (obj.success == 'true') {

                    consolepro.consolelog("Review...", message)

                    setTimeout(() => {
                        msgProvider.toast(obj.msg[config.language], 'center');
                    }, 300);
                    this.props.navigation.navigate('BookingStatus', { pageStatus: 2 })
                    return false;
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

    setRating(rating) {

        consolepro.consolelog({ rating })
        if (rating < 1) {
            this.setState({ rating: 1 })
        }
        else {
            this.setState({ rating: rating })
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

                <View style={{ width: mobileW, backgroundColor: Colors.header_color, alignItems: 'center' }}>
                    <View style={{ backgroundColor: Colors.header_color, height: mobileH * 7.5 / 100, flexDirection: 'row', alignItems: 'center', width: mobileW * 92 / 100, justifyContent: 'space-between' }}>
                        <TouchableOpacity
                            onPress={() => this.props.navigation.goBack()}
                            activeOpacity={1}
                            style={{ width: mobileW * 15 / 100 }}>
                            <Image resizeMode='contain' style={{ width: mobileW * 5.5 / 100, height: mobileW * 5.5 / 100, transform: [config.language == 1 ? { scaleX: -1, } : { scaleX: 1, },], }}
                                source={localimag.header_back}></Image>
                        </TouchableOpacity>
                        <View style={{ width: mobileW * 60 / 100, alignItems: 'center', alignSelf: 'center', }}>
                            <Text style={{ fontSize: mobileW * 5.5 / 100, fontFamily: Font.FontMedium, color: Colors.white_color }}>
                                {Lang_chg.rateNowTxt[config.language]}</Text></View>
                        <TouchableOpacity
                            style={{ width: mobileW * 15 / 100, alignItems: 'center', justifyContent: 'center', }} >
                        </TouchableOpacity>
                    </View>
                </View>

                {/* ========================header end =============== */}

                <KeyboardAwareScrollView showsVerticalScrollIndicator={false}
                    showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingBottom: mobileW * 10 / 100 }} keyboardShouldPersistTaps='handled'>



                    <View style={{ alignItems: 'center', marginTop: mobileH * 5 / 100 }}>

                        <Image source={this.state.driver_image != '' ? { uri: this.state.driver_image } : localimag.userplaceholder}
                            resizeMode='cover'
                            style={{
                                width: mobileW * 28 / 100,
                                height: mobileW * 28 / 100,
                                borderRadius: mobileW * 50 / 100,
                            }} />

                        <View style={{ marginTop: mobileW * 3 / 100 }}>

                            <Text style={{ fontSize: mobileW * 4.5 / 100, color: Colors.black_color, fontFamily: Font.FontSemiBold }}>{this.state.driver_name}</Text>

                        </View>

                    </View>



                    {/* Rating View */}

                    <View style={{
                        width: mobileW,
                        marginTop: mobileH * 3 / 100,

                        // backgroundColor: 'red',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}>
                        <StarRating
                            fullStar={localimag.ActiveStar}
                            emptyStar={localimag.DeactiveStar}
                            maxStars={5}
                            starSize={mobileW * 13 / 100}
                            rating={this.state.rating}
                            containerStyle={{ width: mobileW * 75 / 100, marginTop: mobileH * 2 / 100 }}
                            selectedStar={(rating) => {
                                this.setRating(rating)

                            }}
                        />


                    </View>


                    <View style={{
                        width: mobileW * 90 / 100,
                        marginTop: mobileH * 3 / 100,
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
                            textAlign: config.textalign,
                            marginTop: config.device_type == 'ios' ? mobileH * 1.5 / 100 : mobileH * 1 / 100
                        }}
                            multiline={true}
                            maxLength={250}
                            placeholderTextColor={Colors.placeholderColor_3}
                            placeholder={Lang_chg.message_Txt[config.language]}
                            keyboardType='default'
                            returnKeyLabel='done'
                            returnKeyType='done'
                            ref={(input) => { this.mobilefield = input; }}
                            onSubmitEditing={() => { Keyboard.dismiss() }}
                            onFocus={() => { this.setState({ errorno: 0, activeinput: 1 }) }}
                            onChangeText={(txt) => { this.setState({ message: txt }) }}
                            value={this.state.message}
                        />
                    </View>


                    {/* ========Rate Now Button============= */}

                    <TouchableOpacity
                        onPress={() => this.submitBtn() }
                        activeOpacity={0.7}
                    >
                        <LinearGradient colors={['#4264AA', '#324B80']} style={{
                            borderWidth: 1,
                            borderRadius: mobileW * 20 / 100,
                            borderColor: Colors.whiteColor,
                            marginTop: mobileH * 5 / 100,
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
                            }}>{Lang_chg.submitTxt[config.language]}</Text>
                        </LinearGradient>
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
    LineContainer: {
        width: mobileW,
        flexDirection: "row",
        justifyContent: 'center',
        alignSelf: 'center',
        paddingHorizontal: mobileW * 10 / 100
    },

    line: {
        marginTop: mobileH * 2 / 100,
        height: mobileW * 0.5 / 100,
        width: mobileW,
        backgroundColor: Colors.dividerColor
    },

    // divider

    dividerContainer: {
        width: mobileW,
        flexDirection: "row",
        justifyContent: 'center',
        alignSelf: 'center',
        paddingHorizontal: mobileW * 10 / 100
    },

    dividerline: {
        height: mobileW * 1.5 / 100,
        width: mobileW,
        backgroundColor: Colors.rateDivider
    },

    rating: {
        // resizeMode : 'contain',
        // height : mobileW * 10/100,
        // widht : mobileW * 10/100
    }

})


export default RateNow