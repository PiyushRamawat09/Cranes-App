import React, { Component } from 'react';
import { Text, BackHandler, SafeAreaView, StatusBar, KeyboardAvoidingView, Alert, View, StyleSheet, Keyboard, Dimensions, ImageBackground, TouchableOpacity, Image, Modal, FlatList, ScrollView, RadioButton, Button, TextInput, PermissionsAndroid } from 'react-native'
import { config, msgProvider, localStorage, apifuntion, msgText, msgTitle, consolepro, Lang_chg, Font, Colors, mobileH, mobileW, localimag } from './Provider/utilslib/Utils';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

import Geolocation from '@react-native-community/geolocation';
import MapView, { Marker, PROVIDER_GOOGLE, Polyline, } from 'react-native-maps';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import HideWithKeyboard from 'react-native-hide-with-keyboard';
import MapViewDirections from 'react-native-maps-directions';


export class Map extends Component {

    _didFocusSubscription;
    _willBlurSubscription;

    constructor(props) {

        super(props)

        this.state = {
            loading: false,
            modalVisible1: false,
            latitude: config.latitude,
            longitude: config.longitude,
            latdelta: '0.0922',
            longdelta: '0.0321',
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

            distance: 0,

            cordinate_arr: [
                {
                    latitude: parseFloat(this.props.route.params.pickup_latitude),
                    longitude: parseFloat(this.props.route.params.pickup_longitude),

                },
                {
                    latitude: parseFloat(this.props.route.params.dropup_latitude),
                    longitude: parseFloat(this.props.route.params.dropup_longitude),

                }
            ],

            driver_id: this.props.route.params.driver_id,

            live_location_arr: 'NA'

        }

      


    }

    componentDidMount() {
        consolepro.consolelog("I'm on MAP page....")
        consolepro.consolelog("my coordinates...", this.state.cordinate_arr)
        // this.getlatlong()
        this.getLiveLocation()

        this._didFocusSubscription = this.props.navigation.addListener('focus', payload => {

            setInterval(() => this.getLiveLocation(), 8000)
        }
        );
    }

    //========================= get live location =================================//

    getLiveLocation = async (var1) => {

        let user_arr = await localStorage.getItemObject('user_arr');

        var userId = user_arr.user_id

        consolepro.consolelog("User ID...", userId)

        let url = config.baseURL + "get_live_location.php?user_id=" + userId + "&driver_id=" + this.state.driver_id;

        consolepro.consolelog('url', url)

        apifuntion.getApi(url, 1).then((obj) => {

            consolepro.consolelog(obj)

            if (obj.success == 'true') {

                consolepro.consolelog("liveLocationArr: ", obj.live_location_arr);
                consolepro.consolelog("driver id", obj.driver_id);

                if(obj.live_location_arr['latitude'] && obj.live_location_arr['longitude'] != null){
                    this.setState({
                        live_location_arr: obj.live_location_arr
                    })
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


    // ========Map configuration========== //

    callLocation = async (that) => {
        // this.setState({ loading: true })
        localStorage.getItemObject('position').then((position) => {
            console.log('position', position)
            if (position != null) {
                var pointcheck1 = 0
                this.getalldata(position)
                Geolocation.getCurrentPosition(
                    //Will give you the current location
                    (position) => {

                        localStorage.setItemObject('position', position)
                        this.getalldata(position);
                        pointcheck1 = 1
                    },
                    (error) => {
                        let position = { 'coords': { 'latitude': config.latitude, 'longitude': config.longitude } }

                        this.getalldata(position)
                    },
                    { enableHighAccuracy: true, timeout: 1500000, maximumAge: 100000 }
                );
                that.watchID = Geolocation.watchPosition((position) => {
                    //Will give you the location on location change
                    console.log('data', position);

                    if (pointcheck1 != 1) {
                        localStorage.setItemObject('position', position)
                        this.getalldata(position)
                    }

                });

            }
            else {
                console.log('helo gkjodi')
                var pointcheck = 0
                Geolocation.getCurrentPosition(
                    //Will give you the current location
                    (position) => {

                        localStorage.setItemObject('position', position)

                        this.getalldata(position)
                        pointcheck = 1
                    },
                    (error) => {
                        let position = { 'coords': { 'latitude': config.latitude, 'longitude': config.longitude } }

                        this.getalldata(position)
                    },
                    { enableHighAccuracy: true, timeout: 1500000, maximumAge: 100000 }
                );
                that.watchID = Geolocation.watchPosition((position) => {
                    //Will give you the location on location change
                    console.log('data', position);

                    if (pointcheck != 1) {

                        localStorage.setItemObject('position', position)
                        this.getalldata(position)
                    }

                });
            }
        })
    }

    getlatlong = async () => {
        consolepro.consolelog('I am in get lat long')

        let permission = await localStorage.getItemString('permission')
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
                            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION, {
                            'title': 'Location Access Required',
                            'message': 'This App needs to Access your location'
                        }
                        )
                        console.log('granted', PermissionsAndroid.RESULTS.GRANTED)
                        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
                            that.callLocation(that);
                        } else {
                            let position = { 'coords': { 'latitude': that.state.latitude, 'longitude': that.state.longitude } }
                            localStorage.setItemString('permission', 'denied')
                            that.getalldata(position)
                        }
                    } catch (err) { console.warn(err) }
                }
                requestLocationPermission();
            }
        } else {
            let position = { 'coords': { 'latitude': config.latitude, 'longitude': config.longitude } }
            this.getalldata(position)
        }
    }

    getalldata = (position) => {
        let longitude = position.coords.longitude
        let latitude = position.coords.latitude
        console.log('positionlatitude', latitude)
        console.log('positionlongitude', longitude)

        this.setState({ latitude: latitude, longitude: longitude, loading: false })
        let event = { latitude: latitude, longitude: longitude, latitudeDelta: this.state.latdelta, longitudeDelta: this.state.longdelta }
        this.getadddressfromlatlong(event)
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

    }

    setMapRef = (map) => {
        this.map = map;
    }

    getCoordinates = (region) => {
        return ({
            latitude: parseFloat(this.state.latitude),
            longitude: parseFloat(this.state.longitude),
            latitudeDelta: parseFloat(this.state.latdelta),
            longitudeDelta: parseFloat(this.state.longdelta),
        }
        );
    }

    getadddressfromlatlong = (event) => {
        if (this.state.makermove != 0) {
            fetch('https://maps.googleapis.com/maps/api/geocode/json?address=' + event.latitude + ',' + event.longitude + '&key=' + config.mapkey + '&language=' + config.maplanguage)

                .then((response) => response.json())
                .then((resp) => {
                    let responseJson = resp.results[0]
                    let city = '';
                    let administrative_area_level_1 = '';
                    for (let i = 0; i < responseJson.address_components.length; i++) {
                        if (responseJson.address_components[i].types[0] == "locality") {
                            city = responseJson.address_components[i].long_name
                            break;
                        }
                        else if (responseJson.address_components[i].types[0] == "administrative_area_level_2") {
                            city = responseJson.address_components[i].long_name
                        }

                    }
                    for (let j = 0; j < responseJson.address_components.length; j++) {
                        if (responseJson.address_components[j].types[0] == "administrative_area_level_1") {
                            administrative_area_level_1 = responseJson.address_components[j].long_name
                        }

                    }

                    let details = responseJson
                    let data2 = { 'latitude': details.geometry.location.lat, 'longitude': details.geometry.location.lng, 'address': details.formatted_address, 'city': city, 'administrative_area_level_1': administrative_area_level_1 }
                    // address_map = data2
                    // filter_address = data2
                    // consolepro.consolelog('responseJson1234', address_map)
                    this.GooglePlacesRef && this.GooglePlacesRef.setAddressText('')
                    this.setState({ latdelta: event.latitudeDelta, longdelta: event.longitudeDelta, latitude: event.latitude, longitude: event.longitude, addressselected: details.formatted_address, address_get: details.formatted_address, })
                    //return this.props.locationget(data2);
                })
        }
        else {
            this.setState({ makermove: 1 })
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

                <View style={{ flex: 1, backgroundColor: '#ffffff' }}>

                    {this.state.latitude != 'NA' &&
                        <MapView
                            followsUserLocation={true}
                            // onUserLocationChange={event =>this.getCoordinates(this)}

                            // style={{ height: mobileH * 36 / 100, width: mobileW, color: Colors.black_color }}

                            style={StyleSheet.absoluteFill}
                            region={
                                this.getCoordinates(this)
                            }
                            //  region={this.getCoordinates(this)}
                            zoomEnabled={true}
                            provider={PROVIDER_GOOGLE}
                            minZoomLevel={2}
                            maxZoomLevel={20}
                            rotateEnabled={true}
                            pitchEnabled={true}
                            showsUserLocation={false}
                            userLocationPriority='high'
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
                            ref={c => this.mapView = c}
                        >

                            {
                                this.state.live_location_arr != "NA" && <Marker.Animated
                                    coordinate={{
                                        latitude: parseFloat(this.state.live_location_arr['latitude']),
                                        longitude: parseFloat(this.state.live_location_arr['longitude']),
                                    }}

                                >
                                    <Image source={localimag.Group_2484}
                                        style={{
                                            height: mobileW * 10 / 100, width: mobileW * 10 / 100,
                                            resizeMode: 'cover',
                                        }} />
                                </Marker.Animated>

                            }



                            {/* =======pickup and drop off marker======= */}

                            {
                                this.state.cordinate_arr != 'NA' ? <>
                                    <Marker pinColor='#7F0000' coordinate={this.state.cordinate_arr[0]}  >

                                        <Image source={localimag.Frame_119}
                                            style={{
                                                height: mobileW * 5 / 100, width: mobileW * 5 / 100,
                                                resizeMode: 'cover',
                                            }} />
                                    </Marker>
                                    <Marker pinColor='#48A74C' coordinate={this.state.cordinate_arr[1]} >
                                        <Image source={localimag.Frame_120}
                                            style={{
                                                height: mobileW * 5 / 100, width: mobileW * 5 / 100,
                                                resizeMode: 'cover',
                                            }} />

                                    </Marker>
                                </> : null
                            }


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
                                            right: ( config.device_type == 'ios' ? mobileW * 7 / 100 : mobileW * 20/100),
                                            bottom: ( config.device_type == 'ios' ? mobileW * 7 / 100 : mobileW * 20/100),
                                            left: ( config.device_type == 'ios' ? mobileW * 7 / 100 : mobileW * 20/100),
                                            top: ( config.device_type == 'ios' ? mobileW * 7 / 100 : mobileW * 20/100),
                                          }
                                    });

                                }
                                }


                            />



                        </MapView>
                    }

                    <TouchableOpacity
                        onPress={() => this.props.navigation.goBack()}
                        activeOpacity={1}
                        style={{ width: mobileW * 8 / 100, marginTop: mobileH * 4 / 100, marginLeft: mobileW * 5 / 100, alignItems: 'center' }}>
                        <Image resizeMode='contain' style={{ width: mobileW * 5.5 / 100, height: mobileW * 5.5 / 100, transform: [config.language == 1 ? { scaleX: -1, } : { scaleX: 1, },], }}
                            source={localimag.backArrowBlack}></Image>
                    </TouchableOpacity>

                </View>

                {/* <KeyboardAwareScrollView showsVerticalScrollIndicator={false}
                    scrollEnabled={false}
                    showsHorizontalScrollIndicator={false} contentContainerStyle={{ width: mobileW, alignItems: 'center', paddingBottom: mobileH * 5 / 100 }} keyboardShouldPersistTaps='handled'> */}

                {/* <ImageBackground source={localimag.map_3} style={{
                        width: mobileW,
                        height: mobileH,

                    }} resizeMode='cover'>

                        <TouchableOpacity
                            onPress={() => this.props.navigation.goBack()}
                            activeOpacity={1}
                            style={{ width: mobileW * 15 / 100, marginTop: mobileH * 4 / 100, marginLeft: mobileW * 5 / 100 }}>
                            <Image resizeMode='contain' style={{ width: mobileW * 5.5 / 100, height: mobileW * 5.5 / 100, }}
                                source={localimag.backArrowBlack}></Image>
                        </TouchableOpacity>

                    </ImageBackground>

                </KeyboardAwareScrollView> */}

            </SafeAreaView>
        )
    }
}

const styles = StyleSheet.create({
    container:
    {
        flex: 1,
        backgroundColor: Colors.whiteColor
    },
})


export default Map