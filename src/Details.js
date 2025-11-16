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
  PermissionsAndroid,
  BackHandler,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Colors, Font} from './Provider/Colorsfont';
import {StatusBar} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {
  Lang_chg,
  apifuntion,
  config,
  consolepro,
  localStorage,
  localimag,
  mobileH,
  mobileW,
  msgProvider,
  msgTitle,
} from './Provider/utilslib/Utils';

import Carousel from 'react-native-banner-carousel';
import {ScrollView, TextInput} from 'react-native-gesture-handler';
import LinearGradient from 'react-native-linear-gradient';
import {fonts} from 'react-native-elements/dist/config';
import {Modal} from 'react-native';

import DashedLine from 'react-native-dashed-line';

import Geolocation from '@react-native-community/geolocation';
import MapView, {Marker, PROVIDER_GOOGLE, Polyline} from 'react-native-maps';
import {GooglePlacesAutocomplete} from 'react-native-google-places-autocomplete';
import HideWithKeyboard from 'react-native-hide-with-keyboard';
import MapViewDirections from 'react-native-maps-directions';
import {Alert} from 'react-native';

export class Details extends Component {
  

  constructor(props) {
    super(props);
    this.state = {
      search: '',
      pickup: '12th Floor Yes Business Center AI Barsha',
      dropOff: 'NO 18 Mishui Avenue Gaomi City',
      modal_audioplay: false,

      latitude: config.latitude,
      longitude: config.longitude,
      latdelta: '0.0122',
      longdelta: '0.0421',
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

      item: this.props.route.params.item,

      // cordinate_arr: [
      //     {
      //         latitude: parseFloat(global.pickupLat),
      //         longitude: parseFloat(global.pickupLong),

      //     },
      //     {
      //         latitude: parseFloat(global.dropupLat),
      //         longitude: parseFloat(global.dropupLong),

      //     }
      // ],

      cordinate_arr: this.props.route.params.cordinate_arr,

      price: '',
      booking_no: 0,
      bookingID: 0,
      transaction_id: '',
    };

    // this.getlatlong();
  }

  componentDidMount() {
    consolepro.consolelog('I am on Details page....', this.state.item);
    consolepro.consolelog('Distance in km....', distance);
    // this.getTowingTypes()
    this.CalculatePrice();
  }

  startTimer = () => {
    setTimeout(() => {
      {
        this.setState(
          {modal_audioplay: false},
          this.props.navigation.navigate('BookingStatus', {
            bookingID: this.state.bookingID,
            pageName: 'details',
          }),
        );
      }
    }, 2000);
  };

  // ======= Calculate Price =========== //

  CalculatePrice = () => {
    let price = global.distance * this.state.item.price;

    this.setState({
      price: price.toFixed(2),
    });

    consolepro.consolelog('price...', price);
  };

  // ========Map configuration========== //

  //   callLocation = async that => {
  //     // this.setState({ loading: true })
  //     localStorage.getItemObject('position').then(position => {
  //       console.log('position', position);
  //       if (position != null) {
  //         var pointcheck1 = 0;
  //         this.getalldata(position);
  //         Geolocation.getCurrentPosition(
  //           //Will give you the current location
  //           position => {
  //             localStorage.setItemObject('position', position);
  //             this.getalldata(position);
  //             pointcheck1 = 1;
  //           },
  //           error => {
  //             let position = {
  //               coords: {latitude: config.latitude, longitude: config.longitude},
  //             };

  //             this.getalldata(position);
  //           },
  //           {enableHighAccuracy: true, timeout: 1500000, maximumAge: 100000},
  //         );
  //         that.watchID = Geolocation.watchPosition(position => {
  //           //Will give you the location on location change
  //           console.log('data', position);

  //           if (pointcheck1 != 1) {
  //             localStorage.setItemObject('position', position);
  //             this.getalldata(position);
  //           }
  //         });
  //       } else {
  //         console.log('helo gkjodi');
  //         var pointcheck = 0;
  //         Geolocation.getCurrentPosition(
  //           //Will give you the current location
  //           position => {
  //             localStorage.setItemObject('position', position);

  //             this.getalldata(position);
  //             pointcheck = 1;
  //           },
  //           error => {
  //             let position = {
  //               coords: {latitude: config.latitude, longitude: config.longitude},
  //             };

  //             this.getalldata(position);
  //           },
  //           {enableHighAccuracy: true, timeout: 1500000, maximumAge: 100000},
  //         );
  //         that.watchID = Geolocation.watchPosition(position => {
  //           //Will give you the location on location change
  //           console.log('data', position);

  //           if (pointcheck != 1) {
  //             localStorage.setItemObject('position', position);
  //             this.getalldata(position);
  //           }
  //         });
  //       }
  //     });
  //   };

  //   getlatlong = async () => {
  //     consolepro.consolelog('I am in get lat long');

  //     let permission = await localStorage.getItemString('permission');
  //     if (permission != 'denied') {
  //       var that = this;
  //       //Checking for the permission just after component loaded
  //       if (Platform.OS === 'ios') {
  //         this.callLocation(that);
  //       } else {
  //         // this.callLocation(that);
  //         async function requestLocationPermission() {
  //           try {
  //             const granted = await PermissionsAndroid.request(
  //               PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
  //               {
  //                 title: 'Location Access Required',
  //                 message: 'This App needs to Access your location',
  //               },
  //             );
  //             console.log('granted', PermissionsAndroid.RESULTS.GRANTED);
  //             if (granted === PermissionsAndroid.RESULTS.GRANTED) {
  //               that.callLocation(that);
  //             } else {
  //               let position = {
  //                 coords: {
  //                   latitude: that.state.latitude,
  //                   longitude: that.state.longitude,
  //                 },
  //               };
  //               localStorage.setItemString('permission', 'denied');
  //               that.getalldata(position);
  //             }
  //           } catch (err) {
  //             console.warn(err);
  //           }
  //         }
  //         requestLocationPermission();
  //       }
  //     } else {
  //       let position = {
  //         coords: {latitude: config.latitude, longitude: config.longitude},
  //       };
  //       this.getalldata(position);
  //     }
  //   };
  //   getalldata = position => {
  //     let longitude = position.coords.longitude;
  //     let latitude = position.coords.latitude;
  //     console.log('positionlatitude', latitude);
  //     console.log('positionlongitude', longitude);

  //     this.setState({latitude: latitude, longitude: longitude, loading: false});
  //     let event = {
  //       latitude: latitude,
  //       longitude: longitude,
  //       latitudeDelta: this.state.latdelta,
  //       longitudeDelta: this.state.longdelta,
  //     };
  //     this.getadddressfromlatlong(event);
  //     // setTimeout(() => {
  //     //     global.props.hideLoader();
  //     // }, 300);

  //     //  if(address_map!='NA')
  //     //  {
  //     //    this.setState({latitude:address_map.latitude,longitude:address_map.longitude})
  //     //  }
  //     //  else if(filter_address!='NA')
  //     //  {
  //     //    this.setState({latitude:filter_address.latitude,longitude:filter_address.longitude})
  //     //  }
  //     //  else{
  //     //       this.setState({latitude:latitude,longitude:longitude})
  //     //  }
  //   };

  //   setMapRef = map => {
  //     this.map = map;
  //   };
  //   getCoordinates = region => {
  //     return {
  //       latitude: parseFloat(this.state.latitude),
  //       longitude: parseFloat(this.state.longitude),
  //       latitudeDelta: parseFloat(this.state.latdelta),
  //       longitudeDelta: parseFloat(this.state.longdelta),
  //     };
  //   };

  //   getadddressfromlatlong = event => {
  //     if (this.state.makermove != 0) {
  //       fetch(
  //         'https://maps.googleapis.com/maps/api/geocode/json?address=' +
  //           event.latitude +
  //           ',' +
  //           event.longitude +
  //           '&key=' +
  //           config.mapkey +
  //           '&language=' +
  //           config.maplanguage,
  //       )
  //         .then(response => response.json())
  //         .then(resp => {
  //           let responseJson = resp.results[0];
  //           let city = '';
  //           let administrative_area_level_1 = '';
  //           for (let i = 0; i < responseJson.address_components.length; i++) {
  //             if (responseJson.address_components[i].types[0] == 'locality') {
  //               city = responseJson.address_components[i].long_name;
  //               break;
  //             } else if (
  //               responseJson.address_components[i].types[0] ==
  //               'administrative_area_level_2'
  //             ) {
  //               city = responseJson.address_components[i].long_name;
  //             }
  //           }
  //           for (let j = 0; j < responseJson.address_components.length; j++) {
  //             if (
  //               responseJson.address_components[j].types[0] ==
  //               'administrative_area_level_1'
  //             ) {
  //               administrative_area_level_1 =
  //                 responseJson.address_components[j].long_name;
  //             }
  //           }

  //           let details = responseJson;
  //           let data2 = {
  //             latitude: details.geometry.location.lat,
  //             longitude: details.geometry.location.lng,
  //             address: details.formatted_address,
  //             city: city,
  //             administrative_area_level_1: administrative_area_level_1,
  //           };
  //           // address_map = data2
  //           // filter_address = data2
  //           // consolepro.consolelog('responseJson1234', address_map)
  //           this.GooglePlacesRef && this.GooglePlacesRef.setAddressText('');
  //           this.setState({
  //             latdelta: event.latitudeDelta,
  //             longdelta: event.longitudeDelta,
  //             latitude: event.latitude,
  //             longitude: event.longitude,
  //             addressselected: details.formatted_address,
  //             address_get: details.formatted_address,
  //           });
  //           //return this.props.locationget(data2);
  //         });
  //     } else {
  //       this.setState({makermove: 1});
  //     }
  //   };

  //   continue_btn = () => {
  //     // if (this.state.address_get != "") {
  //     // global.global_user_address = this.state.address_get;
  //     // global.global_user_address_lat = this.state.latitude
  //     // global.global_user_address_long = this.state.longitude
  //     var address_get = this.state.address_get;
  //     global.address = this.state.address_get;

  //     global.pickup = this.state.pick_up_location;
  //     global.dropoff = this.state.drop_up_location;

  //     // localStorage.setItemString('address_get')
  //     consolepro.consolelog('address_get236', this.state.address_get);
  //     consolepro.consolelog('address', address);
  //     // consolepro.consolelog(global_user_address_lat)
  //     // consolepro.consolelog(global_user_address_long)

  //     consolepro.consolelog('Pickup Location...', global.pickup);
  //     consolepro.consolelog('Dropoff Location', global.dropoff);
  //     // consolepro.consolelog('global_user_addressglobal_user_addressglobal_user_address88888888', global_user_address)
  //     // return false
  //     this.props.navigation.navigate('TowingType');
  //     // } else {
  //     //   // msgProvider.toast(Lang_chg.emptyCurrentaddress[config.language], 'center')
  //     //   return false
  //     // }
  //   };
  //   goback = () => {
  //     this.props.navigation.goBack();
  //   };

  // Check Driver onlineStatus ================= //

  CheckDriverStatus = async () => {
    var user_arr = await localStorage.getItemObject('user_arr');
    var userId = user_arr.user_id;

    consolepro.consolelog('User ID...', userId);

    let url =
      config.baseURL + 'driver_online_status_check.php?user_id=' + userId;

    consolepro.consolelog('url', url);
    apifuntion
      .getApi(url, 0)
      .then(obj => {
        consolepro.consolelog(obj);
        if (obj.success == 'true') {
          this.CreateBooking(userId);
        } else {
          setTimeout(() => {
            msgProvider.alert(
              msgTitle.information[config.language],
              obj.msg[config.language],
              false,
            );
            return false;
          }, 300);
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

  // ========== Create Booking ============= //

  CreateBooking = async (userId)=> {
    Keyboard.dismiss();
    if (config.app_status == 0) {
      //----for prototype----------//
      consolepro.consolelog('iam prototype');
      this.setState({modal_audioplay: true});
      this.startTimer();
      return false;
    } else {
      //----for dynamic----------//
      consolepro.consolelog('iam dynamic');

      var {price} = this.state;

      var transaction_id = Math.floor(1000000000 + Math.random() * 9000000000);

      // var user_arr = await localStorage.getItemObject('user_arr');

      // var user_id = user_arr.user_id;

      var towing_type_id = this.state.item.towing_type_id;

      consolepro.consolelog('User ID', userId);
      consolepro.consolelog('transaction id', transaction_id);
      consolepro.consolelog('Towing Type ID', towing_type_id);
      consolepro.consolelog('distance', distance);
      consolepro.consolelog('price', price);

      // =========API Calling====================

      let url = config.baseURL + 'create_booking.php';
      var data = new FormData();

      data.append('user_id', userId);
      data.append('towing_type_id', towing_type_id);
      data.append('pickup_location', global.pickup);
      data.append('pickup_latitude', global.pickupLat);
      data.append('pickup_longitude', global.pickupLong);
      data.append('dropoff_location', global.dropoff);
      data.append('dropoff_latitude', global.dropupLat);
      data.append('dropoff_longitude', global.dropupLong);
      data.append('transaction_id', transaction_id);
      data.append('total_distance', global.distance);
      data.append('total_amount', price);

      consolepro.consolelog('data', data);
      consolepro.consolelog('url', url);
      apifuntion
        .postApi(url, data)
        .then(obj => {
          consolepro.consolelog('user_arr', obj);

          if (obj.success == 'true') {
            consolepro.consolelog('Token_Key.....', token_Key);

            global.booking_no = obj.booking_no;

            let bookingId = obj.booking_id;

            consolepro.consolelog('booking_no', global.booking_no);
            consolepro.consolelog('booking ID', bookingId);

            this.setState({
              bookingID: bookingId,
              booking_no: obj.booking_no,
              transaction_id: transaction_id,
            });
            consolepro.consolelog('booking ID state', this.state.bookingID);

            this.setState({modal_audioplay: true});
            this.startTimer();
          } else {
            if (obj.active_status == 0) {
              config.checkUserDeactivate(this.props.navigation);
              return false;
            }
            setTimeout(() => {
              msgProvider.alert(
                msgTitle.information[config.language],
                obj.msg[config.language],
                false,
              );
              return false;
            }, 300);
          }
        })
        .catch(error => {
          consolepro.consolelog('-------- error ------- ' + error);
        });
    }
  };

  render() {
    return (
      <View style={styles.container}>
        <SafeAreaView style={{flex: 0}} />
        <StatusBar
          barStyle={'dark-content'}
          hidden={false}
          backgroundColor={Colors.whiteColor}
          networkActivityIndicatorVisible={true}
        />

        <Modal
          animationType="slide"
          transparent={true}
          visible={this.state.modal_audioplay}
          onRequestClose={() => {
            // this.setState({ modal_audioplay: false })
          }}>
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              backgroundColor: '#00000030',
            }}>
            <View
              style={{
                height: (mobileH * 38) / 100,
                width: (mobileW * 78) / 100,
                backgroundColor: Colors.whiteColor,
                alignSelf: 'center',
                alignItems: 'center',
                borderRadius: (mobileW * 3) / 100,
              }}>
              <Image
                style={{
                  marginTop: (mobileH * 2) / 100,
                  height: (mobileW * 40) / 100,
                  width: (mobileW * 40) / 100,
                  alignSelf: 'center',
                }}
                source={localimag.modal_image}></Image>

              {/* <Text style={{
                                    fontSize: mobileW * 5 / 100,
                                    fontFamily: Font.FontSemiBold,
                                    color: Colors.black_color
                                }} >{Lang_chg.successText[config.language]}</Text> */}

              <Text
                style={{
                  fontSize: (mobileW * 4) / 100,
                  fontFamily: Font.FontMedium,
                  color: Colors.black_color,
                  textAlign : 'center'
                }}>
                {Lang_chg.BookingConfirmedSuccessfully[config.language]}
              </Text>

              {/* <Text
                style={{
                  marginTop: (mobileH * 0.3) / 100,
                  fontFamily: Font.FontRegular,
                  fontSize: (mobileW * 3) / 100,
                  color: Colors.booking_id_color,
                }}>
                {Lang_chg.tranasaction_id_txt[config.language]}:{' '}
                {this.state.transaction_id}
              </Text> */}

              <Text
                style={{
                  marginTop: (mobileH * 0.3) / 100,
                  fontFamily: Font.FontRegular,
                  fontSize: (mobileW * 3) / 100,
                  color: Colors.booking_id_color,
                }}>
                {Lang_chg.bookingId[config.language]}: {this.state.booking_no}
              </Text>

              {/* <Text style={{
                                    fontFamily: Font.FontSemiBold,
                                    fontSize: mobileW * 3.5 / 100,
                                    color: Colors.black_color
                                }} >{Lang_chg.submitted_txt[config.language]}</Text> */}
              {/* <Text style={{
                                    fontFamily: Font.FontSemiBold,
                                    fontSize: mobileW * 3.5 / 100,
                                    color: Colors.black_color
                                }} >{Lang_chg.Complete_txt[config.language]}</Text>
                                <Text style={{
                                    marginTop: mobileH * 0.3 / 100,
                                    fontFamily: Font.FontSemiBold,
                                    fontSize: mobileW * 3 / 100,
                                    color: Colors.theme_color
                                }} >Transaction ID:#67577368729</Text>
                                <Text style={{

                                    fontFamily: Font.FontSemiBold,
                                    fontSize: mobileW * 3 / 100,
                                    color: Colors.theme_color
                                }} >Order ID:#67577368729</Text> */}

              {/* <TouchableOpacity
                                    activeOpacity={0.7}
                                    onPress={() => this.props.navigation.navigate('Customer_OrderHistory')}
                                    style={{
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        width: mobileW * 25 / 100,
                                        paddingVertical: mobileH * 1 / 100,
                                        backgroundColor: Colors.theme_color,
                                        borderRadius: mobileW * 2 / 100,
                                        marginTop: mobileH * 1 / 100


                                    }}>

                                    <Text style={{
                                        fontSize: mobileW * 3 / 100,
                                        color: Colors.whiteColor,
                                        fontFamily: Font.FontMedium,
                                        marginLeft: mobileW * 2 / 100,


                                    }}>{Lang_chg.done_text[config.language]}</Text>
                                </TouchableOpacity> */}
            </View>
          </View>
        </Modal>

        {/* ============Modal End================== */}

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
                width: (mobileW * 32) / 100,
              }}
              activeOpacity={0.7}
              onPress={() => this.props.navigation.goBack()}>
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

                width: '30%',
              }}>
              {Lang_chg.details_txt[config.language]}
            </Text>
          </View>
        </View>

        <View style={{flex: 1, backgroundColor: '#ffffff'}}>
          {this.state.latitude != 'NA' && (
            <MapView
              followsUserLocation={true}
              // onUserLocationChange={event =>this.getCoordinates(this)}

              style={{
                height: (mobileH * 36) / 100,
                width: mobileW,
                color: Colors.black_color,
              }}
              //   region={this.getCoordinates(this)}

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
                  title={this.state.username != null ? this.state.username : 'Guest user'}
                  description={'Your are here location'}
                >
                  <Image source={localimag.locatiopRed}
                    style={{
                      height: mobileW * 8 / 100, width: mobileW * 8 / 100,
                      resizeMode: 'contain',
                    }} />
                </Marker.Animated> */}

              {/* =======pickup and drop off marker======= */}

              {this.state.cordinate_arr != 'NA' ? (
                <>
                  <Marker
                    pinColor="#7F0000"
                    coordinate={this.state.cordinate_arr[0]}
                    tracksViewChanges={
                      config.device_type == 'ios' ? null : false
                    }
                    
                    >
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
                    coordinate={this.state.cordinate_arr[1]}

                    tracksViewChanges={
                      config.device_type == 'ios' ? null : false
                    }
                    
                    >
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
          )}
          <View
            style={{
              position: 'absolute',
              width: mobileW,
              top: (mobileH * 25) / 100,
            }}>
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{paddingBottom: (mobileH * 15) / 100}}
              style={{height: (mobileH * 70) / 100}}>
              {/* </ImageBackground> */}

              <View style={styles.subContainer}>
                <View
                  style={{
                    flexDirection: 'row',
                    marginTop: (mobileH * 3) / 100,
                  }}>
                  <View
                    style={{
                      // marginTop: config.device_type == 'ios' ? mobileH * 0.5 / 100 : mobileH * 2 / 100,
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

                  <View style={{}}>
                    {/* ============Pickup location=========== */}

                    <View
                      style={{
                        width: (mobileW * 80) / 100,
                        marginTop:
                          config.device_type == 'ios'
                            ? (-mobileH * 1) / 100
                            : (-mobileH * 2) / 100,
                      }}>
                      <View style={{width: (mobileW * 80) / 100}}>
                        <View
                          style={{
                            borderColor: '#EAEAEA',
                            width: (mobileW * 75) / 100,
                            borderBottomWidth: 1,
                            paddingVertical: (mobileW * 2.3) / 100,
                            // borderRadius: mobileW * 1 / 100,
                            flexDirection: 'row',
                            borderBottomColor: Colors.placeholder_color2,

                            backgroundColor: Colors.whiteColor,
                          }}>
                          <TouchableOpacity
                            activeOpacity={1}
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
                                textAlign:
                                  config.language == 1 ? 'left' : 'left',
                              }}>
                              {global.pickup}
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
                            : (mobileH * 4) / 100,
                      }}>
                      <View style={{width: (mobileW * 80) / 100}}>
                        <View
                          style={{
                            borderColor: '#EAEAEA',
                            width: (mobileW * 75) / 100,
                            borderBottomWidth: 1,
                            paddingVertical: (mobileW * 2.3) / 100,
                            // borderRadius: mobileW * 1 / 100,
                            flexDirection: 'row',
                            borderBottomColor: Colors.placeholder_color2,

                            backgroundColor: Colors.whiteColor,
                          }}>
                          <TouchableOpacity
                            activeOpacity={1}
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
                                textAlign:
                                  config.language == 1 ? 'left' : 'left',
                              }}>
                              {global.dropoff}
                            </Text>

                            {/* } */}
                          </TouchableOpacity>
                        </View>
                      </View>
                    </View>
                  </View>
                </View>
              </View>

              <View style={styles.mainContainer}>
                {/* ----------Image View----------- */}

                <View style={{borderRadius: (mobileW * 30) / 100}}>
                  <Image
                    source={{uri: config.img_url + this.state.item.image}}
                    style={{
                      height: (mobileW * 20) / 100,
                      width: (mobileW * 20) / 100,
                      resizeMode: 'cover',
                      borderRadius: (mobileW * 30) / 100,
                    }}></Image>
                </View>

                {/* ----------contentView-------- */}

                <View style={{marginLeft: (mobileW * 3) / 100}}>
                  <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <Text
                      style={{
                        color: Colors.black_color,
                        fontSize: (mobileW * 4) / 100,
                        fontFamily: Font.FontSemiBold,
                        width: (mobileW * 57) / 100,
                        textAlign: config.language == 1 ? 'left' : 'left',
                      }}>
                      {config.language == 1
                        ? this.state.item.title_arabic
                        : this.state.item.title}
                    </Text>
                  </View>

                  <Text
                    style={{
                      color: Colors.placeholder_color2,
                      fontSize: (mobileW * 3.5) / 100,
                      fontFamily: Font.FontMedium,
                      marginTop: (mobileH * 0.5) / 100,
                      width: (mobileW * 66) / 100,
                      textAlign: config.language == 1 ? 'left' : 'left',
                    }}>
                    {config.language == 1
                      ? this.state.item.description_arabic
                      : this.state.item.description}
                  </Text>

                  <Text
                    style={{
                      color: Colors.select_location,
                      fontFamily: Font.FontSemiBold,
                      fontSize: (mobileW * 3.8) / 100,
                      marginTop: (mobileH * 0.5) / 100,
                      textAlign: config.language == 1 ? 'left' : 'left',
                    }}>{`${this.state.item.price}/Kms IQD`}</Text>
                </View>
              </View>

              {/* =====================dashborder================ */}
              <View style={{width: mobileW, marginTop: (mobileH * 2.5) / 100}}>
                <DashedLine
                  dashLength={4}
                  dashColor={Colors.theme_color}
                  dashThickness={0.5}
                />
              </View>

              {/* =========Bill Details================== */}

              <View
                style={{
                  // marginTop: mobileH * 2 / 100,
                  paddingVertical: (mobileH * 2.5) / 100,
                  width: mobileW,
                  alignSelf: 'center',
                  // borderTopWidth: 1,
                  // borderBottomWidth: 1,
                  // borderStyle: 'dashed',
                  borderColor: Colors.theme_color,
                  backgroundColor: Colors.bill_details_backgroundColor,
                }}>
                <Text
                  style={{
                    fontSize: (mobileW * 4.2) / 100,
                    fontFamily: Font.FontSemiBold,
                    color: Colors.theme_color,
                    marginLeft: (mobileW * 5) / 100,
                    textAlign: config.language == 1 ? 'left' : 'left',
                  }}>
                  {Lang_chg.billDetails[config.language]}
                </Text>

                <View
                  style={{
                    flexDirection: 'row',
                    marginLeft: (mobileW * 5) / 100,
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginTop: (mobileH * 2) / 100,
                    borderBottomWidth: 0.8,
                    borderColor: Colors.black_color,
                    paddingBottom: 10,
                    marginRight: (mobileW * 5) / 100,
                  }}>
                  <Text
                    style={{
                      fontSize: (mobileW * 3.5) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.black_color,
                      textAlign: config.language == 1 ? 'left' : 'left',
                    }}>
                    {Lang_chg.totalKms[config.language]}
                  </Text>

                  <Text
                    style={{
                      fontSize: (mobileW * 3.5) / 100,
                      fontFamily: Font.FontMedium,
                      color: Colors.black_color,
                      textAlign: config.language == 1 ? 'left' : 'left',
                    }}>{`${global.distance.toFixed(2)} Kms`}</Text>
                </View>

                <View
                  style={{
                    flexDirection: 'row',
                    marginLeft: (mobileW * 5) / 100,
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginTop: (mobileH * 2.4) / 100,
                    borderBottomWidth: 0.8,
                    borderColor: Colors.black_color,
                    paddingBottom: 10,
                    marginRight: (mobileW * 5) / 100,
                  }}>
                  <Text
                    style={{
                      fontSize: (mobileW * 3.5) / 100,
                      fontFamily: Font.FontSemiBold,
                      color: Colors.black_color,
                    }}>
                    {Lang_chg.total_price[config.language]}
                  </Text>

                  <Text
                    style={{
                      fontSize: (mobileW * 3.5) / 100,
                      fontFamily: Font.FontMedium,
                      color: Colors.black_color,
                    }}>{`${this.state.price} IQD`}</Text>
                </View>
              </View>

              {/* =====================dashborder================ */}
              <View style={{width: mobileW}}>
                <DashedLine
                  dashLength={4}
                  dashColor={Colors.theme_color}
                  dashThickness={0.5}
                />
              </View>

              {/* =========================Pay Now Button================================ */}

              {/* =================Continue============================= */}

              <TouchableOpacity
                onPress={() => this.CheckDriverStatus()}
                activeOpacity={0.7}
                style={{
                  width: (mobileW * 85) / 100,
                  alignSelf: 'center',
                  borderRadius: (mobileW * 20) / 100,
                  height: (mobileH * 6.2) / 100,
                  marginTop: (mobileH * 3.5) / 100,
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
                    {Lang_chg.ConfirmBooking[config.language]}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.whiteColor,
    // backgroundColor : 'red'
  },

  subContainer: {
    width: (mobileW * 95) / 100,
    borderRadius: (mobileW * 2) / 100,

    alignSelf: 'center',
    backgroundColor: Colors.whiteColor,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 6,

    height: (mobileH * 20) / 100,
    // marginTop: mobileH * 2 / 100

    // paddingVertical : mobileH * 1/100,
    // paddingBottom : mobileH * 2/100
  },

  mainContainer: {
    flexDirection: 'row',
    width: (mobileW * 95) / 100,
    // alignItems: 'center',
    alignSelf: 'center',
    marginTop: (mobileH * 2) / 100,
    borderRadius: (mobileW * 2) / 100,
    backgroundColor: Colors.whiteColor,
    paddingVertical: (mobileH * 2) / 100,
    paddingHorizontal: (mobileW * 2) / 100,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 5,
  },
});

export default Details;
