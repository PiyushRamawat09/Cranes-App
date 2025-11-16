import React, { Component } from 'react';
import { StyleSheet, Text, View, Image, FlatList, ImageBackground, TouchableOpacity, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Font } from './Provider/Colorsfont';
import { StatusBar } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { Lang_chg, apifuntion, config, consolepro, localStorage, localimag, mobileH, mobileW, msgProvider, msgText, msgTitle } from './Provider/utilslib/Utils';

import Carousel from 'react-native-banner-carousel';
import { TextInput } from 'react-native-gesture-handler';
import LinearGradient from 'react-native-linear-gradient';
import { DrawerActions } from '@react-navigation/native';
import { BackHandler } from 'react-native';

export class MyBookings extends Component {
    _didFocusSubscription;
    _willBlurSubscription;
    constructor(props) {
        super(props)
        this.state = {
            search: '',
            pickup: '',
            dropOff: '',
            data: [
                {
                    id: 0,
                    status: "Pending",
                    pickup: '12th Floor Yes Business Center AI Barsha',
                    dropoff: 'NO 18 Mishui Avenue Gaomi City',
                    bookingid: "#9847473478",
                    type: "Online"
                },
                {
                    id: 1,
                    status: 'Inprogress',
                    pickup: '12th Floor Yes Business Center AI Barsha',
                    dropoff: 'NO 18 Mishui Avenue Gaomi City',
                    bookingid: "#9847473478",
                    type: "Cash"
                },
                {
                    id: 2,
                    status: "Completed",
                    pickup: '12th Floor Yes Business Center AI Barsha',
                    dropoff: 'NO 18 Mishui Avenue Gaomi City',
                    bookingid: "#9847473478",
                    type: "Online"
                },
                {
                    id: 3,
                    status: "Cancelled",
                    pickup: '12th Floor Yes Business Center AI Barsha',
                    dropoff: 'NO 18 Mishui Avenue Gaomi City',
                    bookingid: "#9847473478",
                    type: "Online"
                },
            ],

            booking_arr: 'NA',
            refresh: false
        }

        this._didFocusSubscription = props.navigation.addListener(
            'focus',
            payload =>
              BackHandler.addEventListener('hardwareBackPress', this.handleBackPress),
          );
       
    }

    componentDidMount() {
        consolepro.consolelog('I am on My Bookings Page')
        this.GetMyBookings()


        this.focusListener = this.props.navigation.addListener('focus', payload =>
        this.GetMyBookings()

    );

    this._willBlurSubscription = this.props.navigation.addListener(
        'blur',
        payload =>
          BackHandler.removeEventListener(
            'hardwareBackPress',
            this.handleBackPress,
          ),
      );
    }

    handleBackPress = () => {
       
      this.props.navigation.navigate('Home')

        return true;
      }; 

    _onRefresh = async () => {

        this.setState({
            refresh: true,

        })
        consolepro.consolelog('_onRefresh', '_onRefresh')
        this.setState({ refresh: true })
        setTimeout(() => {
            this.GetMyBookings()
        }, 500);


    }

    GetMyBookings = async () => {

        var user_arr = await localStorage.getItemObject('user_arr')
        var userId = user_arr.user_id;

        consolepro.consolelog("User ID...", userId)

        let url = config.baseURL + "get_my_bookings.php?user_id=" + userId;

        consolepro.consolelog('url', url)
        apifuntion.getApi(url, 1).then((obj) => {

            consolepro.consolelog(obj)
            if (obj.success == 'true') {

                var booking_arr = obj.booking_arr

                this.setState({
                    booking_arr: booking_arr,
                    refresh: false
                })
                
                consolepro.consolelog("booking_detail_arr...", this.state.booking_arr)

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

            <View style={styles.container}>
                <SafeAreaView style={{ flex: 1 }}>
                    <StatusBar barStyle={'dark-content'}
                        hidden={false}
                        backgroundColor={Colors.whiteColor}
                        networkActivityIndicatorVisible={true} />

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
                                    width: mobileW * 25 / 100
                                }}
                                activeOpacity={0.7}
                                onPress={() => {

                                    this.props.navigation.navigate('Home')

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
                         
                                width : "42%"
                            }}>{Lang_chg.myBooking_txt[config.language]}</Text>
                        </View>
                    </View>


                    {/* =======Flatlist=========== */}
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
                                tintColor={Colors.header_color}
                                colors={[Colors.black_color]}
                            />
                        }
                        showsVerticalScrollIndicator={false}
                        showsHorizontalScrollIndicator={false} contentContainerStyle={{ width: mobileW, }}
                        keyboardShouldPersistTaps='handled'>

                            {
                                this.state.booking_arr != "NA" ? <FlatList

                                data={this.state.booking_arr}
                                keyExtractor={item => item.id}
                                contentContainerStyle={{ paddingBottom: mobileH * 15 / 100 }}
                                showsVerticalScrollIndicator={false}
    
    
    
                                renderItem={({ item, index }) => <TouchableOpacity onPress={() => {
                                this.props.navigation.navigate('BookingStatus', { bookingID: item.booking_id, pageName : '' })

                                consolepro.consolelog("Booking ID jejhr", item.booking_id)
                                }} activeOpacity={0.7} style={styles.mainContainer}>
    
                                    <View style={{
                                        flexDirection: 'row',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        borderBottomWidth: 0.5,
                                        borderBottomColor: Colors.placeholder_color2,
    
                                        paddingBottom: mobileH * 1 / 100,
                                        width: mobileW * 88 / 100
                                    }}>
                                        <Text style={{
                                            color: Colors.bookingId_color,
                                            fontFamily: Font.FontMedium,
                                            fontSize: mobileW * 3.3 / 100
                                        }}>{Lang_chg.bookingid[config.language]} {item.booking_number}</Text>
    
                                        <View style={{
    
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                            // justifyContent: 'center',
    
                                        }} >
    
                                            <View style={{
                                                height: mobileW * 1.5 / 100,
                                                width: mobileW * 1.5 / 100,
                                                backgroundColor: item.booking_status == 0 ? Colors.pendind_color : (item.booking_status == 1 ? Colors.inprogress_color : (item.booking_status == 2 ? Colors.complete_color : Colors.cancelled_color)),
                                                borderRadius: mobileW * 5 / 100,
                                                // marginBottom: mobileH * 0.3 / 100,
                                                marginRight: mobileW * 1 / 100
                                            }} ></View>
    
                                            <Text style={{
                                                fontSize: mobileW * 3.5 / 100,
                                                fontFamily: Font.FontSemiBold,
                                                color: item.booking_status == 0 ? Colors.pendind_color : (item.booking_status == 1 ? Colors.inprogress_color : (item.booking_status == 2 ? Colors.complete_color : Colors.cancelled_color)),
                                            }} >{item.booking_status == 0 ? Lang_chg.Pending_text[config.language] : (item.booking_status == 1 ? Lang_chg.Inprogress_text[config.language] : (item.booking_status == 2 ? Lang_chg.completedTxt[config.language] : Lang_chg.cancelledTxt[config.language]))}</Text>
                                        </View>
    
                                    </View>
    
                                    {/* ======pickUP and Drop Off location======== */}
    
                                    <View style={{
                                        flexDirection: 'row',
                                        // alignItems: 'center',
                                        marginTop: mobileH * 1.5 / 100,
    
                                    }}>
    
                                        <View style={{
                                            marginTop: mobileH * 1 / 100,
                                            width: mobileW * 8 / 100,
    
                                        }}>
                                            <Image source={localimag.select_location} style={{
                                                height: mobileH * 8 / 100,
                                                width: mobileW * 8 / 100,
                                                resizeMode: 'contain',
                                                // backgroundColor: 'red'
                                            }}></Image>
                                        </View>
    
                                        <View style={{
                                            width: mobileW * 85 / 100,
                                            
                                        }}>
    
                                            <Text style={{
                                                fontSize: mobileW * 3 / 100,
                                                fontFamily: Font.FontMedium,
                                                color: Colors.placeholder_color,
                                                textAlign : config.language == 1 ? 'left' : 'left',
                                            }}>{Lang_chg.pickupTxt[config.language]}</Text>
    
                                            <Text style={{
                                                fontSize: mobileW * 3 / 100,
                                                fontFamily: Font.FontMedium,
                                                color: Colors.black_color,
                                                textAlign : config.language == 1 ? 'left' : 'left',
                                   
                                                width : mobileW * 82/100
                                            }}>{item.pickup_location}</Text>
    
                                            <Text style={{
                                                fontSize: mobileW * 3 / 100,
                                                fontFamily: Font.FontMedium,
                                                color: Colors.placeholder_color,
                                                marginTop: mobileH * 2 / 100,
                                                textAlign : config.language == 1 ? 'left' : 'left',
                                            }} >{Lang_chg.dropOff_txt[config.language]}</Text>
    
    
                                            {/* ==========Type========= */}
    
                                            <View style={{
                                                flexDirection: "row",
                                                alignItems: 'center',
                                                justifyContent: 'space-between',
                                                marginRight: mobileW * 2.5 / 100
                                            }}>
    
                                                <Text style={{
    
                                                    fontSize: mobileW * 3 / 100,
                                                    fontFamily: Font.FontMedium,
                                                    color: Colors.black_color,
                                                    textAlign : config.language == 1 ? 'left' : 'left',
                                                  
                                                    width : mobileW * 68/100
                                                }}>{item.dropup_loaction}</Text>
    
                                                <View style={{
                                                    height: mobileH * 2.7 / 100,
                                                    width: mobileW * 15 / 100,
                                                    backgroundColor: Colors.typeBackgroundColor,
                                                    borderRadius: mobileW * 0.5 / 100,
                                                    borderWidth: mobileW * 0.1 / 100,
                                                    borderStyle: 'dashed',
                                                    borderColor: Colors.typeBorderColor,
                                                    alignItems: 'center',
                                                    justifyContent: 'center'
                                                }}>
    
                                                    <Text style={{
    
                                                        fontSize: mobileW * 2.5 / 100,
                                                        fontFamily: Font.FontMedium,
                                                        color: Colors.inprogress_color,
    
                                                    }}>{item.payment_type == 0 ? Lang_chg.online_txt[config.language] : Lang_chg.Cash[config.language]}</Text>
                                                </View>
    
                                            </View>
    
                                        </View>
                                    </View>
    
                                </TouchableOpacity>
                                }
    
                            /> : 

                            <View style={{
                                flex: 1,
                                justifyContent: 'center',
                                alignItems: 'center',
                                height: mobileH * 80 / 100
                            }}>
                                {/* <Text style={{ color: Colors.black_color, fontSize: mobileW * 5 / 100, fontFamily: Font.FontSemiBold, marginTop: mobileH * 0.5 / 100 }}>No Bookings Available</Text> */}
                                <Text style={{ color: Colors.black_color, fontSize: mobileW * 5 / 100, fontFamily: Font.FontSemiBold, marginTop: mobileH * 0.5 / 100 }}>{Lang_chg.noBookingAvailable[config.language]}</Text>
                            </View>

                            }
                        

                    </KeyboardAwareScrollView>
                </SafeAreaView>

            </View>

        )
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.whiteColor
    },
    mainContainer: {
        // flexDirection: 'row',
        width: mobileW * 95 / 100,
        alignItems: 'center',
        alignSelf: 'center',
        marginTop: mobileH * 2 / 100,
        borderRadius: mobileW * 2 / 100,
        backgroundColor: Colors.whiteColor,
        paddingVertical: mobileH * 2 / 100,
        paddingHorizontal: mobileW * 2 / 100,

        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.27,
        shadowRadius: 4.65,

        elevation: 6,
    }
})
export default MyBookings