import React, { Component } from 'react'
import { Modal, Text, View, StyleSheet, PermissionsAndroid, Platform, TouchableOpacity, Image, SafeAreaView, StatusBar } from 'react-native'

import { localStorage } from './Provider/localStorageProvider';
import { Colors, Font } from './Provider/Colorsfont';
import { config } from './Provider/configProvider';

import { Lang_chg } from './Provider/Language_provider';
import { mobileH, mobileW, msgProvider, consolepro, localimag } from './Provider/utilslib/Utils';

import Geolocation from '@react-native-community/geolocation';
import MapView, { Marker, PROVIDER_GOOGLE, } from 'react-native-maps';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import HideWithKeyboard from 'react-native-hide-with-keyboard';
import LinearGradient from 'react-native-linear-gradient';

import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

export default class LocationMap extends Component {
    constructor(props) {
        super(props);
        this.state = {
            // pagename: this.props.route.params.pagename,
            loading: false,
            modalVisible1: false,
            latitude: config.latitude,
            longitude: config.longitude,
            latdelta: '0.0421',
            longdelta: '0.0444',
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
        };
        this.getlatlong();
        //global.props.showLoader();

    }
    componentDidMount() {
        consolepro.consolelog('I am in componentdidmount of map provider')
    }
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

    continue_btn = () => {
        if (this.state.address_get != "") {
            global.global_user_address = this.state.address_get;
            global.global_user_address_lat = this.state.latitude
            global.global_user_address_long = this.state.longitude
            var address_get = this.state.address_get
            global.address = this.state.address_get
            // localStorage.setItemString('address_get')
            consolepro.consolelog('address_get236', this.state.address_get)
            consolepro.consolelog('address', address)
            consolepro.consolelog(global_user_address_lat)
            consolepro.consolelog(global_user_address_long)
            consolepro.consolelog('global_user_addressglobal_user_addressglobal_user_address88888888', global_user_address)
            // return false
            this.props.navigation.navigate('')
        } else {
            msgProvider.toast(Lang_chg.emptyCurrentaddress[config.language], 'center')
            return false
        }
    }
    goback = () => {
        this.props.navigation.goBack()
    }

    render() {
        return (
            <SafeAreaView style={styles.container}>
                <StatusBar
                    hidden={false}
                    translucent={false}
                    backgroundColor={Colors.whiteColor}
                    barStyle="dark-content"
                    networkActivityIndicatorVisible={true}
                />

                {/* =====Header=========== */}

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
                            onPress={() =>
                                this.props.navigation.navigate('Home')

                            }
                        >
                            <Image source={localimag.header_back}
                                resizeMode='contain'
                                style={{
                                    width: mobileW * 5.5 / 100,
                                    height: mobileW * 5.5 / 100,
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
                        }}>{Lang_chg.MapTxt[config.language]}</Text>
                    </View>
                </View>


                {this.state.latitude != 'NA' &&
                    <View style={{ flex: 1, backgroundColor: '#ffffff' }}>
                        <MapView
                            followsUserLocation={true}
                            // onUserLocationChange={event =>this.getCoordinates(this)}

                            style={{ flex: 1, color: Colors.black_color }}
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
                            ref={this.setMapRef}
                        >
                            <Marker.Animated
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
                                        height: mobileW * 10 / 100, width: mobileW * 10 / 100,
                                        resizeMode: 'contain',
                                    }} />
                            </Marker.Animated>
                        </MapView>
                        <View style={{ position: 'absolute', width: mobileW, top: 0 }}>
                            <View style={{ flex: 1, }}>
                                <GooglePlacesAutocomplete
                                    placeholder='Search'
                                    textInputProps={{
                                        placeholderTextColor: Colors.placeholder_color,
                                        color: Colors.black_color
                                    }}
                                    minLength={1} // minimum length of text to search
                                    autoFocus={false}
                                    returnKeyType={'search'} // Can be left out for default return key https://facebook.github.io/react-native/docs/textinput.html#returnkeytype
                                    listViewDisplayed={this.state.addressbar2} // true/false/undefined
                                    fetchDetails={true}
                                    ref={(instance) => { this.GooglePlacesRef = instance, consolepro.consolelog('I am here..') }}
                                    renderDescription={row => row.description} // custom description render
                                    onPress={(data, details = null) => {
                                        //alert('hi pulkit')
                                        this.setState({ continue_btn: true })
                                        console.log('datalocation', details)
                                        let city = 'unknown';
                                        for (let i = 0; i < details.address_components.length; i++) {
                                            if (details.address_components[i].types[0] == "locality") {
                                                city = details.address_components[i].long_name
                                            }
                                        }
                                        let data2 = { 'latitude': details.geometry.location.lat, 'longitude': details.geometry.location.lng, 'address': details.formatted_address, 'city': city }
                                        var address_map = data2
                                        var filter_address = data2
                                        consolepro.consolelog('hellooooo', address_map)
                                        this.setState({
                                            addressbar: true, latitude: details.geometry.location.lat, longitude: details.geometry.location.lng,
                                            address_get: details.formatted_address,
                                        })
                                        // return this.props.locationget(data2);
                                    }}
                                    // getDefaultValue={() => {
                                    //   return  selleraddress!='NA'?selleraddress.address:'' // text input default value
                                    // }}
                                    query={{
                                        // available options: https://developers.google.com/places/web-service/autocomplete
                                        key: config.mapkey,
                                        language: config.maplanguage, // language of the results
                                        //  types: '(cities)',  default: 'geocode'
                                    }}
                                    styles={{
                                        textInputContainer: {
                                            backgroundColor: '#ffffff',
                                            marginTop: 2 * mobileH / 100,
                                            //  borderWidth:1,
                                            // boderColor:'gray',
                                            alignSelf: 'center',
                                            height: mobileH * 7 / 100,
                                            width: mobileW * 92 / 100,
                                            alignItems: 'center',
                                            elevation: 3,
                                            shadowColor: '#000',
                                            shadowOffset: { width: 1, height: 1 },
                                            shadowOpacity: 0.3,
                                            justifyContent: 'center',
                                            borderRadius: mobileW * 2 / 100, color: Colors.black_color
                                        },
                                        textInput: {
                                            // marginLeft: 7,
                                            // marginRight: 10,
                                            textAlign: 'left',
                                            height: mobileH * 5 / 100,
                                            width: mobileW,
                                            //borderRadius: 10,
                                            backgroundColor: Colors.white,
                                            color: 'black',
                                            fontSize: mobileW * 4 / 100,
                                        },
                                        predefinedPlacesDescription: {
                                            color: '#1faadb',
                                        },
                                        description: {
                                            fontFamily: Font.FontRegular,
                                            color: Colors.black_color
                                        },
                                        container: {
                                            borderRadius: 10,
                                        },
                                        poweredContainer: {
                                            backgroundColor: Colors.app_bl_ack,
                                            borderRadius: 25,
                                            color: '#FFFFFF'
                                        },
                                        listView: {
                                            backgroundColor: '#FFFFFF',
                                            color: Colors.black_color,
                                            // backgroundColor : 'red',

                                            // marginTop: 30,
                                            // borderWidth: 1,
                                            //  boderColor: 'black'
                                        }
                                    }}
                                    currentLocation={false} // Will add a 'Current location' button at the top of the predefined places list
                                    currentLocationLabel="Current location"
                                    nearbyPlacesAPI="GooglePlacesSearch" // Which API to use: GoogleReverseGeocoding or GooglePlacesSearch
                                    GoogleReverseGeocodingQuery={{
                                        // available options for GoogleReverseGeocoding API : https://developers.google.com/maps/documentation/geocoding/intro
                                    }}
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
                                        'country'
                                    ]} // filter the reverse geocoding results by types - ['locality', 'administrative_area_level_3'] if you want to display only cities
                                    //   predefinedPlaces={[homePlace, workPlace]}
                                    debounce={100}
                                    renderLeftButton={() =>
                                        <Image resizeMode='contain' source={localimag.search_icon} style={{ width: mobileW * 6 / 100, height: mobileW * 6 / 100, alignSelf: 'center', paddingRight: 10, marginLeft: mobileW * 3 / 100, bottom: 1.5 }} />
                                    }
                                    renderRightButton={() => (config.device_type == 'android' ? <TouchableOpacity activeOpacity={0.7} style={{ alignSelf: 'center', paddingRight: 10 }} onPress={() => { this.GooglePlacesRef.setAddressText(""); this.setState({ addressselected: 'search', address: '', address_get: '' }) }}>
                                        <Image style={{ alignSelf: 'center', width: mobileW * 6 / 100, height: mobileW * 6 / 100 }} source={localimag.cancel}>
                                        </Image>
                                    </TouchableOpacity> : null)}

                                // renderRightButton={() => (<TouchableOpacity style={{ alignSelf: 'center', paddingRight: 10 }}
                                // onPress={() => { this.GooglePlacesRef.setAddressText(""); this.setState({ addressselected: 'Search' }) }}>
                                // {Platform.OS == 'android' &&
                                //   <Image source={localimag.cross}
                                //     style={{ width: mobileW * 3.5 / 100, height: mobileW * 3.5 / 100, resizeMode: 'contain', marginRight: mobileW * 2 / 100, tintColor: 'black' }}>
                                //   </Image>
                                // }
                                // </TouchableOpacity>)}
                                />
                            </View>
                        </View>
                    </View>
                }
                {/* <View style={{ position: 'absolute', bottom: mobileH * 0 / 100, width: mobileW, }}> */}

                {/* =====================Select Location==================================== */}


                <HideWithKeyboard>
                    <KeyboardAwareScrollView contentContainerStyle={{ paddingBottom: mobileW * 10 / 100 }} >

                        <View style={{
                            width: mobileW,
                            height: mobileH * 7 / 100,
                            backgroundColor: Colors.select_location,
                            justifyContent: 'center',
                            alignItems: 'center'
                        }}>
                            <Text style={{
                                color: Colors.whiteColor,
                                fontSize: mobileW * 4 / 100,
                                fontFamily: Font.FontMedium
                            }}>{Lang_chg.select_location_txt[config.language]}</Text>
                        </View>



                        {/* ==========================pickup and Drop off location==================== */}


                        <View style={{
                            flexDirection: 'row',
                            // alignItems: 'center',
                            marginTop: mobileH * 3 / 100,
                        }}>

                            <View style={{
                                marginTop: config.device_type == 'ios' ? mobileH * 0.5 / 100 : mobileH * 1 / 100,
                                width: mobileW * 14 / 100
                            }}>
                                <Image source={localimag.select_location} style={{
                                    height: mobileH * 11 / 100,
                                    width: mobileW * 16 / 100,
                                    resizeMode: 'contain'
                                }}></Image>
                            </View>


                            <View>

                                {/* ============Pickup location=========== */}

                                <View style={{
                                    width: mobileW * 80 / 100,
                                    marginTop: config.device_type == 'ios' ? -mobileH * 1 / 100 : -mobileH * 1.2 / 100,
                                }}>

                                    <View style={{ width: mobileW * 80 / 100 }}>


                                        <View style={{
                                            borderColor: '#EAEAEA',
                                            width: mobileW * 78 / 100,
                                            borderBottomWidth: 1,
                                            paddingVertical: mobileW * 2.3 / 100,
                                            // borderRadius: mobileW * 1 / 100,
                                            flexDirection: 'row',
                                            borderBottomColor: Colors.placeholder_color2,

                                            backgroundColor: Colors.whiteColor,

                                        }}>
                                            <TouchableOpacity activeOpacity={0.7} onPress={() => this.setState({ pickupmodal: true })} style={{ width: mobileW * 78 / 100, paddingHorizontal: 0 }}>

                                                <Text
                                                    numberOfLines={1}
                                                    style={{
                                                        fontFamily: Font.FontSemiBold,
                                                        fontSize: mobileW * 3.5 / 100,
                                                        color: Colors.placeholderColor_3,
                                                        textAlign: config.language == 1 ? 'left' : 'left'

                                                    }}>{Lang_chg.pickupLocation[config.language]}
                                                </Text>

                                                {/* } */}
                                            </TouchableOpacity>

                                        </View>
                                    </View>


                                </View>

                                {/* ========Drop Off location========= */}

                                <View style={{
                                    width: mobileW * 80 / 100,
                                    marginTop: config.device_type == 'ios' ? mobileH * 4.3 / 100 : mobileH * 3.5 / 100,
                                }}>

                                    <View style={{ width: mobileW * 80 / 100 }}>


                                        <View style={{
                                            borderColor: '#EAEAEA',
                                            width: mobileW * 78 / 100,
                                            borderBottomWidth: 1,
                                            paddingVertical: mobileW * 2.3 / 100,
                                            // borderRadius: mobileW * 1 / 100,
                                            flexDirection: 'row',
                                            borderBottomColor: Colors.placeholder_color2,

                                            backgroundColor: Colors.whiteColor,

                                        }}>
                                            <TouchableOpacity activeOpacity={0.7} onPress={() => this.setState({ dropupmodal: true })} style={{ width: mobileW * 78 / 100, paddingHorizontal: 0 }}>

                                                <Text
                                                    numberOfLines={1}
                                                    style={{
                                                        fontFamily: Font.FontSemiBold,
                                                        fontSize: mobileW * 3.5 / 100,
                                                        color: Colors.placeholderColor_3,
                                                        textAlign: config.language == 1 ? 'left' : 'left'

                                                    }}>{Lang_chg.dropOffLocation[config.language]}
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
                            onPress={() => this.props.navigation.navigate('TowingType')}
                            activeOpacity={0.7}
                        >
                            <LinearGradient colors={['#4264AA', '#324B80']} style={{
                                borderWidth: 1,
                                borderRadius: mobileW * 20 / 100,
                                borderColor: Colors.whiteColor,
                                marginTop: mobileH * 4 / 100,
                                height: mobileH * 6.2 / 100,
                                alignItems: 'center',
                                justifyContent: 'center',

                                width: mobileW * 85 / 100,
                                alignSelf: 'center'

                            }}>
                                <Text style={{
                                    color: Colors.whiteColor,
                                    fontSize: mobileW * 4 / 100,
                                    fontFamily: Font.FontMedium
                                }}>{Lang_chg.continue_txt[config.language]}</Text>
                            </LinearGradient>
                        </TouchableOpacity>


                        {/* =========OR text======================= */}

                        <View style={styles.bottomContainer}>
                            <View style={styles.bottomLine}></View>
                            <Text style={styles.bottomTxt}>{Lang_chg.or_txt[config.language]}
                            </Text>
                            <View style={styles.bottomLine}></View>
                        </View>



                        {/* ============================Immediate Asssistacne button================ */}


                        <TouchableOpacity
                            onPress={() => this.props.navigation.navigate('')}
                            activeOpacity={0.7}

                            style={{
                                borderWidth: 1,
                                borderRadius: mobileW * 20 / 100,
                                borderColor: Colors.whiteColor,
                                marginTop: mobileH * 3.5 / 100,
                                height: mobileH * 6.2 / 100,
                                alignItems: 'center',
                                justifyContent: 'center',
                                backgroundColor: Colors.immediate_assistBtn,
                                width: mobileW * 85 / 100,
                                alignSelf: 'center',
                                flexDirection: 'row'

                            }}>
                            <View style={{
                                width: mobileW * 7 / 100
                            }}>
                                <Image source={localimag.call_icon} style={{
                                    height: mobileW * 4.5 / 100,
                                    width: mobileW * 4.5 / 100,
                                    resizeMode: 'contain'
                                }}></Image>
                            </View>
                            <Text style={{
                                color: Colors.whiteColor,
                                fontSize: mobileW * 4 / 100,
                                fontFamily: Font.FontMedium
                            }}>{Lang_chg.immediate_assist_txt[config.language]}</Text>

                        </TouchableOpacity>
                    </KeyboardAwareScrollView>
                </HideWithKeyboard>
                {/* <HideWithKeyboard>
                        <TouchableOpacity activeOpacity={0.7} style={{ width: mobileW * 15 / 100, alignSelf: 'flex-end', marginRight: mobileW * 3 / 100, bottom: mobileH * 2 / 100, }} onPress={() => { this.getlatlong(); }}>
                            <Image resizeMode='contain' style={{
                                width: mobileW * 14 / 100, height: mobileW * 14 / 100,
                            }}
                                source={localimag.locatiopRed} />
                        </TouchableOpacity>

                       
                        {/* =================Continue============================= */}

                {/* <TouchableOpacity
                            onPress={() => {
                                var getadd = this.GooglePlacesRef.getAddressText();
                                var address_get = this.state.address_get;

                                consolepro.consolelog({ getadd, address_get })
                                if (getadd == '' || address_get == '') {
                                    // msgProvider.toast(Lang_chg.emptyCurrentaddress[config.language], 'center')
                                    return false
                                }
                                this.continue_btn()
                            }}
                            activeOpacity={0.7}
                        >
                            <LinearGradient colors={['#4264AA', '#324B80']} style={{
                                borderWidth: 1,
                                borderRadius: mobileW * 20 / 100,
                                borderColor: Colors.whiteColor,
                                marginTop: mobileH * 4 / 100,
                                height: mobileH * 6.2 / 100,
                                alignItems: 'center',
                                justifyContent: 'center',

                                width: mobileW * 85 / 100,
                                alignSelf: 'center'

                            }}>
                                <Text style={{
                                    color: Colors.whiteColor,
                                    fontSize: mobileW * 4 / 100,
                                    fontFamily: Font.FontMedium
                                }}>{Lang_chg.continue_txt[config.language]}</Text>
                            </LinearGradient>
                        </TouchableOpacity>

                    </HideWithKeyboard> */}
                {/* </View> */}
            </SafeAreaView>
        )
    }
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF'
    },
    button: {
        backgroundColor: '#00a1e4',
        width: 180,
        borderRadius: 45,
        paddingVertical: 10
    },
    searchbutton: {
        backgroundColor: '#00a1e4',

        borderRadius: 45,
        paddingVertical: 11,
        marginTop: 20,
        marginBottom: 8,
        textAlign: 'center',
        color: '#FFFFFF',
        position: "absolute", bottom: 10, width: '80%',
        alignSelf: 'center'
    },
    searchbar: {
        flexDirection: "row",
        width: '80%',
        marginHorizontal: 20,
        backgroundColor: '#FFFFFF',
        marginTop: 10,
        marginRight: 10,
        elevation: 10,
        borderRadius: 15,
        alignSelf: 'center',
        shadowOffset: {
            height: 7,
            width: 0
        },
        shadowColor: "rgba(0,0,0,1)",
        shadowOpacity: 0.49,
        shadowRadius: 5,
    },
    bottomContainer: {
        alignSelf: 'center',
        width: mobileW * 82 / 100,
        alignItems: 'center',
        marginTop: mobileW * 5 / 100,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    bottomLine: {
        height: 0.8,
        width: mobileW * 37 / 100,
        backgroundColor: Colors.black_color
    },

    bottomTxt: {
        fontSize: 12,
        color: Colors.black_color,
        fontFamily: Font.FontSemiBold
    }
})

