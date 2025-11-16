import React, {Component} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  FlatList,
  ImageBackground,
  TouchableOpacity,
  Keyboard,
  Alert,
  PermissionsAndroid,
  Linking,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Colors, Font} from './Provider/Colorsfont';
import {StatusBar} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {
  pushnotification,
  Lang_chg,
  apifuntion,
  config,
  consolepro,
  localimag,
  localStorage,
  mobileH,
  mobileW,
  msgProvider,
  msgText,
  msgTitle,
} from './Provider/utilslib/Utils';

import Carousel from 'react-native-banner-carousel';
import {TextInput} from 'react-native-gesture-handler';
import LinearGradient from 'react-native-linear-gradient';
import {BackHandler} from 'react-native';
import {Modal} from 'react-native';

import Geolocation from '@react-native-community/geolocation';
import MapView, {Marker, PROVIDER_GOOGLE, Polyline} from 'react-native-maps';
import {GooglePlacesAutocomplete} from 'react-native-google-places-autocomplete';
import HideWithKeyboard from 'react-native-hide-with-keyboard';
import MapViewDirections from 'react-native-maps-directions';

const BannerWidth = mobileW;
const BannerHeight = (mobileW * 10) / 100;

export default class Home extends Component {
  _didFocusSubscription;
  _willBlurSubscription;

  constructor(props) {
    super(props);
    this.state = {
      search: '',
      pickup: '',
      dropOff: '',
      pickupmodal: false,
      dropupmodal: false,

      loading: false,
      modalVisible1: false,
      latitude: config.latitude,
      longitude: config.longitude,
      // latdelta: '0.0122',
      // longdelta: '0.0421',
      latdelta: '0.00921',
      longdelta: '0.00094',
      isConnected: true,
      addressbar: false,
      addressbar2: false,
      addressselected: 'Search',
      makermove: 0,
      username: '',
      address: '',
      address_map: '',
      continue_btn: false,
      address_get: '',

      pick_up_location: '',
      drop_up_location: '',
      cordinate_arr: 'NA',
      distance: 0,

      adminNumber: '',

      get_status : 0,
    };

    this.getlatlong();

    this.mapView = null;

  }

  componentDidMount() {
    pushnotification.redirectfun(this.props);

    this.getlatlong();

    // this.trackLocation();
    this._didFocusSubscription = this.props.navigation.addListener(
      'focus',
      payload => {
     
        this.GetAdminDetail();

        this.setState({
          pick_up_location : '',
          drop_up_location : '',
          pick_up_lat : '',
          pick_up_long : '',
          drop_up_lat : '',
          drop_up_long : '',
          get_status : 0,
          cordinate_arr: 'NA',

        })
       
        BackHandler.addEventListener('hardwareBackPress', this.handleBackPress);
      },




    );
    // this.getlatlong();
    this.GetAdminDetail();

    this._willBlurSubscription = this.props.navigation.addListener(
      'blur',
      payload => {
        BackHandler.removeEventListener(
          'hardwareBackPress',
          this.handleBackPress,
        );
      },
    );
  }

  // =================== Immediate Assistance Function ========================= //

  GetAdminDetail = async () => {
    var user_arr = await localStorage.getItemObject('user_arr');
    var userId = user_arr.user_id;

    consolepro.consolelog('User ID...', userId);

    let url = config.baseURL + 'immediate_assistance.php?user_id=' + userId;

    consolepro.consolelog('url', url);
    apifuntion
      .getApi(url, 1)
      .then(obj => {
        consolepro.consolelog(obj);
        if (obj.success == 'true') {
          var adminNumber = obj.mobile;

          this.setState({
            adminNumber: adminNumber,
          });

          consolepro.consolelog('Admin Number', this.state.adminNumber);
        } else {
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

  //====Track Location=============

  trackLocation = () => {
    let cordinate_arr = [];

    cordinate_arr = [
      {
        latitude: parseFloat(this.state.pick_up_lat),
        longitude: parseFloat(this.state.pick_up_long),
      },
      {
        latitude: parseFloat(this.state.drop_up_lat),
        longitude: parseFloat(this.state.drop_up_long),
      },
    ];

    this.setState({cordinate_arr: cordinate_arr});

    global.pickupLat = this.state.pick_up_lat;
    global.pickupLong = this.state.pick_up_long;
    (global.dropupLat = this.state.drop_up_lat),
      (global.dropupLong = this.state.drop_up_long);

    consolepro.consolelog('cordinate_arr', cordinate_arr);
  };

  // ========Map configuration========== //

  callLocation = async that => {
    // this.setState({ loading: true })
    localStorage.getItemObject('position').then(position => {
      console.log('position', position);
      if (position != null) {
        var pointcheck1 = 0;
        this.getalldata(position);
        Geolocation.getCurrentPosition(
          //Will give you the current location
          position => {
            localStorage.setItemObject('position', position);
            this.getalldata(position);
            pointcheck1 = 1;
          },
          error => {
            let position = {
              coords: {latitude: config.latitude, longitude: config.longitude},
            };

            this.getalldata(position);
          },
          {enableHighAccuracy: true, timeout: 1500000, maximumAge: 100000},
        );
        that.watchID = Geolocation.watchPosition(position => {
          //Will give you the location on location change
          console.log('data', position);

          if (pointcheck1 != 1) {
            localStorage.setItemObject('position', position);
            this.getalldata(position);
          }
        });
      } else {
        console.log('helo gkjodi');
        var pointcheck = 0;
        Geolocation.getCurrentPosition(
          //Will give you the current location
          position => {
            localStorage.setItemObject('position', position);

            this.getalldata(position);
            pointcheck = 1;
          },
          error => {
            let position = {
              coords: {latitude: config.latitude, longitude: config.longitude},
            };

            this.getalldata(position);
          },
          {enableHighAccuracy: true, timeout: 1500000, maximumAge: 100000},
        );
        that.watchID = Geolocation.watchPosition(position => {
          //Will give you the location on location change
          console.log('data', position);

          if (pointcheck != 1) {
            localStorage.setItemObject('position', position);
            this.getalldata(position);
          }
        });
      }
    });
  };

  getlatlong = async () => {
    consolepro.consolelog('I am in get lat long');

    let permission = await localStorage.getItemString('permission');
    if (permission != 'denied') {
      var that = this;
      //Checking for the permission just after component loaded
      if (Platform.OS === 'ios') {
        this.callLocation(that);
      } else {
        // this.callLocation(that);
        async function requestLocationPermission() {
          try {
            const granted = await PermissionsAndroid.request(
              PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
              {
                title: 'Location Access Required',
                message: 'This App needs to Access your location',
              },
            );
            console.log('granted', PermissionsAndroid.RESULTS.GRANTED);
            if (granted === PermissionsAndroid.RESULTS.GRANTED) {
              that.callLocation(that);
            } else {
              let position = {
                coords: {
                  latitude: that.state.latitude,
                  longitude: that.state.longitude,
                },
              };
              localStorage.setItemString('permission', 'denied');
              that.getalldata(position);
            }
          } catch (err) {
            console.warn(err);
          }
        }
        requestLocationPermission();
      }
    } else {
      let position = {
        coords: {latitude: config.latitude, longitude: config.longitude},
      };
      this.getalldata(position);
    }
  };
  getalldata = position => {
    let longitude = position.coords.longitude;
    let latitude = position.coords.latitude;
    console.log('positionlatitude', latitude);
    console.log('positionlongitude', longitude);

    this.setState({latitude: latitude, longitude: longitude, loading: false});
    let event = {
      latitude: latitude,
      longitude: longitude,
      latitudeDelta: this.state.latdelta,
      longitudeDelta: this.state.longdelta,
    };
    this.getadddressfromlatlong(event);
    // setTimeout(() => {
    //     global.props.hideLoader();
    // }, 300);

    //  if(address_map!='NA')
    //  {
    //    this.setState({latitude:address_map.latitude,longitude:address_map.longitude})
    //  }
    //  else if(filter_address!='NA')
    //  {
    //    this.setState({latitude:filter_address.latitude,longitude:filter_address.longitude})
    //  }
    //  else{
    //       this.setState({latitude:latitude,longitude:longitude})
    //  }
  };

  setMapRef = map => {
    this.map = map;
  };
  getCoordinates = region => {
    return {
      latitude: parseFloat(this.state.latitude),
      longitude: parseFloat(this.state.longitude),
      latitudeDelta: parseFloat(this.state.latdelta),
      longitudeDelta: parseFloat(this.state.longdelta),
    };
  };

  getadddressfromlatlong = event => {
    if (this.state.makermove != 0) {
      fetch(
        'https://maps.googleapis.com/maps/api/geocode/json?address=' +
          event.latitude +
          ',' +
          event.longitude +
          '&key=' +
          config.mapkey +
          '&language=' +
          config.maplanguage,
      )
        .then(response => response.json())
        .then(resp => {
          let responseJson = resp.results[0];
          let city = '';
          let administrative_area_level_1 = '';
          for (let i = 0; i < responseJson.address_components.length; i++) {
            if (responseJson.address_components[i].types[0] == 'locality') {
              city = responseJson.address_components[i].long_name;
              break;
            } else if (
              responseJson.address_components[i].types[0] ==
              'administrative_area_level_2'
            ) {
              city = responseJson.address_components[i].long_name;
            }
          }
          for (let j = 0; j < responseJson.address_components.length; j++) {
            if (
              responseJson.address_components[j].types[0] ==
              'administrative_area_level_1'
            ) {
              administrative_area_level_1 =
                responseJson.address_components[j].long_name;
            }
          }

          let details = responseJson;
          let data2 = {
            latitude: details.geometry.location.lat,
            longitude: details.geometry.location.lng,
            address: details.formatted_address,
            city: city,
            administrative_area_level_1: administrative_area_level_1,
          };
          // address_map = data2
          // filter_address = data2
          // consolepro.consolelog('responseJson1234', address_map)
          this.GooglePlacesRef && this.GooglePlacesRef.setAddressText('');
          this.setState({
            latdelta: event.latitudeDelta,
            longdelta: event.longitudeDelta,
            latitude: event.latitude,
            longitude: event.longitude,
            addressselected: details.formatted_address,
            address_get: details.formatted_address,
           
          });
          if(this.state.get_status==1){
            this.setState({pick_up_location:details.formatted_address,
              pick_up_lat: event.latitude,
              pick_up_long : event.longitude,
              drop_up_location : ''
            
            })

            
          }

          consolepro.consolelog('address_get',this.state.address_get)
          //return this.props.locationget(data2);
        });
    } else {
      this.setState({makermove: 1});
    }
  };

  continue_btn = () => {
    Keyboard.dismiss();

    if (config.app_status == 0) {
      //----for prototype----------//
      consolepro.consolelog('iam prototype');
      this.props.navigation.navigate('TowingType');
      return false;
    } else {
      //----for dynamic----------//
      consolepro.consolelog('iam dynamic');
      let {pick_up_location, drop_up_location} = this.state;
      consolepro.consolelog({pick_up_location, drop_up_location});

      // ====================Mobile=================================

      if (pick_up_location.trim().length <= 0) {
        msgProvider.toast(
          msgText.emptypickuplocation[config.language],
          'center',
        );
        return false;
      }

      if (drop_up_location.trim().length <= 0) {
        msgProvider.toast(
          msgText.emptydropuplocation[config.language],
          'center',
        );
        return false;
      }

      var address_get = this.state.address_get;
      global.address = this.state.address_get;

      global.pickup = this.state.pick_up_location;
      global.dropoff = this.state.drop_up_location;

      consolepro.consolelog('address_get236', this.state.address_get);
      consolepro.consolelog('address', address);

      consolepro.consolelog('Pickup Location...', global.pickup);
      consolepro.consolelog('Dropoff Location', global.dropoff);

      this.props.navigation.navigate('TowingType', {
        cordinate_arr: this.state.cordinate_arr,
      });
    }
  };

  goback = () => {
    this.props.navigation.goBack();
  };

  //    for backhandler
  handleBackPress = () => {
    Alert.alert(
      Lang_chg.exit[config.language],
      Lang_chg.do_you_want_exit_txt[config.language],
      [
        {
          text: Lang_chg.no_txt[config.language],
          onPress: () => consolepro.consolelog('Cancel Pressed'),
        },
        {
          text: Lang_chg.yes_txt[config.language],
          onPress: () => BackHandler.exitApp(),
        },
      ],
      {
        cancelable: false,
      },
    ); // works best when the goBack is async
    return true;
  };

  render() {
    return (
      <View style={styles.container}>
        <SafeAreaView style={{flex: 1}}>
          <StatusBar
            barStyle={'dark-content'}
            hidden={false}
            backgroundColor={Colors.whiteColor}
            networkActivityIndicatorVisible={true}
          />

          {/* ========Pickup location Modal================ */}

          <Modal
            animationType="slide"
            transparent
            visible={this.state.pickupmodal}
            // visible={true}
            onRequestClose={() => {
              this.setState({pickupmodal: false});
            }}>
            <SafeAreaView style={{flex: 1, backgroundColor: Colors.whiteColor}}>
              {/* <Logout_modal modalVisible={this.state.logoutModal} setModalVisible={this.logOutModalCloseOpen} /> */}
              <StatusBar
                hidden={false}
                backgroundColor={Colors.whiteColor}
                translucent={false}
                barStyle="dark-content"
                networkActivityIndicatorVisible={true}
              />

              <View style={{flex: 1}}>
                {/* ----------------------------------header -------------------- */}

                <View
                  style={{
                    width: mobileW,
                    alignSelf: 'center',
                    height: (mobileH * 7.5) / 100,
                    backgroundColor: Colors.header_color,
                    justifyContent: 'center',
                  }}>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginTop: (mobileH * 1) / 100,
                    }}>
                    <TouchableOpacity
                      style={{
                        marginLeft: (mobileW * 5) / 100,
                        width: (mobileW * 25) / 100,
                      }}
                      activeOpacity={0.7}
                      onPress={() =>
                        this.setState({
                          pickupmodal: false,
                        })
                      }>
                      <Image
                        source={localimag.header_back}
                        resizeMode="contain"
                        style={{
                          width: (mobileW * 5.5) / 100,
                          height: (mobileW * 5.5) / 100,
                          transform: [
                            config.language == 1 ? {scaleX: -1} : {scaleX: 1},
                          ],
                        }}
                      />
                    </TouchableOpacity>
                    <Text
                      style={{
                        fontSize: (mobileW * 5.5) / 100,
                        color: Colors.whiteColor,
                        fontFamily: Font.FontSemiBold,
                        // marginLeft: mobileW * 2.5 / 100
                        textAlign: 'center',
                        // backgroundColor : 'red'
                      }}>
                      {Lang_chg.pickupLocation[config.language]}
                    </Text>
                  </View>
                </View>
                {/* ----------------------------------header end--------------------*/}

                <View
                  style={{
                    elevation: 1,
                    shadowColor: '#000',
                    shadowOpacity: 0.1,
                    shadowOffset: {width: 1, height: 1},
                    shadowColor: '#000',
                    backgroundColor: Colors.whiteColor,
                    alignSelf: 'center',
                    width: (mobileW * 94) / 100,
                    marginHorizontal: (mobileW * 2) / 100,
                    paddingVertical: (mobileW * 4) / 100,
                    marginVertical: (mobileH * 1) / 100,
                    borderRadius: (mobileW * 1.5) / 100,
                  }}>
                  <View
                    style={{
                      height: '90%',
                      backgroundColor: Colors.whiteColor,
                    }}>
                    <GooglePlacesAutocomplete
                      placeholder={
                        Lang_chg.enteryourPickuplocation[config.language]
                      }
                      minLength={1} // minimum length of text to search
                      autoFocus={false}
                      returnKeyType={'search'} // Can be left out for default return key https://facebook.github.io/react-native/docs/textinput.html#returnkeytype
                      listViewDisplayed={this.state.addressbar2} // true/false/undefined
                      fetchDetails={true}
                      textInputProps={{
                        placeholderTextColor: Colors.placeholderColor_3,
                        // returnKeyType: "search"
                        clearButtonMode: false,
                        textAlign: config.textalign,
                      }}
                      ref={instance => {
                        this.GooglePlacesRef1 = instance;
                      }}
                      renderDescription={row => row.description} // custom description render
                      onPress={(data, details = null) => {
                        // alert('hi pulkit')
                        this.setState({continue_btn: true, pickupmodal: false});
                        console.log('datalocation', details);
                        let city = 'unknown';
                        for (
                          let i = 0;
                          i < details.address_components.length;
                          i++
                        ) {
                          if (
                            details.address_components[i].types[0] == 'locality'
                          ) {
                            city = details.address_components[i].long_name;
                          }
                        }
                        let data2 = {
                          latitude: details.geometry.location.lat,
                          longitude: details.geometry.location.lng,
                          address: details.formatted_address,
                          city: city,
                        };
                        var address_map = data2;
                        var filter_address = data2;
                        Keyboard.dismiss();
                        consolepro.consolelog(
                          'same_district_apply',
                          this.state.same_district_apply,
                        );
                        if (this.state.same_district_apply == true) {
                          this.getCityFromLatLng(
                            1,
                            details.geometry.location.lat,
                            details.geometry.location.lng,
                            config.mapkey,
                          );
                          setTimeout(() => {
                            consolepro.consolelog(
                              'selected_pickup_city',
                              this.state.selected_pickup_city,
                            );
                            consolepro.consolelog(
                              'pickup city',
                              this.state.pickup_city,
                            );

                            if (
                              this.state.pickup_city !=
                              this.state.selected_pickup_city
                            ) {
                              alert(
                                Lang_chg.you_cant_select_txt[config.language],
                              );
                            } else {
                              this.setState({
                                addressbar: true,
                                pick_up_location: details.formatted_address,
                                pick_up_lat: details.geometry.location.lat,
                                pick_up_long: details.geometry.location.lng,
                              });

                              // this.locationget(data2);
                              if (this.state.drop_up_location != '') {
                                this.trackLocation();
                              }
                            }
                          }, 600);

                          console.log(
                            'latlongPickpu121212',
                            this.state.pick_up_lat,
                          );
                          console.log(
                            'latlongPickpu243434',
                            this.state.pick_up_long,
                          );
                        } else {
                          this.setState({
                            addressbar: true,
                            pick_up_location: details.formatted_address,
                            pick_up_lat: details.geometry.location.lat,
                            pick_up_long: details.geometry.location.lng,

                            latitude: details.geometry.location.lat,
                            longitude: details.geometry.location.lng,
                          });

                          // this.locationget(data2);

                          // this.trackLocation()

                          if (this.state.drop_up_location != '') {
                            this.trackLocation();
                          }

                          console.log(
                            'latlongPickpu121212',
                            this.state.pick_up_lat,
                          );
                          console.log(
                            'latlongPickpu243434',
                            this.state.pick_up_long,
                          );
                        }
                      }}
                      // getDefaultValue={() => {
                      //   return  selleraddress!='NA'?selleraddress.address:'' // text input default value
                      // }}
                      query={{
                        // available options: https://developers.google.com/places/web-service/autocomplete
                        key: config.mapkey,
                        language: config.maplanguage,
                        components: 'country:Irq'
                        // language of the results
                        //  types: '(cities)',  default: 'geocode'
                      }}
                      styles={{
                        textInputContainer: {
                          backgroundColor: Colors.whiteColor,
                          // marginTop: 0,
                          // alignSelf: 'center',
                          // // height: mobileH * 4 / 100,
                          // height: 42,
                          // alignItems: 'center',
                          // borderRadius: 0,
                          //  backgroundColor:'red'
                        },
                        textInput: {
                          elevation: 1,
                          shadowColor: '#000',
                          shadowOpacity: 0.1,
                          shadowOffset: {width: 1, height: 1},
                          shadowColor: '#000',
                          alignSelf: 'center',
                          width: (mobileW * 94) / 100,
                          marginHorizontal: (mobileW * 5) / 100,
                          backgroundColor: Colors.whiteColor,
                          height: (mobileW * 10) / 100,
                          marginVertical: (mobileH * 1) / 100,
                          borderRadius: (mobileW * 1) / 100,
                          color: Colors.black_color,
                        },
                        predefinedPlacesDescription: {
                          color: Colors.theme_color,
                        },
                        description: {
                          fontFamily: Font.FontRegular,
                          color: Colors.black_color,
                        },
                        container: {
                          // borderRadius: 10,
                        },
                        poweredContainer: {
                          backgroundColor: Colors.theme_color,
                          // borderRadius: 25,
                          color: '#FFFFFF',
                        },
                        listView: {
                          backgroundColor: '#FFFFFF',
                          marginTop: (mobileH * 2) / 100,
                          //  borderWidth: 1,
                          boderColor: 'black',
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                        },
                      }}
                      currentLocation={false} // Will add a 'Current location' button at the top of the predefined places list
                      currentLocationLabel="Current location"
                      nearbyPlacesAPI="GooglePlacesSearch" // Which API to use: GoogleReverseGeocoding or GooglePlacesSearch
                      GoogleReverseGeocodingQuery={
                        {
                          // available options for GoogleReverseGeocoding API : https://developers.google.com/maps/documentation/geocoding/intro
                        }
                      }
                      GooglePlacesSearchQuery={{
                        // available options for GooglePlacesSearch API : https://developers.google.com/places/web-service/search
                        rankby: 'distance',
                        types: 'food',
                      }}
                      filterReverseGeocodingByTypes={[
                        'locality',
                        'administrative_area_level_3',
                        'postal_code',
                        'sublocality',
                        'country',
                      ]} // filter the reverse geocoding results by types - ['locality', 'administrative_area_level_3'] if you want to display only cities
                      //   predefinedPlaces={[homePlace, workPlace]}
                      debounce={100}
                      // renderLeftButton={() =>
                      //   <Image resizeMode='contain' source={localimag.locationOrange} style={{ marginTop: mobileH * 5 / 100, width: mobileW * 6 / 100, height: mobileW * 6 / 100, alignSelf: 'center', paddingRight: 10, bottom: 3.5 }} />

                      // }

                      // renderRightButton={() => (config.device_type == 'android' ? <TouchableOpacity activeOpacity={0.7} style={{ alignSelf: 'center', paddingRight: 10 }} onPress={() => { this.GooglePlacesRef.setAddressText(""); this.setState({ addressselected: 'search', physical_address: '' }) }}>
                      //     <Icon2 name='circle-with-cross' size={25} color='#c2cfc4' style={{ alignSelf: 'center' }} />
                      // </TouchableOpacity> : null)}
                    />
                  </View>
                </View>
              </View>
            </SafeAreaView>
          </Modal>

          {/* --------------drop up location------------- */}
          <Modal
            animationType="slide"
            transparent
            visible={this.state.dropupmodal}
            // visible={true}
            onRequestClose={() => {
              this.setState({dropupmodal: false});
            }}>
            <SafeAreaView style={{flex: 1, backgroundColor: Colors.whiteColor}}>
              {/* <Logout_modal modalVisible={this.state.logoutModal} setModalVisible={this.logOutModalCloseOpen} /> */}
              <StatusBar
                hidden={false}
                backgroundColor={Colors.whiteColor}
                translucent={false}
                barStyle="dark-content"
                networkActivityIndicatorVisible={true}
              />

              <View style={{flex: 1}}>
                {/* ----------------------------------header -------------------- */}
                <View
                  style={{
                    width: mobileW,
                    alignSelf: 'center',
                    height: (mobileH * 7.5) / 100,
                    backgroundColor: Colors.header_color,
                    justifyContent: 'center',
                  }}>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginTop: (mobileH * 1) / 100,
                    }}>
                    <TouchableOpacity
                      style={{
                        marginLeft: (mobileW * 5) / 100,
                        width: (mobileW * 25) / 100,
                      }}
                      activeOpacity={0.7}
                      onPress={() =>
                        this.setState({
                          dropupmodal: false,
                        })
                      }>
                      <Image
                        source={localimag.header_back}
                        resizeMode="contain"
                        style={{
                          width: (mobileW * 5.5) / 100,
                          height: (mobileW * 5.5) / 100,
                          transform: [
                            config.language == 1 ? {scaleX: -1} : {scaleX: 1},
                          ],
                        }}
                      />
                    </TouchableOpacity>
                    <Text
                      style={{
                        fontSize: (mobileW * 5.5) / 100,
                        color: Colors.whiteColor,
                        fontFamily: Font.FontSemiBold,
                        // marginLeft: mobileW * 2.5 / 100
                        textAlign: 'center',
                        // backgroundColor : 'red'
                      }}>
                      {Lang_chg.dropOffLocation[config.language]}
                    </Text>
                  </View>
                </View>
                {/* ----------------------------------header end--------------------*/}

                <View
                  style={{
                    elevation: 1,
                    shadowColor: '#000',
                    shadowOpacity: 0.1,
                    shadowOffset: {width: 1, height: 1},
                    shadowColor: '#000',
                    backgroundColor: Colors.whiteColor,
                    alignSelf: 'center',
                    width: (mobileW * 94) / 100,
                    marginHorizontal: (mobileW * 2) / 100,
                    backgroundColor: Colors.whiteColor,
                    paddingVertical: (mobileW * 4) / 100,
                    marginVertical: (mobileH * 1) / 100,
                    borderRadius: (mobileW * 1.5) / 100,
                  }}>
                  <View
                    style={{
                      height: '90%',
                      backgroundColor: Colors.whiteColor,
                    }}>
                    <GooglePlacesAutocomplete
                      placeholder={
                        Lang_chg.enteryourDropOfflocation[config.language]
                      }
                      minLength={1} // minimum length of text to search
                      autoFocus={false}
                      returnKeyType={'search'} // Can be left out for default return key https://facebook.github.io/react-native/docs/textinput.html#returnkeytype
                      listViewDisplayed={this.state.addressbar2} // true/false/undefined
                      fetchDetails={true}
                      textInputProps={{
                        placeholderTextColor: Colors.placeholderColor_3,
                        // returnKeyType: "search"
                        clearButtonMode: false,
                        textAlign: config.textalign,
                      }}
                      ref={instance => {
                        this.GooglePlacesRef1 = instance;
                      }}
                      renderDescription={row => row.description} // custom description render
                      onPress={(data, details = null) => {
                        // alert('hi pulkit')
                        this.setState({continue_btn: true, dropupmodal: false});
                        console.log('datalocation', details);
                        let city = 'unknown';
                        for (
                          let i = 0;
                          i < details.address_components.length;
                          i++
                        ) {
                          if (
                            details.address_components[i].types[0] == 'locality'
                          ) {
                            city = details.address_components[i].long_name;
                          }
                        }
                        let data2 = {
                          latitude: details.geometry.location.lat,
                          longitude: details.geometry.location.lng,
                          address: details.formatted_address,
                          city: city,
                        };
                        var address_map = data2;
                        var filter_address = data2;

                        Keyboard.dismiss();
                        if (this.state.same_district_apply == true) {
                          this.getCityFromLatLng(
                            2,
                            details.geometry.location.lat,
                            details.geometry.location.lng,
                            config.mapkey,
                          );
                          consolepro.consolelog(
                            'selected_dropup_city',
                            this.state.selected_dropup_city,
                          );
                          consolepro.consolelog(
                            'dropup_city',
                            this.state.dropup_city,
                          );
                          setTimeout(() => {
                            if (
                              this.state.dropup_city !=
                              this.state.selected_dropup_city
                            ) {
                              alert(
                                Lang_chg.you_cant_select_txt[config.language],
                              );
                            } else {
                              this.setState({
                                addressbar: true,
                                drop_up_location: details.formatted_address,
                                drop_up_lat: details.geometry.location.lat,
                                drop_up_long: details.geometry.location.lng,
                              });

                              // this.locationget(data2);

                              if (this.state.pick_up_location != '') {
                                this.trackLocation();
                              }

                              console.log(
                                'latlongdropup32132123',
                                this.state.drop_up_lat,
                              );
                              console.log(
                                'latlongdropup78787',
                                this.state.drop_up_long,
                              );
                            }
                          }, 600);
                        } else {
                          this.setState({
                            addressbar: true,
                            drop_up_location: details.formatted_address,
                            drop_up_lat: details.geometry.location.lat,
                            drop_up_long: details.geometry.location.lng,
                          });
                          // this.locationget(data2);

                          if (this.state.pick_up_location != '') {
                            this.trackLocation();
                          }

                          console.log(
                            'latlongdropup32132123',
                            this.state.drop_up_lat,
                          );
                          console.log(
                            'latlongdropup78787',
                            this.state.drop_up_long,
                          );
                        }
                      }}
                      // getDefaultValue={() => {
                      //   return  selleraddress!='NA'?selleraddress.address:'' // text input default value
                      // }}
                      query={{
                        // available options: https://developers.google.com/places/web-service/autocomplete
                        key: config.mapkey,
                        language: config.maplanguage,
                        components: 'country:Irq'
                        // language of the results
                        //  types: '(cities)',  default: 'geocode'
                      }}
                      styles={{
                        textInputContainer: {
                          backgroundColor: Colors.whiteColor,
                          // marginTop: 0,
                          // alignSelf: 'center',
                          // // height: mobileH * 4 / 100,
                          // height: 42,
                          // alignItems: 'center',
                          // borderRadius: 0,
                          //  backgroundColor:'red'
                        },
                        textInput: {
                          elevation: 1,
                          shadowColor: '#000',
                          shadowOpacity: 0.1,
                          shadowOffset: {width: 1, height: 1},
                          shadowColor: '#000',
                          backgroundColor: Colors.whiteColor,
                          alignSelf: 'center',
                          width: (mobileW * 94) / 100,
                          marginHorizontal: (mobileW * 5) / 100,
                          backgroundColor: Colors.whiteColor,
                          height: (mobileW * 10) / 100,
                          marginVertical: (mobileH * 1) / 100,
                          borderRadius: (mobileW * 1) / 100,
                          color: Colors.black_color,
                        },
                        predefinedPlacesDescription: {
                          color: Colors.theme_color,
                        },
                        description: {
                          fontFamily: Font.FontRegular,
                          color: Colors.black_color,
                        },
                        container: {
                          // borderRadius: 10,
                        },
                        poweredContainer: {
                          backgroundColor: Colors.theme_color,
                          // borderRadius: 25,
                          color: '#FFFFFF',
                        },
                        listView: {
                          backgroundColor: '#FFFFFF',
                          marginTop: (mobileH * 2) / 100,
                          //  borderWidth: 1,
                          boderColor: 'black',
                          width: (mobileW * 90) / 100,
                          alignSelf: 'center',
                        },
                      }}
                      currentLocation={false} // Will add a 'Current location' button at the top of the predefined places list
                      currentLocationLabel="Current location"
                      nearbyPlacesAPI="GooglePlacesSearch" // Which API to use: GoogleReverseGeocoding or GooglePlacesSearch
                      GoogleReverseGeocodingQuery={
                        {
                          // available options for GoogleReverseGeocoding API : https://developers.google.com/maps/documentation/geocoding/intro
                        }
                      }
                      GooglePlacesSearchQuery={{
                        // available options for GooglePlacesSearch API : https://developers.google.com/places/web-service/search
                        rankby: 'distance',
                        types: 'food',
                      }}
                      filterReverseGeocodingByTypes={[
                        'locality',
                        'administrative_area_level_3',
                        'postal_code',
                        'sublocality',
                        'country',
                      ]} // filter the reverse geocoding results by types - ['locality', 'administrative_area_level_3'] if you want to display only cities
                      //   predefinedPlaces={[homePlace, workPlace]}
                      debounce={100}
                      // renderLeftButton={() =>
                      //   <Image resizeMode='contain' source={localimag.locationOrange} style={{ marginTop: mobileH * 5 / 100, width: mobileW * 6 / 100, height: mobileW * 6 / 100, alignSelf: 'center', paddingRight: 10, bottom: 1.5 }} />

                      // }

                      // renderRightButton={() => (config.device_type == 'android' ? <TouchableOpacity activeOpacity={0.7} style={{ alignSelf: 'center', paddingRight: 10 }} onPress={() => { this.GooglePlacesRef.setAddressText(""); this.setState({ addressselected: 'search', physical_address: '' }) }}>
                      //     <Icon2 name='circle-with-cross' size={25} color='#c2cfc4' style={{ alignSelf: 'center' }} />
                      // </TouchableOpacity> : null)}
                    />
                  </View>
                </View>
              </View>
            </SafeAreaView>
          </Modal>

          {/* 
            <ImageBackground source={localimag.map} style={{
              width: mobileW,
              height: mobileH * 52 / 100,

            }} resizeMode='cover'>

              {/*==========================search Bar===================================== */}

          {/* <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                width: mobileW * 90 / 100,
                height: mobileH * 6.5 / 100,
                alignSelf: 'center',
                backgroundColor: Colors.whiteColor,
                marginTop: mobileH * 3 / 100,
                borderRadius: mobileW * 1 / 100,
                shadowColor: "#000",
                shadowOffset: {
                  width: 0,
                  height: 1,
                },
                shadowOpacity: 0.22,
                shadowRadius: 2.22,

                elevation: 3,
              }}>
                <View style={{
                  marginLeft: mobileW * 3 / 100,
                  width: mobileW * 7.5 / 100,

                  height: mobileH * 6.5 / 100,
                  justifyContent: 'center'
                }}>
                  <Image source={localimag.search_icon} style={{
                    height: mobileW * 5.5 / 100,
                    width: mobileW * 5.5 / 100,
                    resizeMode: 'contain'
                  }}></Image>
                </View>



                <TextInput style={{
                  color: Colors.black_color,
                  width: mobileW * 78 / 100,
                  fontSize: mobileW * 4 / 100,
                  fontFamily: Font.FontRegular,
                  height: mobileH * 6.5 / 100,
                  justifyContent: 'center',
                  textAlign: config.textalign
                }}

                  placeholderTextColor={Colors.placeholder_color2}
                  placeholder={Lang_chg.searchTxt[config.language]}
                  keyboardType='default'
                  returnKeyLabel='done'
                  returnKeyType='done'
                  ref={(input) => { this.mobilefield = input; }}
                  onSubmitEditing={() => { Keyboard.dismiss() }}
                  onFocus={() => { this.setState({ errorno: 0, activeinput: 1 }) }}
                  onChangeText={(txt) => { this.setState({ search: txt }) }}
                  value={this.state.search}
                  maxLength={250}
                >
                </TextInput>


              </View>
 */}

          {/* </ImageBackground> */}

          {/* ========== Map View ============ */}

          {this.state.latitude != 'NA' && (
            <View style={{flex: 1, backgroundColor: '#ffffff'}}>
              <MapView
                followsUserLocation={true}
                // onUserLocationChange={event =>this.getCoordinates(this)}

                style={{flex: 1, color: Colors.black_color}}
                region={this.getCoordinates(this)}
                //  region={this.getCoordinates(this)}
                zoomEnabled={true}
                provider={PROVIDER_GOOGLE}
                minZoomLevel={2}
                maxZoomLevel={20}
                rotateEnabled={true}
                pitchEnabled={true}
                showsUserLocation={false}
                userLocationPriority="high"
                moveOnMarkerPress={true}
                // showsMyLocationButton={true}
                showsScale={false} // also this is not working
                // showsCompass={false} // and this is not working
                showsPointsOfInterest={true} // this is not working either
                showsBuildings={true} // and finally, this isn't working either
                onMapReady={this.onMapReady}
                // onRegionChangeComplete={(event) => { this.getadddressfromlatlong(event) }}
                // draggable

                //  customMapStyle={mapStyle}
                // ref={this.setMapRef}
                optimizeWaypoints={true}
                ref={c => (this.mapView = c)}>

                {/* <Marker.Animated
                  coordinate={{
                    latitude: parseFloat(this.state.latitude),
                    longitude: parseFloat(this.state.longitude),
                    latitudeDelta: parseFloat(this.state.latdelta),
                    longitudeDelta: parseFloat(this.state.longdelta),
                  }}
                  isPreselected={true}
                  // onDragEnd={(e) => {console.log("dragEnd",(e.nativeEvent.coordinate))}}
                  //draggable
                  title={
                    this.state.username != null
                      ? this.state.username
                      : 'Guest user'
                  }
                  description={'Your are here location'}>
                  <Image
                    source={localimag.locatiopRed}
                    style={{
                      height: (mobileW * 8) / 100,
                      width: (mobileW * 8) / 100,
                      resizeMode: 'contain',
                    }}
                  />
                </Marker.Animated> */}

                {/* =======pickup and drop off marker======= */}

                {this.state.cordinate_arr != 'NA' ? (
                  <>
                    <Marker
                      pinColor="#7F0000"
                      coordinate={this.state.cordinate_arr[0]}>
                      <Image
                        source={localimag.Frame_119}
                        style={{
                          height: (mobileW * 5) / 100,
                          width: (mobileW * 5) / 100,
                          resizeMode: 'cover',
                        }}
                      />
                    </Marker>
                    <Marker
                      pinColor="#48A74C"
                      coordinate={this.state.cordinate_arr[1]}>
                      <Image
                        source={localimag.Frame_120}
                        style={{
                          height: (mobileW * 5) / 100,
                          width: (mobileW * 5) / 100,
                          resizeMode: 'cover',
                        }}
                      />
                    </Marker>
                  </>
                ) : null}

                {/* Render the polyline between pickup and drop-off */}

                <MapViewDirections
                  origin={this.state.cordinate_arr[0]}
                  destination={this.state.cordinate_arr[1]}
                  apikey={config.mapkey} // insert your API Key here
                  strokeWidth={5}
                  strokeColor="#3E75E5"
                  onReady={result => {
                    consolepro.consolelog(`Distance : ${result.distance} km`);

                    distance = result.distance; // distance is global

                    console.log(`State Distance : ${distance} km`);

                    this.mapView.fitToCoordinates(result.coordinates, {
                      edgePadding: {
                        right:
                          config.device_type == 'ios'
                            ? (mobileW * 7) / 100
                            : (mobileW * 20) / 100,
                        bottom:
                          config.device_type == 'ios'
                            ? (mobileW * 7) / 100
                            : (mobileW * 20) / 100,
                        left:
                          config.device_type == 'ios'
                            ? (mobileW * 7) / 100
                            : (mobileW * 20) / 100,
                        top:
                          config.device_type == 'ios'
                            ? (mobileW * 7) / 100
                            : (mobileW * 20) / 100,
                      },
                    });
                  }}
                />
              </MapView>
             
              <TouchableOpacity
                activeOpacity={0.7}
                style={{
                  width: (mobileW * 15) / 100,
                  alignSelf: 'flex-end',
                  marginRight: (mobileW * 3) / 100,
                  bottom: (mobileH * 5) / 100,
                  position : 'absolute'
                }}
                onPress={() => {


                  this.setState({
                    get_status : 1
                  })

                  setTimeout(() => {

                    this.getlatlong();
                  },100)
                 
                  
                }}>
                <Image
                  resizeMode="contain"
                  style={{
                    width: (mobileW * 10) / 100,
                    height: (mobileW * 10) / 100,
                  }}
                  source={localimag.liveLocation}
                />
              </TouchableOpacity>
            </View>
          )}

          {/* =====================Select Location==================================== */}
          <HideWithKeyboard>
            <KeyboardAwareScrollView
              contentContainerStyle={{paddingBottom: (mobileW * 10) / 100}}>
              <View
                style={{
                  width: mobileW,
                  height: (mobileH * 7) / 100,
                  backgroundColor: Colors.select_location,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <Text
                  style={{
                    color: Colors.whiteColor,
                    fontSize: (mobileW * 4) / 100,
                    fontFamily: Font.FontMedium,
                  }}>
                  {Lang_chg.select_location_txt[config.language]}
                </Text>
              </View>

              {/* ==========================pickup and Drop off location==================== */}

              <View
                style={{
                  flexDirection: 'row',
                  // alignItems: 'center',
                  marginTop: (mobileH * 3) / 100,
                }}>
                <View
                  style={{
                    marginTop:
                      config.device_type == 'ios'
                        ? (mobileH * 0.5) / 100
                        : (mobileH * 1) / 100,
                    width: (mobileW * 14) / 100,
                  }}>
                  <Image
                    source={localimag.select_location}
                    style={{
                      height: (mobileH * 11) / 100,
                      width: (mobileW * 16) / 100,
                      resizeMode: 'contain',
                    }}></Image>
                </View>

                <View>
                  {/* ============Pickup location=========== */}

                  <View
                    style={{
                      width: (mobileW * 80) / 100,
                      marginTop:
                        config.device_type == 'ios'
                          ? (-mobileH * 1) / 100
                          : (-mobileH * 1.2) / 100,
                    }}>
                    <View style={{width: (mobileW * 80) / 100}}>
                      <View
                        style={{
                          borderColor: '#EAEAEA',
                          width: (mobileW * 78) / 100,
                          borderBottomWidth: 1,
                          paddingVertical: (mobileW * 2.3) / 100,
                          // borderRadius: mobileW * 1 / 100,
                          flexDirection: 'row',
                          borderBottomColor: Colors.placeholder_color2,

                          backgroundColor: Colors.whiteColor,
                        }}>
                        <TouchableOpacity
                          activeOpacity={0.7}
                          onPress={() => this.setState({pickupmodal: true})}
                          style={{
                            width: (mobileW * 78) / 100,
                            paddingHorizontal: 0,
                          }}>
                          <Text
                            numberOfLines={1}
                            style={{
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 3.5) / 100,
                              color: Colors.placeholderColor_3,
                              textAlign: config.language == 1 ? 'left' : 'left',
                            }}>
                            {this.state.pick_up_location == ''
                              ? Lang_chg.pickupLocation[config.language]
                              : this.state.pick_up_location}
                          </Text>

                          {/* } */}
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>

                  {/* ========Drop Off location========= */}

                  <View
                    style={{
                      width: (mobileW * 80) / 100,
                      marginTop:
                        config.device_type == 'ios'
                          ? (mobileH * 4.3) / 100
                          : (mobileH * 3.5) / 100,
                    }}>
                    <View style={{width: (mobileW * 80) / 100}}>
                      <View
                        style={{
                          borderColor: '#EAEAEA',
                          width: (mobileW * 78) / 100,
                          borderBottomWidth: 1,
                          paddingVertical: (mobileW * 2.3) / 100,
                          // borderRadius: mobileW * 1 / 100,
                          flexDirection: 'row',
                          borderBottomColor: Colors.placeholder_color2,

                          backgroundColor: Colors.whiteColor,
                        }}>
                        <TouchableOpacity
                          activeOpacity={0.7}
                          onPress={() => this.setState({dropupmodal: true})}
                          style={{
                            width: (mobileW * 78) / 100,
                            paddingHorizontal: 0,
                          }}>
                          <Text
                            numberOfLines={1}
                            style={{
                              fontFamily: Font.FontSemiBold,
                              fontSize: (mobileW * 3.5) / 100,
                              color: Colors.placeholderColor_3,
                              textAlign: config.language == 1 ? 'left' : 'left',
                            }}>
                            {this.state.drop_up_location == ''
                              ? Lang_chg.dropOffLocation[config.language]
                              : this.state.drop_up_location}
                          </Text>

                          {/* } */}
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                </View>
              </View>

              {/* =================Continue============================= */}

              <TouchableOpacity
                onPress={() => this.continue_btn()}
                activeOpacity={0.7}
                style={{
                  width: (mobileW * 85) / 100,
                  alignSelf: 'center',
                  borderRadius: (mobileW * 20) / 100,
                  height: (mobileH * 6.2) / 100,
                  marginTop: (mobileH * 4) / 100,
                  borderWidth: 1,
                  borderRadius: (mobileW * 20) / 100,
                  borderColor: Colors.whiteColor,
                }}>
                <LinearGradient
                  colors={['#4264AA', '#324B80']}
                  style={{
                    borderWidth: 1,
                    borderRadius: (mobileW * 20) / 100,
                    borderColor: Colors.whiteColor,
                    // marginTop: mobileH * 4 / 100,
                    height: (mobileH * 6.2) / 100,
                    alignItems: 'center',
                    justifyContent: 'center',

                    width: (mobileW * 85) / 100,
                    alignSelf: 'center',
                  }}>
                  <Text
                    style={{
                      color: Colors.whiteColor,
                      fontSize: (mobileW * 4) / 100,
                      fontFamily: Font.FontMedium,
                    }}>
                    {Lang_chg.continue_txt[config.language]}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>

              {/* =========OR text======================= */}

              <View style={styles.bottomContainer}>
                <View style={styles.bottomLine}></View>
                <Text style={styles.bottomTxt}>
                  {Lang_chg.or_txt[config.language]}
                </Text>
                <View style={styles.bottomLine}></View>
              </View>

              {/* ============================Immediate Asssistacne button================ */}

              <TouchableOpacity
                onPress={() =>
                  Linking.openURL(`tel:+964 ${this.state.adminNumber}`)
                }
                activeOpacity={0.7}
                style={{
                  borderWidth: 1,
                  borderRadius: (mobileW * 20) / 100,
                  borderColor: Colors.whiteColor,
                  marginTop: (mobileH * 3.5) / 100,
                  height: (mobileH * 6.2) / 100,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: Colors.immediate_assistBtn,
                  width: (mobileW * 85) / 100,
                  alignSelf: 'center',
                  flexDirection: 'row',
                }}>
                <View
                  style={{
                    width: (mobileW * 7) / 100,
                  }}>
                  <Image
                    source={localimag.call_icon}
                    style={{
                      height: (mobileW * 4.5) / 100,
                      width: (mobileW * 4.5) / 100,
                      resizeMode: 'contain',
                    }}></Image>
                </View>
                <Text
                  style={{
                    color: Colors.whiteColor,
                    fontSize: (mobileW * 4) / 100,
                    fontFamily: Font.FontMedium,
                  }}>
                  {Lang_chg.immediate_assist_txt[config.language]}
                </Text>
              </TouchableOpacity>
            </KeyboardAwareScrollView>
          </HideWithKeyboard>
        </SafeAreaView>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.whiteColor,
  },
  imgContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  img: {
    height: (mobileW * 25) / 100,
    width: (mobileW * 60) / 100,
    marginBottom: (mobileH * 3) / 100,
  },
  iconImg: {
    height: (mobileW * 7) / 100,
    width: (mobileW * 7) / 100,
    marginBottom: (mobileH * 3) / 100,
    marginRight: (mobileW * 5) / 100,
    marginTop: (mobileW * 8) / 100,
  },
  txt: {
    fontSize: (mobileW * 4) / 100,
    color: Colors.black_color,
    fontFamily: Font.FontSemiBold,
    width: (mobileW * 60) / 100,
  },
  bottomContainer: {
    alignSelf: 'center',
    width: (mobileW * 82) / 100,
    alignItems: 'center',
    marginTop: (mobileW * 5) / 100,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  bottomLine: {
    height: 0.8,
    width: (mobileW * 37) / 100,
    backgroundColor: Colors.black_color,
  },

  bottomTxt: {
    fontSize: 12,
    color: Colors.black_color,
    fontFamily: Font.FontSemiBold,
  },
});
