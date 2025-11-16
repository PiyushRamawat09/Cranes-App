import React, {Component} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  FlatList,
  ImageBackground,
  TouchableOpacity,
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
  msgText,
  msgTitle,
} from './Provider/utilslib/Utils';

import Carousel from 'react-native-banner-carousel';
import {TextInput} from 'react-native-gesture-handler';
import LinearGradient from 'react-native-linear-gradient';

export class TowingType extends Component {
  _didFocusSubscription;
  _willBlurSubscription;

  constructor(props) {
    super(props);
    this.state = {
      search: '',
      pickup: '',
      dropOff: '',
      data: [
        {
          id: 0,
          towing_type: 'Normal Towing',
          description: 'Suitable for normal cars',
          distance: '75/Km AED',
          image: localimag.normal_towing,
        },
        {
          id: 1,
          towing_type: 'Full Down',
          description: 'Suitable for sports and low height cars',
          distance: '80/Km AED',
          image: localimag.full_down,
        },
        {
          id: 2,
          towing_type: 'Covered Recovery',
          description: 'To transport luxurious and rare vehicles',
          distance: '80/Km AED',
          image: localimag.covered_recovery,
        },
        {
          id: 3,
          towing_type: 'Heavy Equipment Towing',
          description: 'Towing all type of machinery and equipment',
          distance: '85/Km AED',
          image: localimag.heavy_equipment,
        },
        {
          id: 4,
          towing_type: 'Heavy Equipment Towing',
          description: 'Towing all type of machinery and equipment',
          distance: '85/Km AED',
          image: localimag.heavy_equipment,
        },
      ],

      loader: 0,

      towing_arr: 'NA',

      cordinate_arr: this.props.route.params.cordinate_arr,
    };

    this._didFocusSubscription = props.navigation.addListener(
      'focus',
      payload => this.getTowingTypes(),
    );
  }

  componentDidMount() {
    consolepro.consolelog('I am on Towing page');
    this.getTowingTypes();
  }

  getTowingTypes = async () => {
    var user_arr = await localStorage.getItemObject('user_arr');
    var userId = user_arr.user_id;
    consolepro.consolelog('User ID...', userId);
    let url = config.baseURL + 'get_all_towing_type.php?user_id=' + userId;
    consolepro.consolelog('url', url);
    apifuntion
      .getApi(url, this.state.loader)
      .then(obj => {
        consolepro.consolelog(obj);
        if (obj.success == 'true') {
          var towing_arr = obj.towing_arr;

          //consolepro.consolelog("")
          this.setState({
            towing_arr: towing_arr,
            loader: 1,
          });
          consolepro.consolelog('Towing Array...', obj.towing_arr);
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
                marginTop: mobileH * 1/ 100,
              }}>
              <TouchableOpacity
                style={{
                  marginLeft: mobileW * 5 / 100,
                  width: config.language == 1
                      ? (mobileW * 35) / 100
                      : (mobileW * 25) / 100,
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
                  // backgroundColor : 'red'
                }}>
                {Lang_chg.towing_type_txt[config.language]}
              </Text>
            </View>
          </View>

          <KeyboardAwareScrollView
            contentContainerStyle={{
              paddingBottom: (mobileH * 2) / 100,
              backgroundColor: Colors.app_back,
              // alignItems: 'center',

              // justifyContent:'center',
              paddingBottom: (mobileH * 15) / 100,
            }}
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}>
            {this.state.towing_arr != 'NA' ? (
              <FlatList
                data={this.state.towing_arr}
                keyExtractor={item => item.id}
                contentContainerStyle={{paddingBottom: (mobileH * 8) / 100}}
                renderItem={({item, index}) => {
                  return (
                    <TouchableOpacity
                      style={styles.mainContainer}
                      onPress={() => {
                        this.props.navigation.navigate('Details', {
                          item: item,
                          cordinate_arr: this.state.cordinate_arr,
                        });
                        global.towingDetails = item;
                      }}
                      activeOpacity={0.7}>
                      {/* ----------Image View----------- */}

                      <View>
                        <Image
                          source={{uri: config.img_url + item.image}}
                          style={{
                            height: (mobileW * 18) / 100,
                            width: (mobileW * 18) / 100,
                            resizeMode: 'cover',
                            borderRadius: (mobileW * 30) / 100,
                          }}></Image>
                      </View>

                      {/* ----------contentView-------- */}

                      <View style={{marginLeft: (mobileW * 2) / 100}}>
                        <View
                          style={{flexDirection: 'row', alignItems: 'center'}}>
                          <Text
                            style={{
                              color: Colors.black_color,
                              fontSize: (mobileW * 3.8) / 100,
                              fontFamily: Font.FontSemiBold,
                              width: (mobileW * 57) / 100,
                              textAlign: config.language == 0 ? 'left' : 'left',
                            }}>
                            {config.language == 1
                              ? item.title_arabic
                              : item.title}
                          </Text>

                          {/*========Book Button======== */}

                          {/* <TouchableOpacity
                                                        onPress={() => this.props.navigation.navigate('Details')}
                                                        activeOpacity={0.7}
                                                    > */}
                          <LinearGradient
                            colors={['#4264AA', '#324B80']}
                            style={{
                              borderWidth: 1,
                              borderRadius: (mobileW * 20) / 100,
                              borderColor: Colors.whiteColor,
                              // marginTop: mobileH * 3.5 / 100,
                              // height: mobileH * 2.5/ 100,
                              paddingVertical: (mobileH * 0.3) / 100,
                              alignItems: 'center',
                              // justifyContent: 'center',
                              backgroundColor: Colors.btn_background,
                              width: (mobileW * 13) / 100,
                              // alignSelf: 'center'
                            }}>
                            <Text
                              style={{
                                color: Colors.whiteColor,
                                fontSize: (mobileW * 2.5) / 100,
                                fontFamily: Font.FontMedium,
                              }}>
                              {Lang_chg.book_txt[config.language]}
                            </Text>
                          </LinearGradient>
                          {/* </TouchableOpacity> */}
                        </View>

                        <Text
                          style={{
                            color: Colors.placeholder_color2,
                            fontSize: (mobileW * 3.2) / 100,
                            fontFamily: Font.FontMedium,
                            marginTop: (mobileH * 0.5) / 100,
                            width: (mobileW * 69) / 100,
                            textAlign: config.language == 0 ? 'left' : 'left',
                          }}>
                          {config.language == 1
                            ? item.description_arabic
                            : item.description}
                        </Text>

                        <Text
                          style={{
                            color: Colors.select_location,
                            fontFamily: Font.FontSemiBold,
                            fontSize: (mobileW * 3.8) / 100,
                            marginTop: (mobileH * 0.5) / 100,
                            textAlign: config.language == 1 ? 'left' : 'left',
                          }}>{`${item.price}/Km IQD`}</Text>
                      </View>
                    </TouchableOpacity>
                  );
                }}
              />
            ) : (
              <View
                style={{
                  flex: 1,
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: (mobileH * 80) / 100,
                }}>
                {/* <Text style={{ color: Colors.black_color, fontSize: mobileW * 5 / 100, fontFamily: Font.FontSemiBold, marginTop: mobileH * 0.5 / 100 }}>No Towing Type Available</Text> */}
                <Text
                  style={{
                    color: Colors.black_color,
                    fontSize: (mobileW * 5) / 100,
                    fontFamily: Font.FontSemiBold,
                    marginTop: (mobileH * 0.5) / 100,
                  }}>
                  {Lang_chg.noTowingAvailable[config.language]}
                </Text>
              </View>
            )}
          </KeyboardAwareScrollView>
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
  mainContainer: {
    flexDirection: 'row',
    width: (mobileW * 95) / 100,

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

export default TowingType;
