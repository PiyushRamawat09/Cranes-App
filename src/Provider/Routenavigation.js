import React, { Component, useState, useEffect } from 'react'
import { createStackNavigator, TransitionPresets, CardStyleInterpolators } from '@react-navigation/stack';
import { mobileH, mobileW, Colors, localimag, consolepro, config, apifuntion, msgProvider, msgTitle, msgText, localStorage } from './utilslib/Utils';

import { Image, TouchableOpacity } from 'react-native';

// dont change auth page start---
import Splash from '../Provider/Splash'
import Login from '../Auth/login';
import OtpVerification from '../Auth/OtpVerification'
import Forgotpassword from '../Auth/Forgotpassword';
import Contentpage from '../Auth/Contentpage';
import Setting from '../Auth/Settings';
import Contactus from '../Auth/Contactus';
import Changepassword from '../Auth/Changepassword';
import DeleteAccount from '../Auth/DeleteAccount';
import ForgotOTPVerify from '../Auth/ForgotOtpVerify'
import CreatePassword from '../Auth/CreatePassword'
import Signup from '../Auth/Signup';
import Faq from '../Auth/Faq';
import Notification from '../Auth/Notification';


//-------for chat section start ------------
import Chat from '../ChatProvider/Chat'
import Inbox from '../ChatProvider/Inbox'
import ViewImage from '../ChatProvider/ViewImage'
import ChatReport from '../ChatProvider/ChatReport'

//------- for booking chat 
import ChatBooking from '../ChatProvider/ChatBooking'
import InboxBooking from '../ChatProvider/InboxBooking'
//-------for chat section end ------------


import Editprofile from '../Auth/Editprofile';


// ========Piyush========================

import TowingType from '../TowingType';
import Details from '../Details';
import MyBookings from '../MyBookings';
import MyInbox from '../MyInbox';
import Mywallet from '../Mywallet';
import MyProfile from '../MyProfile';

import BookingStatus from '../BookingStatus';
// import Inprogress_details from '../Inprogress_details';
// import Complete_details from '../Complete_details';
import Map from '../Map';
import MyChatting from '../MyChatting';
import AddProfile from '../AddProfile';
import Language from '../Language';

import CancelReason from '../CancelReason';

import Home from '../Home';
import PlumberScreen from '../stripcode/PlumberScreen';
import BookingDetails from '../stripcode/src/BookingDetails';
import RateNow from '../stripcode/RateNow';

import Cancel_details from '../Cancel_details';

import MyRatings from '../MyRatings';
import Grouting from '../Grouting';
import DrawerScreen from '../DrawerScreen';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { DrawerActions, useFocusEffect, useNavigation } from '@react-navigation/native';



// import Add_card from '../stripcode/src/Add_card';
// import Payment_savecard from '../stripcode/src/Payment_savecard';
// import Your_card from '../stripcode/src/Your_card';

// ========Location Map ==============

// import LocationMap from '../LocationMap'
// dont change auth page end---
const Stack = createStackNavigator();

const Drawer = createDrawerNavigator();

function MydrawerMarketing(props) {

  const navigation = useNavigation();
  const [notificationCount, setNotificationCount] = useState(0);

  useEffect(() => {
    GetNotificationCount()
  }, [])

  useFocusEffect(() => {
    navigation.addListener('focus', payload =>
      GetNotificationCount()
    );
  });
  
  const GetNotificationCount = async () => {

    var user_arr = await localStorage.getItemObject('user_arr')
    var userId = user_arr.user_id;

    consolepro.consolelog("User ID...", userId)

    let url = config.baseURL + "notification_count.php?user_id=" + userId;

    consolepro.consolelog('url', url)

    apifuntion.getApi(url, 1).then((obj) => {

      consolepro.consolelog(obj)
      if (obj.success == 'true') {

        var notification_Count = obj.notification_count

        // consolepro.consolelog("Notification Count Obj", notificationCount)

       
          setNotificationCount(notification_Count)

        consolepro.consolelog("Notification Count", notificationCount)
      }
      else {
        return false;
      }

    }).catch((error) => {
      consolepro.consolelog("-------- error ------- " + error);
      msgProvider.alert(msgTitle.internet[config.language], msgText.networkconnection[config.language], false);
    })


  }
  return (
    <Drawer.Navigator
      screenOptions={{

        drawerType: 'front',
      }}
      drawerStyle={{
        width: mobileW * 85 / 100,
      }}
      drawerContent={props => <DrawerScreen {...props} />}>
      <Drawer.Screen
        name="Home"
        options={{
          headerTitle: false,
          headerShown: true,
          headerTintColor: Colors.whiteColor,
          headerStyle: {
            backgroundColor: Colors.header_color,
            height: mobileH * 7.5 / 100,
          },

          headerLeft: () => (
            <TouchableOpacity activeOpacity={0.7}
              onPress={() => props.navigation.dispatch(DrawerActions.openDrawer())}
              style={{
                marginLeft: mobileW * 5 / 100
              }}>
              <Image source={localimag.sidebar} style={{
                height: mobileW * 5.5 / 100,
                width: mobileW * 5.5 / 100,
                resizeMode: 'contain',
              }}></Image>
            </TouchableOpacity>
          ),

          headerRight: () => (
            <TouchableOpacity onPress={() => props.navigation.navigate('Notification')} activeOpacity={0.7} style={{
              marginRight: mobileW * 5 / 100
            }}>


              {
                notificationCount > 0 ?  <Image source={localimag.notification_bell_icon} style={{
                  height: mobileW * 5.5 / 100,
                  width: mobileW * 5.5 / 100,
                  resizeMode: 'contain',
                }}></Image> :  <Image source={localimag.notificationEmpty} style={{
                  height: mobileW * 5.5 / 100,
                  width: mobileW * 5.5 / 100,
                  resizeMode: 'contain',
                }}></Image>
              }


            </TouchableOpacity>
          )

        }}
        component={Home}
      />
    </Drawer.Navigator>
  );
}


const Stacknav = (navigation) => {
  return (
    <Stack.Navigator
      initialRouteName={'Splash'}
      screenOptions={{
        cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS
      }}
    >
      <Stack.Screen name="Splash" component={Splash} options={{ headerShown: false }} />
      <Stack.Screen name="Login" component={Login} options={{ headerShown: false, gestureEnabled: false }} />
      <Stack.Screen name="Signup" component={Signup} options={{ headerShown: false }} />
      <Stack.Screen name="OtpVerification" component={OtpVerification} options={{ headerShown: false, }} />
      <Stack.Screen name="Forgotpassword" component={Forgotpassword} options={{ headerShown: false }} />
      <Stack.Screen name="ForgotOTPVerify" component={ForgotOTPVerify} options={{ headerShown: false }} />
      <Stack.Screen name="CreatePassword" component={CreatePassword} options={{ headerShown: false, gestureEnabled: false }} />
      <Stack.Screen name="Setting" component={Setting} options={{ headerShown: false }} />
      <Stack.Screen name="Contentpage" component={Contentpage} options={{ headerShown: false }} />
      <Stack.Screen name="Contactus" component={Contactus} options={{ headerShown: false }} />
      <Stack.Screen name="Changepassword" component={Changepassword} options={{ headerShown: false }} />
      <Stack.Screen name="DeleteAccount" component={DeleteAccount} options={{ headerShown: false }} />
      <Stack.Screen name="Home" component={MydrawerMarketing} options={{ headerShown: false, gestureEnabled: false }} />
      <Stack.Screen name="Ratenow" component={RateNow} options={{ headerShown: false }} />
      <Stack.Screen name="myRating" component={MyRatings} options={{ headerShown: false }} />
      <Stack.Screen name="plumber" component={PlumberScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Faq" component={Faq} options={{ headerShown: false }} />
      <Stack.Screen name="Notification" component={Notification} options={{ headerShown: false }} />
      {/* for chat start  */}
      <Stack.Screen name="Chat" component={Chat} options={{ headerShown: false }} />
      <Stack.Screen name="ViewImage" component={ViewImage} options={{ headerShown: false }} />
      <Stack.Screen name="ChatReport" component={ChatReport} options={{ headerShown: false }} />
      <Stack.Screen name="Inbox" component={Inbox} options={{ headerShown: false }} />
      <Stack.Screen name="ChatBooking" component={ChatBooking} options={{ headerShown: false }} />
      <Stack.Screen name="InboxBooking" component={InboxBooking} options={{ headerShown: false }} />
      <Stack.Screen name="Booking" component={BookingDetails} options={{ headerShown: false }} />
      <Stack.Screen name="grouting" component={Grouting} options={{ headerShown: false }} />
      <Stack.Screen name="TowingType" component={TowingType} options={{ headerShown: false }} />
      <Stack.Screen name="Details" component={Details} options={{ headerShown: false }} />
      <Stack.Screen name="MyBookings" component={MyBookings} options={{ headerShown: false }} />
      <Stack.Screen name="MyInbox" component={MyInbox} options={{ headerShown: false }} />
      <Stack.Screen name="Mywallet" component={Mywallet} options={{ headerShown: false }} />
      <Stack.Screen name="MyProfile" component={MyProfile} options={{ headerShown: false }} />
      <Stack.Screen name="BookingStatus" component={BookingStatus} options={{ headerShown: false, gestureEnabled: false }} />
      {/* <Stack.Screen name="Inprogress_details" component={Inprogress_details} options={{ headerShown: false }} />
      <Stack.Screen name="Complete_details" component={Complete_details} options={{ headerShown: false }} /> */}
      <Stack.Screen name="Map" component={Map} options={{ headerShown: false }} />
      <Stack.Screen name="MyChatting" component={MyChatting} options={{ headerShown: false }} />
      <Stack.Screen name="AddProfile" component={AddProfile} options={{ headerShown: false, gestureEnabled: false }} />
      <Stack.Screen name="Language" component={Language} options={{ headerShown: false, }} />
      <Stack.Screen name="CancelReason" component={CancelReason} options={{ headerShown: false, }} />
      <Stack.Screen name="Cancel_details" component={Cancel_details} options={{ headerShown: false, }} />
      <Stack.Screen name="Editprofile" component={Editprofile} options={{ headerShown: false, }} />

      {/* ======Stripe========= */}

      {/* <Stack.Screen name="Add_card" component={Add_card} options={{ headerShown: false }} />
      <Stack.Screen name="Your_card" component={Your_card} options={{ headerShown: false }} />
      <Stack.Screen name="Payment_savecard" component={Payment_savecard} options={{ headerShown: false }} /> */}


      {/* ========== location Map ========== */}
      {/* <Stack.Screen name="LocationMap" component={LocationMap} options={{ headerShown: false }} /> */}


      {/* for chat end  */}
    </Stack.Navigator>
  );
}
export default Stacknav