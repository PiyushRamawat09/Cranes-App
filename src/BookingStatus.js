import React, {Component} from 'react';
import {
  Text,
  BackHandler,
  RefreshControl,
  ActivityIndicator,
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
  localimag,
} from './Provider/utilslib/Utils';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import StarRating from 'react-native-star-rating';
import LinearGradient from 'react-native-linear-gradient';
import {Linking} from 'react-native';

export default class BookingStatus extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {
      modal: false,
      status: true,

      booking_number: '',
      pickup_location: '',
      dropup_loaction: '',
      towing_detail: '',
      total_distance: '',
      total_amount: '',
      transaction_id: '',
      payment_type: '',
      status1: 0,
      driver_name: '',
      driver_image: '',
      driver_mobile: '',
      reject_reason: '',
      driver_id: '',
      rating: '',
      driver_id: '',
      bookingID: this.props.route.params.bookingID,
      userId: '',
      show_status:false,
      // pageStatus: this.props.route.params.pageStatus,
      pageName: this.props.route.params.pageName,
      refresh: false,
    };
    this._didFocusSubscription = props.navigation.addListener(
      'focus',
      payload =>
        BackHandler.addEventListener('hardwareBackPress', this.handleBackPress),
    );
  }

  componentDidMount() {
    
    consolepro.consolelog('meri booking Id', this.state.bookingID)
    
    
    this.setUserProfile();

    this._willBlurSubscription = this.props.navigation.addListener(
      'blur',
      payload =>
        BackHandler.removeEventListener(
          'hardwareBackPress',
          this.handleBackPress,
        ),
    );

    this.focusListener = this.props.navigation.addListener('focus', () => {
      this.setState({show_status:false,bookingID: this.props.route.params.bookingID,})
      setTimeout(() => {
        this.GetBookingetails();
      }, 300);
      
    });

  }

  handleBackPress = () => {
    this.state.pageName == 'details'
      ? this.props.navigation.navigate('MyBookings')
      : this.props.navigation.goBack();

    return true;
  }; 

  setUserDetails = () => {
    var chatdata = {
      user_id: this.state.userId,
      other_user_id: this.state.driver_id,
      booking_id: this.state.bookingID,
      booking_number: this.state.booking_number,
      other_user_name: this.state.driver_name,
      image: this.state.driver_image,
      booking_number: this.state.booking_number,
    };
    consolepro.consolelog('chatdata', chatdata);
    this.props.navigation.navigate('ChatBooking', {chatdata: chatdata});
  };

  //-----------set user profile details from local------------------------

  setUserProfile = async () => {
    var result = await localStorage.getItemObject('user_arr');
    var userId = result.user_id;
    console.log('result', result);

    this.setState({
      userId: userId,
    });

    if (result != null) {
      this.setState({
        name: result.name,
        // image: config.img_url + result.image,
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
  };

  GetBookingetails = async () => {

    var user_arr = await localStorage.getItemObject('user_arr');
    var userId = user_arr.user_id;

   

    let url =
      config.baseURL +
      'get_booking_details.php?user_id=' +
      userId +
      '&booking_id=' +
      this.state.bookingID;

    consolepro.consolelog('url', url);
    apifuntion
      .getApi(url, 0)
      .then(obj => {
        consolepro.consolelog(obj);
        if (obj.success == 'true') {
          var booking_detail_arr = obj.booking_detail_arr;
          var status1 = booking_detail_arr.status1;
          this.setState({refresh: false, status1: status1});
          consolepro.consolelog('status65', this.state.status1);

          localStorage.setItemObject('booking_detail_arr', booking_detail_arr);

          this.setState({
            pickup_location: booking_detail_arr.pickup_location,
            dropup_loaction: booking_detail_arr.dropup_loaction,
            booking_number: booking_detail_arr.booking_number,
            towing_detail: booking_detail_arr.towing_detail,
            total_distance: booking_detail_arr.total_distance,
            total_amount: booking_detail_arr.total_amount,
            transaction_id: booking_detail_arr.transaction_id,
            payment_type: booking_detail_arr.payment_type,
            driver_name: booking_detail_arr.driver_name,
            driver_mobile: booking_detail_arr.driver_mobile,
            reject_reason: booking_detail_arr.reject_reason,
            driver_id: booking_detail_arr.driver_id,
            rating: booking_detail_arr.rating,

            pickup_latitude: booking_detail_arr.pickup_latitude,
            pickup_longitude: booking_detail_arr.pickup_longitude,
            dropup_latitude: booking_detail_arr.dropup_latitude,
            dropup_longitude: booking_detail_arr.dropup_longitude,
show_status:true,
            driver_id: booking_detail_arr.driver_id,
          });

          if (booking_detail_arr.driver_image != null) {
            this.setState({
              driver_image: config.img_url + booking_detail_arr.driver_image,
            });
          } else {
            this.setState({
              driver_image: '',
            });
          }

          consolepro.consolelog(
            'booking_detail_arr...',
            obj.booking_detail_arr,
          );
        } else {
          this.setState({refresh: false});
          return false;
        }
      })
      .catch(error => {

        consolepro.consolelog('-------- error ------- ' + error);
        msgProvider.alert(
          msgTitle.internet[config.language],
          msgText.networkconnection[config.language],
          false,
        );
      });
  };

  senduserreport = async () => {
    this.setState({modal: false});

    this.props.navigation.navigate('ChatReport', {
      other_user_id: this.state.driver_id,
      booking_id: this.state.bookingID,
      report_type: 0,
    });
  };
  _onRefresh = async () => {
    if (config.app_status == 1) {
      this.setState({
        loaddata: true,
        offset: 0,
      });
      consolepro.consolelog('_onRefresh', '_onRefresh');
      this.setState({refresh: true});

      this.GetBookingetails();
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

        {/* ==============Modal======================= */}

        <Modal
          animationType="slide"
          transparent={true}
          visible={this.state.modal}
          onRequestClose={() => {
            // this.setState({ modal_audioplay: false })
          }}>
          <TouchableOpacity
            activeOpacity={1}
            onPress={() =>
              this.setState({
                modal: false,
              })
            }
            style={{
              flex: 1,
              justifyContent: 'center',
              backgroundColor: '#00000030',
            }}>
            <View
              style={{
                position: 'absolute',
                bottom: (mobileH * 3) / 100,
                alignSelf: 'center',
                alignItems: 'center',
              }}>
              {/* <View style={{
                                height: mobileH * 6.7 / 100,
                                width: mobileW * 90 / 100,
                                backgroundColor: Colors.white_color,
                                alignSelf: 'center',
                                alignItems: 'center',
                                borderRadius: mobileW * 30 / 100,
                                marginTop: mobileH * 2 / 100,
                                justifyContent: 'center'
                            }}>

                                <Text style={{
                                    color: Colors.black_color,
                                    fontSize: mobileW * 4.5 / 100,
                                    fontFamily: Font.FontMedium,
                                    marginLeft: mobileW * 1 / 100,

                                }}>{Lang_chg.select_option_txt[config.language]}</Text>

                            </View> */}

              <TouchableOpacity
                onPress={() => {
                  this.setState({
                    modal: false,
                    status: false,
                  });

                  this.state.status1 == 0
                    ? this.props.navigation.navigate('CancelReason', {
                        bookingID: this.state.bookingID,
                      })
                    : this.senduserreport();
                }}
                activeOpacity={0.7}
                style={{
                  height: (mobileH * 6.7) / 100,
                  width: (mobileW * 90) / 100,
                  backgroundColor: Colors.white_color,
                  alignSelf: 'center',
                  alignItems: 'center',
                  borderRadius: (mobileW * 30) / 100,
                  marginTop: (mobileH * 2) / 100,
                  justifyContent: 'center',
                }}>
                <Text
                  style={{
                    color: Colors.black_color,
                    fontSize: (mobileW * 4.5) / 100,
                    fontFamily: Font.FontMedium,
                    marginLeft: (mobileW * 1) / 100,
                  }}>
                  {this.state.status1 == 0
                    ? Lang_chg.cancelBookingTxt[config.language]
                    : Lang_chg.report_txt[config.language]}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() =>
                  this.setState({
                    modal: false,
                  })
                }
                activeOpacity={0.7}
                style={{
                  height: (mobileH * 6.7) / 100,
                  width: (mobileW * 90) / 100,
                  backgroundColor: Colors.header_color,
                  alignSelf: 'center',
                  alignItems: 'center',
                  borderRadius: (mobileW * 30) / 100,
                  marginTop: (mobileH * 2) / 100,
                  justifyContent: 'center',
                }}>
                <Text
                  style={{
                    color: Colors.whiteColor,
                    fontSize: (mobileW * 4.5) / 100,
                    fontFamily: Font.FontMedium,
                    marginLeft: (mobileW * 1) / 100,
                  }}>
                  {Lang_chg.cancel_txt[config.language]}
                </Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </Modal>

        {/* ==============================for header start=================== */}

        <View
          style={{
            width: mobileW,
            backgroundColor: Colors.header_color,
            alignItems: 'center',
          }}>
          <View
            style={{
              backgroundColor: Colors.header_color,
              height: (mobileH * 7.5) / 100,
              flexDirection: 'row',
              alignItems: 'center',
              width: (mobileW * 92) / 100,
              justifyContent: 'space-between',
            }}>
            <TouchableOpacity
              onPress={() => {
                this.setState({
                  status: false,
                });

                {
                  this.state.pageName == 'details'
                    ? this.props.navigation.navigate('MyBookings')
                    : this.props.navigation.goBack();
                }
              }}
              activeOpacity={1}
              style={{width: (mobileW * 15) / 100}}>
              <Image
                resizeMode="contain"
                style={{
                  width: (mobileW * 5.5) / 100,
                  height: (mobileW * 5.5) / 100,
                  transform: [
                    config.language == 1 ? {scaleX: -1} : {scaleX: 1},
                  ],
                }}
                source={localimag.header_back}></Image>
            </TouchableOpacity>
            <View
              style={{
                width: (mobileW * 67) / 100,
                alignItems: 'center',
                alignSelf: 'center',
              }}>
              <Text
                style={{
                  fontSize: (mobileW * 5.5) / 100,
                  fontFamily: Font.FontMedium,
                  color: Colors.white_color,
                }}>
                {Lang_chg.details_txt[config.language]}
              </Text>
            </View>
            <TouchableOpacity
              onPress={() =>
                this.setState({
                  modal: true,
                })
              }
              activeOpacity={0.7}
              style={{
                width: (mobileW * 15) / 100,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Image
                resizeMode="contain"
                style={{
                  width: (mobileW * 5.5) / 100,
                  height: (mobileW * 5.5) / 100,
                }}
                source={localimag.white_menu}></Image>
            </TouchableOpacity>
          </View>
        </View>

        {/* ========================header end =============== */}
        {
          this.state.show_status ==true &&
        
        <KeyboardAwareScrollView
          showsVerticalScrollIndicator={false}
          scrollEnabled={true}
          showsHorizontalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={this.state.refresh}
              onRefresh={this._onRefresh}
              tintColor={Colors.theme_color}
              colors={[Colors.theme_color]}
              //tintColor="#fff" titleColor="#fff" colors={[Colors.theme_color, "green", "blue"]}
            />
          }
          contentContainerStyle={{
            width: mobileW,
            alignItems: 'center',
            paddingBottom: (mobileH * 5) / 100,
          }}
          keyboardShouldPersistTaps="handled">
          {/* ==============================for pending booking view================F */}
          <View
            style={{
              width: mobileW,
              paddingVertical: (mobileH * 1.5) / 100,
              alignSelf: 'center',
              backgroundColor: Colors.placeholder_bg_color,
              paddingHorizontal: (mobileW * 4) / 100,
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <Text
              style={{
                fontSize: (mobileW * 4) / 100,
                fontFamily: Font.FontMedium,
                color: Colors.please_color,
                width: (mobileW * 72) / 100,
                textAlign: config.language == 1 ? 'left' : 'left',
              }}>
              {Lang_chg.bookingid[config.language]} {this.state.booking_number}
            </Text>

            <View
              style={{
                alignItems: 'center',
                width: (mobileW * 23) / 100,
                flexDirection: 'row',
                justifyContent: 'center',
              }}>
              <View
                style={{
                  width: (mobileW * 1.5) / 100,
                  height: (mobileW * 1.5) / 100,
                  backgroundColor:
                    this.state.status1 == 0
                      ? Colors.pendind_color
                      : this.state.status1 == 1
                      ? Colors.inprogress_color
                      : this.state.status1 == 2
                      ? Colors.complete_color
                      : Colors.cancelled_color,

                  borderRadius: (mobileW * 5) / 100,
                }}></View>
              <Text
                style={{
                  color:
                    this.state.status1 == 0
                      ? Colors.pendind_color
                      : this.state.status1 == 1
                      ? Colors.inprogress_color
                      : this.state.status1 == 2
                      ? Colors.complete_color
                      : Colors.cancelled_color,
                  fontSize: (mobileW * 3.5) / 100,
                  fontFamily: Font.FontMedium,
                  marginLeft: (mobileW * 1) / 100,
                  textAlign: config.language == 1 ? 'left' : 'left',
                }}>
                {this.state.status1 == 0
                  ? Lang_chg.Pending_text[config.language]
                  : this.state.status1 == 1
                  ? Lang_chg.Inprogress_text[config.language]
                  : this.state.status1 == 2
                  ? Lang_chg.completedTxt[config.language]
                  : Lang_chg.cancelledTxt[config.language]}
              </Text>
            </View>
          </View>
          {/* =======================================for location text=================== */}
          {/* <View style={{ width: mobileW * 95 / 100, alignSelf: 'center', marginTop: mobileH * 2 / 100 }}> */}

          {/*===================================== payment type ================================== */}

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginRight: (mobileW * 2.5) / 100,
              width: (mobileW * 95) / 100,
              alignSelf: 'center',
              marginTop: (mobileH * 2) / 100,
            }}>
            <Text
              style={{
                color: Colors.header_color,
                fontSize: (mobileW * 4.5) / 100,
                fontFamily: Font.FontSemiBold,
                marginLeft: (mobileW * 2.5) / 100,
                textAlign: config.language == 1 ? 'left' : 'left',
              }}>
              {Lang_chg.Location_text[config.language]}
            </Text>

            <View
              style={{
                height: (mobileH * 2.7) / 100,
                width: (mobileW * 15) / 100,
                backgroundColor: Colors.typeBackgroundColor,
                borderRadius: (mobileW * 0.5) / 100,
                borderWidth: (mobileW * 0.1) / 100,
                borderStyle: 'dashed',
                borderColor: Colors.typeBorderColor,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Text
                style={{
                  fontSize: (mobileW * 2.5) / 100,
                  fontFamily: Font.FontMedium,
                  color: Colors.inprogress_color,
                  textAlign: config.language == 1 ? 'left' : 'left',
                }}>
                {this.state.payment_type == 0
                  ? Lang_chg.online_txt[config.language]
                  : Lang_chg.Cash[config.language]}
              </Text>
            </View>
          </View>

          {/* </View> */}

          {/* ====================for dotted view============== */}
          <View
            style={{
              alignSelf: 'center',
              width: (mobileW * 90) / 100,
              flexDirection: 'row',
              marginTop: (mobileH * 2.5) / 100,
            }}>
            <View
              style={{
                width: (mobileW * 11) / 100,
                marginTop: (mobileH * 2) / 100,
              }}>
              <Image
                resizeMode="contain"
                source={localimag.select_location}
                style={{
                  width: (mobileW * 8) / 100,
                  height: (mobileW * 21) / 100,
                  marginTop: (mobileH * 1) / 100,
                }}></Image>
            </View>
            {/* ============ */}
            <View style={{width: (mobileW * 73) / 100}}>
              <Text
                style={{
                  color: Colors.pickup_text_color,
                  fontSize: (mobileW * 3.3) / 100,
                  fontFamily: Font.FontMedium,
                  textAlign: config.language == 1 ? 'left' : 'left',
                }}>
                {Lang_chg.Pick_up_text[config.language]}
              </Text>
              <Text
                style={{
                  color: Colors.black_color,
                  fontSize: (mobileW * 3.5) / 100,
                  fontFamily: Font.FontMedium,
                  marginTop: (mobileH * 0.3) / 100,
                  textAlign: config.language == 1 ? 'left' : 'left',
                }}>
                {this.state.pickup_location}
              </Text>

              <View
                style={{
                  width: (mobileW * 73) / 100,
                  alignSelf: 'center',
                  borderBottomWidth: 0.5,
                  borderColor: Colors.detail_border_color,
                  marginTop: (mobileH * 1) / 100,
                }}></View>

              <Text
                style={{
                  color: Colors.pickup_text_color,
                  fontSize: (mobileW * 3.3) / 100,
                  fontFamily: Font.FontMedium,
                  marginTop: (mobileH * 2.8) / 100,
                  textAlign: config.language == 1 ? 'left' : 'left',
                }}>
                {Lang_chg.Drop_off_text[config.language]}
              </Text>
              <Text
                style={{
                  color: Colors.black_color,
                  fontSize: (mobileW * 3.5) / 100,
                  fontFamily: Font.FontMedium,
                  marginTop: (mobileH * 0.3) / 100,
                  textAlign: config.language == 1 ? 'left' : 'left',
                }}>
                {this.state.dropup_loaction}
              </Text>

              <View
                style={{
                  width: (mobileW * 73) / 100,
                  alignSelf: 'center',
                  borderBottomWidth: 0.5,
                  borderColor: Colors.detail_border_color,
                  marginTop: (mobileH * 1) / 100,
                }}></View>
            </View>
          </View>

          {/* =======================================for Towing Text text=================== */}
          <View
            style={{
              width: (mobileW * 95) / 100,
              alignSelf: 'center',
              marginTop: (mobileH * 2.7) / 100,
            }}>
            <Text
              style={{
                color: Colors.header_color,
                fontSize: (mobileW * 4.5) / 100,
                fontFamily: Font.FontSemiBold,
                marginLeft: (mobileW * 1) / 100,
                textAlign: config.language == 1 ? 'left' : 'left',
              }}>
              {Lang_chg.Towing_Type_text[config.language]}
            </Text>
          </View>
          {/* ============================== */}
          <View
            style={{
              alignSelf: 'center',
              width: (mobileW * 90) / 100,
              flexDirection: 'row',
              marginTop: (mobileH * 1.5) / 100,
            }}>
            <View style={{width: (mobileW * 22) / 100}}>
              <Image
                resizeMode="cover"
                source={{
                  uri: config.img_url + this.state.towing_detail['image'],
                }}
                style={{
                  width: (mobileW * 20) / 100,
                  height: (mobileW * 20) / 100,
                  borderRadius: (mobileW * 30) / 100,
                }}></Image>
            </View>
            {/* ============ */}
            <View
              style={{width: (mobileW * 68) / 100, justifyContent: 'center'}}>
              <View
                style={{
                  alignSelf: 'center',
                  width: (mobileW * 68) / 100,
                  justifyContent: 'space-between',
                  flexDirection: 'row',
                }}>
                <Text
                  style={{
                    color: Colors.black_color,
                    fontSize: (mobileW * 4) / 100,
                    fontFamily: Font.FontSemiBold,
                    width: (mobileW * 39) / 100,
                    textAlign: config.language == 1 ? 'left' : 'left',
                  }}>
                  {config.language == 1
                    ? this.state.towing_detail['title_arabic']
                    : this.state.towing_detail['title']}
                </Text>
                <Text
                  style={{
                    color: Colors.header_color,
                    fontSize: (mobileW * 3.8) / 100,
                    fontFamily: Font.FontSemiBold,
                    textAlign: config.language == 1 ? 'left' : 'left',
                  }}>{`${this.state.towing_detail['price']}/Km IQD`}</Text>
              </View>
              <Text
                style={{
                  color: Colors.please_color,
                  fontSize: (mobileW * 3.5) / 100,
                  fontFamily: Font.FontMedium,
                  marginTop: (mobileH * 0.6) / 100,
                  textAlign: config.language == 1 ? 'left' : 'left',
                }}>
                {config.language == 1
                  ? this.state.towing_detail['description_arabic']
                  : this.state.towing_detail['description']}
              </Text>
            </View>
          </View>
          {/* =======================================for Billing Details text=================== */}
          <View
            style={{
              width: (mobileW * 93) / 100,
              alignSelf: 'center',
              marginTop: (mobileH * 2.8) / 100,
            }}>
            <Text
              style={{
                color: Colors.header_color,
                fontSize: (mobileW * 4.5) / 100,
                fontFamily: Font.FontSemiBold,
                textAlign: config.language == 1 ? 'left' : 'left',
              }}>
              {Lang_chg.billDetails[config.language]}
            </Text>
          </View>

          <View
            style={{
              alignSelf: 'center',
              width: (mobileW * 93) / 100,
              justifyContent: 'space-between',
              flexDirection: 'row',
              marginTop: (mobileH * 2) / 100,
              paddingVertical: (mobileH * 0.8) / 100,
              borderBottomWidth: 1,
              borderBottomColor: Colors.detail_border_color,
            }}>
            <Text
              style={{
                color: Colors.black_color,
                fontSize: (mobileW * 3.8) / 100,
                fontFamily: Font.FontSemiBold,
                textAlign: config.language == 1 ? 'left' : 'left',
              }}>
              {Lang_chg.totalKms[config.language]}
            </Text>
            <Text
              style={{
                color: Colors.black_color,
                fontSize: (mobileW * 3.7) / 100,
                fontFamily: Font.FontMedium,
                textAlign: config.language == 1 ? 'left' : 'left',
              }}>{`${this.state.total_distance} Kms`}</Text>
          </View>
          <View
            style={{
              alignSelf: 'center',
              width: (mobileW * 93) / 100,
              justifyContent: 'space-between',
              flexDirection: 'row',
              marginTop: (mobileH * 2) / 100,
              paddingVertical: (mobileH * 0.8) / 100,
              borderBottomWidth: 1,
              borderBottomColor: Colors.detail_border_color,
            }}>
            <Text
              style={{
                color: Colors.black_color,
                fontSize: (mobileW * 3.8) / 100,
                fontFamily: Font.FontSemiBold,
                textAlign: config.language == 1 ? 'left' : 'left',
              }}>
              {Lang_chg.total_price[config.language]}
            </Text>
            <View>
              <Text
                style={{
                  color: Colors.black_color,
                  fontSize: (mobileW * 3.7) / 100,
                  fontFamily: Font.FontMedium,
                  textAlign: 'right',
                }}>{`${this.state.total_amount} IQD`}</Text>
              {/* <Text
                style={{
                  color: Colors.header_color,
                  fontSize: (mobileW * 3) / 100,
                  fontFamily: Font.FontMedium,
                  marginTop: (mobileH * 0.5) / 100,
                  textAlign: config.language == 1 ? 'left' : 'left',
                }}>
                {Lang_chg.tranasaction_id_txt[config.language]}:{' '}
                {this.state.transaction_id}
              </Text> */}
            </View>
          </View>

          {/* ============================for Driver details view================ */}

          {this.state.status1 == 1 ? (
            <>
              <View
                style={{
                  width: mobileW,
                  alignSelf: 'center',
                  marginTop: (mobileH * 2.8) / 100,
                  backgroundColor: Colors.placeholder_bg_color,
                  paddingHorizontal: (mobileW * 4) / 100,
                  paddingVertical: (mobileH * 1) / 100,
                }}>
                <Text
                  style={{
                    color: Colors.header_color,
                    fontSize: (mobileW * 4.5) / 100,
                    fontFamily: Font.FontSemiBold,
                    textAlign: config.language == 0 ? 'left' : 'left',
                  }}>
                  {Lang_chg.driver_Details_text[config.language]}
                </Text>
                {/* ============ */}
                <View
                  style={{
                    alignSelf: 'center',
                    width: (mobileW * 93) / 100,
                    justifyContent: 'space-between',
                    flexDirection: 'row',
                    marginTop: (mobileH * 1) / 100,
                    paddingVertical: (mobileH * 0.8) / 100,
                  }}>
                  <View style={{width: (mobileW * 10) / 100}}>
                    <Image
                      resizeMode="cover"
                      source={
                        this.state.driver_image != ''
                          ? {uri: this.state.driver_image}
                          : localimag.userplaceholder
                      }
                      style={{
                        width: (mobileW * 9) / 100,
                        height: (mobileW * 9) / 100,
                        borderRadius: (mobileW * 15) / 100,
                      }}></Image>
                  </View>
                  {/* ============ */}
                  <View
                    style={{
                      width: (mobileW * 82) / 100,
                      flexDirection: 'row',
                      marginTop: (mobileH * 1) / 100,
                    }}>
                    <Text
                      style={{
                        color: Colors.black_color,
                        fontSize: (mobileW * 3.8) / 100,
                        fontFamily: Font.FontSemiBold,
                        width: (mobileW * 65) / 100,
                        textAlign: config.language == 1 ? 'left' : 'left',
                      }}>
                      {this.state.driver_name}
                    </Text>
                    <View
                      style={{
                        width: (mobileW * 20) / 100,
                        flexDirection: 'row',
                      }}>
                      <TouchableOpacity
                        activeOpacity={0.7}
                        onPress={() => this.setUserDetails()}>
                        <Image
                          resizeMode="cover"
                          source={localimag.chat_icon}
                          style={{
                            width: (mobileW * 6.8) / 100,
                            height: (mobileW * 6.8) / 100,
                          }}></Image>
                      </TouchableOpacity>

                      <TouchableOpacity
                        activeOpacity={0.7}
                        onPress={() => {
                          Linking.openURL(
                            `tel: +964${this.state.driver_mobile}`,
                          );
                        }}>
                        <Image
                          resizeMode="cover"
                          source={localimag.phone_icon}
                          style={{
                            width: (mobileW * 6.8) / 100,
                            height: (mobileW * 6.8) / 100,
                            marginLeft: (mobileW * 2) / 100,
                          }}></Image>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </View>

              {/*===================Track Location================= */}

              <TouchableOpacity
                onPress={() =>
                  this.props.navigation.navigate('Map', {
                    dropup_longitude: this.state.dropup_longitude,
                    dropup_latitude: this.state.dropup_latitude,
                    pickup_latitude: this.state.pickup_latitude,
                    pickup_longitude: this.state.pickup_longitude,

                    driver_id: this.state.driver_id,
                  })
                }
                activeOpacity={0.7}
                style={{
                  borderWidth: 0.8,
                  // borderRadius: mobileW * 20 / 100,
                  borderColor: Colors.whiteColor,
                  marginTop: (mobileH * 4) / 100,
                  height: (mobileH * 6.2) / 100,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: Colors.trackLocation_backgroundColor,
                  width: (mobileW * 85) / 100,
                  alignSelf: 'center',
                  flexDirection: 'row',
                  borderStyle: 'dashed',
                  borderColor: Colors.header_color,
                }}>
                <Text
                  style={{
                    color: Colors.header_color,
                    fontSize: (mobileW * 4) / 100,
                    fontFamily: Font.FontMedium,
                  }}>
                  {Lang_chg.track_location_txt[config.language]}
                </Text>
              </TouchableOpacity>
            </>
          ) : this.state.status1 == 2 ? (
            <>
              {/*====================================== Complete Details ======================= */}

              {/* ============================for Driver details view================ */}
              <View
                style={{
                  width: mobileW,
                  alignSelf: 'center',
                  marginTop: (mobileH * 4) / 100,
                  backgroundColor: Colors.placeholder_bg_color,
                  paddingHorizontal: (mobileW * 4) / 100,
                  paddingVertical: (mobileH * 1) / 100,
                }}>
                <Text
                  style={{
                    color: Colors.header_color,
                    fontSize: (mobileW * 4.5) / 100,
                    fontFamily: Font.FontSemiBold,
                    textAlign: config.language == 1 ? 'left' : 'left',
                  }}>
                  {Lang_chg.driver_Details_text[config.language]}
                </Text>
                {/* ============ */}
                <View
                  style={{
                    alignSelf: 'center',
                    width: (mobileW * 93) / 100,
                    justifyContent: 'space-between',
                    flexDirection: 'row',
                    marginTop: (mobileH * 1) / 100,
                    paddingVertical: (mobileH * 0.8) / 100,
                  }}>
                  <View style={{width: (mobileW * 10) / 100}}>
                    <Image
                      resizeMode="cover"
                      source={
                        this.state.driver_image != ''
                          ? {uri: this.state.driver_image}
                          : localimag.userplaceholder
                      }
                      style={{
                        width: (mobileW * 9) / 100,
                        height: (mobileW * 9) / 100,
                        borderRadius: (mobileW * 15) / 100,
                      }}></Image>
                  </View>
                  {/* ============ */}
                  <View
                    style={{
                      width: (mobileW * 82) / 100,
                      flexDirection: 'row',
                      marginTop: (mobileH * 1) / 100,
                    }}>
                    <Text
                      style={{
                        color: Colors.black_color,
                        fontSize: (mobileW * 3.8) / 100,
                        fontFamily: Font.FontSemiBold,
                        width: (mobileW * 63) / 100,
                        textAlign: config.language == 1 ? 'left' : 'left',
                      }}>
                      {this.state.driver_name}
                    </Text>
                  </View>
                </View>
              </View>

              {this.state.rating == 'NA' ? (
                <TouchableOpacity
                  onPress={() =>
                    this.props.navigation.navigate('Ratenow', {
                      driver_name: this.state.driver_name,
                      driver_image: this.state.driver_image,
                      bookingID: this.state.bookingID,
                      driver_id: this.state.driver_id,
                    })
                  }
                  activeOpacity={0.7}>
                  <LinearGradient
                    colors={['#4264AA', '#324B80']}
                    style={{
                      borderWidth: 1,
                      borderRadius: (mobileW * 20) / 100,
                      borderColor: Colors.whiteColor,
                      marginTop: (mobileH * 3.5) / 100,
                      height: (mobileH * 6.2) / 100,
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: Colors.btn_background,
                      width: (mobileW * 82) / 100,
                      alignSelf: 'center',
                    }}>
                    <Text
                      style={{
                        color: Colors.whiteColor,
                        fontSize: (mobileW * 4) / 100,
                        fontFamily: Font.FontMedium,
                      }}>
                      {Lang_chg.rateNowTxt[config.language]}
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              ) : (
                <View>
                  <View
                    style={{
                      width: (mobileW * 93) / 100,
                      alignSelf: 'center',
                      marginTop: (mobileH * 2) / 100,
                    }}>
                    <Text
                      style={{
                        fontSize: (mobileW * 3) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.theme_color,
                      }}>
                      {Lang_chg.yourReviewstxt[config.language]}
                    </Text>
                  </View>

                  <View
                    style={{
                      width: (mobileW * 93) / 100,
                      marginTop: (mobileH * 0.5) / 100,
                      flexDirection: 'row',
                      alignSelf: 'center',
                      // backgroundColor: 'red'
                      alignItems: 'center',
                      // justifyContent: 'center',
                    }}>
                    <StarRating
                      fullStar={localimag.ActiveStar}
                      emptyStar={localimag.deactivestar}
                      maxStars={5}
                      starSize={(mobileW * 3.5) / 100}
                      rating={this.state.rating.rating}
                      containerStyle={{width: (mobileW * 20) / 100}}
                    />
                    <Text
                      style={{
                        color: Colors.black_color,
                        fontFamily: Font.FontSemiBold,
                        fontSize: (mobileW * 3) / 100,
                        marginLeft: (mobileW * 3) / 100,
                        width: (mobileW * 37) / 100,
                        textAlign: config.language == 1 ? 'left' : 'left',
                      }}>
                      {`(${this.state.rating.rating})`}
                    </Text>

                    <Text
                      style={{
                        color: Colors.pickup_text_color,
                        fontFamily: Font.FontSemiBold,
                        fontSize: (mobileW * 2.5) / 100,
                        marginLeft: (mobileW * 3) / 100,
                        textAlign: config.language == 1 ? 'left' : 'left',
                      }}>
                      {this.state.rating.createtime_get}
                    </Text>
                  </View>

                  <View
                    style={{
                      width: (mobileW * 93) / 100,
                      alignSelf: 'center',
                      marginTop: (mobileH * 1) / 100,
                    }}>
                    <Text
                      style={{
                        fontSize: (mobileW * 3.2) / 100,
                        fontFamily: Font.FontMedium,
                        color: Colors.black_color,
                        lineHeight: (mobileH * 2.5) / 100,
                      }}>
                      {this.state.rating.review}
                    </Text>
                  </View>
                </View>
              )}
            </>
          ) : this.state.status1 == 3 ? (
            <>
              {/* ==========================Cancel Details ====================================== */}
              {/* ============================for Driver details view================ */}
              <View
                style={{
                  width: mobileW,
                  alignSelf: 'center',
                  marginTop: (mobileH * 4) / 100,
                  backgroundColor: Colors.placeholder_bg_color,
                  paddingHorizontal: (mobileW * 4) / 100,
                  paddingVertical: (mobileH * 1) / 100,
                }}>
                <Text
                  style={{
                    color: Colors.cancelled_color,
                    fontSize: (mobileW * 3) / 100,
                    fontFamily: Font.FontMedium,
                    textAlign: config.language == 1 ? 'left' : 'left',
                  }}>
                  {Lang_chg.cancellationReasontxt[config.language]}
                </Text>
                <Text
                  style={{
                    color: Colors.black_color,
                    fontSize: (mobileW * 3) / 100,
                    fontFamily: Font.FontMedium,
                    textAlign: 'justify',
                    marginTop: (mobileH * 0.5) / 100,
                    lineHeight: (mobileH * 2) / 100,
                    textAlign: config.language == 1 ? 'left' : 'left',
                  }}>
                  {this.state.reject_reason}
                </Text>
              </View>
            </>
          ) : null}
        </KeyboardAwareScrollView>
  }
      </SafeAreaView>
    );
  }
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: Colors.whiteColor,
  },
});
