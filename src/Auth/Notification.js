import React, { Component } from 'react';
import { Text, BackHandler, SafeAreaView, StatusBar, KeyboardAvoidingView, Alert, View, StyleSheet, Keyboard, Dimensions, ImageBackground, TouchableOpacity, Image, Modal, FlatList, ScrollView, RadioButton, Button, TextInput, RefreshControl } from 'react-native'
import { config, msgProvider, localStorage, apifuntion, msgText, msgTitle, consolepro, Lang_chg, Font, Colors, mobileH, mobileW, localimag } from '../Provider/utilslib/Utils';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

class Notification extends Component {

    constructor(props) {
        super(props)
        this.state = {
            user_id: 0,
            profile_pic: '',
            // notification_arr: 'NA',
            notification_arr1: 'BA',
            refresh: false,
            loaddata: true,
            offset: 0,

            displayStatus: 0,

            notification_arr: [
                {
                    image: localimag.userplaceholder,
                    name: 'Admin',
                    date: '12-July-2023, 08:00AM',
                    title: 'You have seccessfully booked',
                    booking: 'Booking ID: #9847473478'
                },
                {
                    image: localimag.userplaceholder,
                    name: 'Admin',
                    date: '11-July-2023, 08:155AM',
                    title: 'You have seccessfully booked',
                    booking: 'Booking ID: #9847473455'
                },
                {
                    image: localimag.userplaceholder,
                    name: 'Admin',
                    date: '10-July-2023, 08:10AM',
                    title: 'You have seccessfully booked',
                    booking: 'Booking ID: #9847473468'
                },
                {
                    image: localimag.userplaceholder,
                    name: 'Admin',
                    date: '09-July-2023, 08:05AM',
                    title: 'You have seccessfully booked',
                    booking: 'Booking ID: #9847473488'
                },
            ]
        }
    }

    componentDidMount() {

        global.notificationCount = this.state.notification_arr

        if (config.app_status == 1) {
            this.getNotification(0)
        } else {
            this.setState({ notification_arr: 'NA' })
        }
    }

    //-------------------function for get notification-------------------//

    getNotification = async (var1) => {

        let user_arr = await localStorage.getItemObject('user_arr');

        consolepro.consolelog('user_arr', user_arr);

        if (user_arr != null) {


            {
                var var2 = 0;
                if (var1 == 1) {
                    var2 = 1;
                }

                var userId = user_arr.user_id;

                this.setState({
                    user_id: userId
                })

                consolepro.consolelog("State user ID...", this.state.user_id)

                consolepro.consolelog("User ID...", userId)
                let url = config.baseURL + "get_notification.php";
                var data = new FormData();
                data.append('user_id', userId)
                // data.append('offset', this.state.offset)
                consolepro.consolelog('url', url)
                apifuntion.postApi(url, data, var2).then((obj) => {
                    consolepro.consolelog(obj)

                    if (obj.success == 'true') {
                        consolepro.consolelog('notification_data', obj);
                        var notification_arr = obj.notification_arr;
                        var notification_count = obj.notification_count;

                        consolepro.consolelog('noti_count_1', notification_count)

                        this.setState({
                            displayStatus: 1
                        })
                        var notification_count_1 = notification_count;
                        consolepro.consolelog('noti_count_2', notification_count_1)
                        this.setState({ loaddata: obj.loadmore });
                        if (notification_arr != "NA") {
                            if (this.state.offset == 0) {
                                this.setState({
                                    notification_arr: notification_arr,
                                    notification_arr1: notification_arr,
                                    refresh: false,
                                    loaddata: obj.loadmore,
                                    displayStatus: 1
                                })
                            }
                            else {
                                consolepro.consolelog('offset1', this.state.offset)
                                if (obj.notification_arr != 'NA') {
                                    let array1 = this.state.notification_arr
                                    let array2 = obj.notification_arr
                                    var newArray = array1.concat(array2);
                                    consolepro.consolelog('newArray', newArray)
                                    this.setState({
                                        notification_arr: newArray, refresh: false,
                                        notification_arr1: newArray,
                                    });
                                }
                                this.setState({ loaddata: obj.loadmore });
                            }
                            consolepro.consolelog('notification_arr', this.state.notification_arr)
                            if (this.state.notification_arr != 'NA') {
                                let data = this.state.notification_arr
                                this.setState({
                                    offset: data.length,
                                    refresh: false
                                })
                            }
                        }
                        else {
                            if (this.state.offset == 0) {
                                this.setState({
                                    notification_arr: 'NA',
                                    notification_arr1: 'BA',
                                    refresh: false
                                })
                            }
                        }
                    } else {
                        if (obj.account_active_status == 0) {
                            config.checkUserDeactivate(this.props.navigation);
                            return false;
                        }
                        msgProvider.alert(msgTitle.information[config.language], obj.msg[config.language], false);
                        return false;
                    }
                }).catch((error) => {
                    consolepro.consolelog("-------- error ------- " + error);

                    msgProvider.alert(msgTitle.internet[config.language], msgText.networkconnection[config.language], false);
                })

            }
        }
    }
    //-------------------function for pull to reload---------------//

    _onRefresh = async () => {
        if (config.app_status == 1) {
            this.setState({
                loaddata: true,
                offset: 0,
            })
            consolepro.consolelog('_onRefresh', '_onRefresh')
            this.setState({ refresh: true })
            setTimeout(() => {
                this.getNotification(1)
            }, 500);
        }

    }


    //-------------is close to bottom function----------
    isCloseToBottom = (nativeEvent) => {
        const paddingToBottom = 10
        return nativeEvent.layoutMeasurement.height + nativeEvent.contentOffset.y >=
            nativeEvent.contentSize.height - paddingToBottom
    }

    //-----------function for load more--------------
    loadmore = () => {
        if (this.state.loaddata == true) {
            this.getNotification(0)
        }
    }

    //----------------function for clear all notifications------------//

    deleteAll = (user_id) => {


        Alert.alert(Lang_chg.clear_all[config.language], Lang_chg.areyousure_txt[config.language], [
            {
                text: Lang_chg.no_txt[config.language],
                onPress: () => { consolepro.consolelog('nothing') },
                style: "cancel"
            },
            // { text: Lang_chg.YesTxt[config.language], onPress: () => { consolepro.consolelog('nothing') } }
            { text: Lang_chg.yes_txt[config.language], onPress: () => { this.deleteAllConfirm(user_id) } }
        ], { cancelable: false });
    }


    //----------------function for delete all notification----------------//

    deleteAllConfirm = (user_id) => {


        let url = config.baseURL + "delete_all_notification.php";
        var data = new FormData();
        data.append('user_id', user_id)
        consolepro.consolelog('url', url)
        apifuntion.postApi(url, data, 1).then((obj) => {
            consolepro.consolelog(obj)

            if (obj.success == 'true') {
                consolepro.consolelog('notification_data', obj);
                msgProvider.toast(obj.msg[config.language], 'center')
                this.setState({
                    loaddata: true,
                    offset: 0,
                })
                setTimeout(() => {
                    this.getNotification(0)
                }, 300);

            } else {
                if (obj.active_status == 0) {
                    config.checkUserDeactivate(this.props.navigation);
                    return false;
                }
                msgProvider.alert(msgTitle.information[config.language], obj.msg[config.language], false);
                return false;
            }
        }).catch((error) => {
            consolepro.consolelog("-------- error ------- " + error);

            msgProvider.alert(msgTitle.internet[config.language], msgText.networkconnection[config.language], false);
        })

    }
    //---------------function for delete single notification----------//

    deleteSingle = async (notification_id) => {
        // let { user_id } = this.state;
        //alert(notification_id)
        //alert(user_id)

        let user_arr = await localStorage.getItemObject('user_arr');

        consolepro.consolelog('user_arr', user_arr);

        var userId = user_arr.user_id;
        consolepro.consolelog("User ID...", userId)

        let url = config.baseURL + "delete_single_notification.php";
        var data = new FormData();
        data.append('user_id', userId)
        data.append('notification_id', notification_id)
        consolepro.consolelog('url', url)
        apifuntion.postApi(url, data).then((obj) => {
            consolepro.consolelog(obj)
            if (obj.success == 'true') {
                consolepro.consolelog('notification_data', obj);
                msgProvider.toast(obj.msg[config.language], 'center')
                this.setState({
                    loaddata: true,
                    offset: 0,
                })
                setTimeout(() => {
                    this.getNotification(1)
                }, 300);
            } else {
                if (obj.active_status == 0) {
                    config.checkUserDeactivate(this.props.navigation);
                    return false;
                }
                msgProvider.alert(msgTitle.information[config.language], obj.msg[config.language], false);
                return false;
            }
        }).catch((error) => {
            consolepro.consolelog("-------- error ------- " + error);

            msgProvider.alert(msgTitle.internet[config.language], msgText.networkconnection[config.language], false);
        })
    }


    //---------------on click of notification-------------//
    onClick = (action, action_id) => {
        consolepro.consolelog('I am in on click of notification')
        consolepro.consolelog({ action, action_id })
        if (action == "Accepted") {
            this.props.navigation.navigate('BookingStatus',
                {
                    bookingID: action_id,
                    pageName: '',
                })
        }
        else {
            if (action == 'booking_reject') {
                this.props.navigation.navigate('BookingStatus',
                    {
                        bookingID: action_id,
                        pageName: ''
                    })
            }
            else {
                if (action == 'cancel_one_time_purchase_order' || action == 'add_one_time_purchase_order' || action == 'update_one_time_purchase_order' || action == 'normal_order') {
                    this.props.navigation.navigate('OrderHistoryDetails',
                        {
                            order_id: action_id
                        })
                } else {
                    if (action == 'subscription_reminder') {
                        this.props.navigation.navigate('MySubscription')
                    }
                }
            }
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
                <View style={{ width: mobileW, backgroundColor: Colors.header_color, alignItems: 'center' }}>
                    <View style={{ backgroundColor: Colors.header_color, height: mobileH * 8 / 100, flexDirection: 'row', alignItems: 'center', width: mobileW * 92 / 100, }}>
                        <TouchableOpacity
                            style={{

                                width: mobileW * 7 / 100,

                            }}
                            activeOpacity={0.7}
                            onPress={() => this.props.navigation.goBack()}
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
                        <View style={{ width: mobileW * 70 / 100, alignItems: 'center', alignSelf: 'center' }}>

                            <Text style={{ fontSize: mobileW * 5 / 100, fontFamily: Font.FontMedium, color: Colors.white_color, textAlign: 'center' }}>{Lang_chg.notifications_txt[config.language]}</Text>

                        </View>

                        {
                            this.state.displayStatus == 1 ? <>

                                {this.state.notification_arr != 'NA' && <TouchableOpacity
                                    activeOpacity={0.7}
                                    onPress={() => this.state.notification_arr != 'NA' && this.deleteAll(this.state.user_id)}
                                    style={{ width: mobileW * 15 / 100, alignItems: 'center', justifyContent: 'center', }}

                                >
                                    <Text style={{ fontSize: mobileW * 3.5 / 100, fontFamily: Font.FontMedium, color: Colors.white_color }}>{Lang_chg.clear_all[config.language]}</Text>
                                </TouchableOpacity>}


                            </> : <View></View>
                        }



                        {/* :
                            <TouchableOpacity
                                //onPress={() =>  this.deleteAll(this.state.user_id)}
                                style={{ alignItems: 'center', justifyContent: 'center', }}
                            >
                                <Text style={{ fontSize: mobileW * 3 / 100, fontFamily: Font.FontMedium, color: Colors.white_color }}>{Lang_chg.clear_all[config.language]}</Text>
                            </TouchableOpacity>} */}
                    </View>
                </View>
                {/* =======================for header end============= */}

                {
                    this.state.displayStatus == 1 ?
                        <KeyboardAwareScrollView
                            // onMomentumScrollEnd={({ nativeEvent }) => {
                            //     consolepro.consolelog('scroll end try', nativeEvent)
                            //     if (this.isCloseToBottom(nativeEvent)) {
                            //         consolepro.consolelog('scroll end success', nativeEvent)
                            //         this.loadmore()
                            //     }
                            // }}
                            refreshControl={
                                <RefreshControl
                                    refreshing={this.state.refresh}
                                    onRefresh={this._onRefresh}
                                    tintColor={Colors.theme_color}
                                    colors={[Colors.theme_color]}
                                //tintColor="#fff" titleColor="#fff" colors={[Colors.theme_color, "green", "blue"]}
                                />
                            }
                            showsVerticalScrollIndicator={false}
                            showsHorizontalScrollIndicator={false} contentContainerStyle={{ width: mobileW, }}
                            keyboardShouldPersistTaps='handled'>

                            <>
                                {
                                    this.state.notification_arr != 'NA' ? <FlatList
                                        data={this.state.notification_arr}
                                        horizontal={false}
                                        // refreshing={this.state.refresh}
                                        // onRefresh={this._onRefresh}
                                        renderItem={({ item, index }) =>
                                            <TouchableOpacity
                                                onPress={() => {
                                                    this.onClick(item.action, item.action_id)
                                                }}
                                                activeOpacity={0.7}>

                                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: mobileW * 95 / 100, alignSelf: 'center', marginTop: mobileH * 3 / 100 }}>
                                                    <View style={{ alignItems: 'center', width: mobileW * 19 / 100 }}>

                                                        {
                                                            (item.image == '' || item.image == null) ? <Image resizeMode='cover' style={{ width: mobileW * 14 / 100, height: mobileW * 14 / 100, borderRadius: mobileW * 7 / 100 }} source={localimag.userplaceholder}></Image>
                                                                : <Image resizeMode='cover' style={{ width: mobileW * 14 / 100, height: mobileW * 14 / 100, borderRadius: mobileW * 7 / 100 }} source={{ uri: config.img_url + item.image }}></Image>
                                                        }

                                                    </View>
                                                    {/* =============for text======== */}
                                                    <View style={{ width: mobileW * 76 / 100, }}>
                                                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: mobileW * 73 / 100, alignItems: 'center' }}>
                                                            <Text style={{ color: Colors.black_color, fontFamily: Font.FontBold, fontSize: mobileW * 4 / 100 }}>{item.name}</Text>
                                                            <Text style={{ color: Colors.please_color, fontFamily: Font.FontMedium, fontSize: mobileW * 2.5 / 100 }}>{item.noti_date_time}</Text>
                                                        </View>
                                                        <Text style={{ color: Colors.please_color, fontSize: mobileW * 3 / 100, fontFamily: Font.FontMedium, marginTop: mobileH * 0.3 / 100, textAlign: config.language == 1 ? 'left' : 'left' }}>{config.language == 1 ? item.title_2 : item.title}</Text>

                                                        <View style={{ flexDirection: 'row', justifyContent: 'space-around', width: mobileW * 73 / 100, marginTop: mobileH * 0.1 / 100, alignItems: 'center' }}>
                                                            <Text style={{ color: Colors.please_color, fontSize: mobileW * 2.8 / 100, fontFamily: Font.FontMedium, width: mobileW * 68 / 100, textAlign: config.language == 1 ? 'left' : 'left' }}>{config.language == 1 ? item.message_2 : item.message}</Text>
                                                            <TouchableOpacity
                                                                onPress={() => this.deleteSingle(item.notification_message_id)}
                                                                style={{ width: mobileW * 3.5 / 100, height: mobileW * 5 / 100, }}
                                                            >
                                                                <Image resizeMode='contain' style={{ width: mobileW * 3 / 100, height: mobileW * 3 / 100, marginTop: mobileH * 0.5 / 100 }}
                                                                    source={localimag.cancel}></Image>
                                                            </TouchableOpacity>

                                                        </View>

                                                    </View>

                                                    {/* <View style={{ alignItems: 'center' }}>
                                        <Text style={{ marginLeft: mobileW * 2.5 / 100, color: Colors.please_color, fontSize: mobileW * 3.5 / 100, fontFamily: Font.FontMedium, width: mobileW * 64 / 100 }}>Your parcel will be arrived </Text>
                                        <TouchableOpacity
                                            style={{ width: mobileW * 3.5 / 100, height: mobileW * 5 / 100, alignItems: 'center', justifyContent: 'center', flexDirection: 'row' }}
                                        >
                                            <Image resizeMode='contain' style={{ width: mobileW * 3.5 / 100, height: mobileW * 3.5 / 100, }}
                                                source={localimag.cancel}></Image>
                                        </TouchableOpacity>

                                    </View> */}
                                                </View>
                                                <View style={{ marginTop: mobileH * 2 / 100, borderBottomWidth: 1, borderColor: Colors.border_color, width: mobileW * 95 / 100, alignSelf: 'center' }}>
                                                </View>
                                            </TouchableOpacity>
                                        }
                                    /> :

                                        <View style={{ alignItems: 'center', justifyContent: 'center', alignSelf: 'center', height: mobileH * 60 / 100 }}>
                                            <Image resizeMode='contain' style={{ width: mobileH * 40 / 100, height: mobileH * 40 / 100 }} source={localimag.no_data}></Image>
                                        </View>

                                }

                            </>

                        </KeyboardAwareScrollView> : <View style={{}}></View>

                }


            </SafeAreaView>


        )
    }
} export default Notification

const styles = StyleSheet.create({
    container:
    {
        flex: 1,
        // justifyContent: 'center',
        // alignItems: 'center',
        backgroundColor: Colors.white_color
    },


})



