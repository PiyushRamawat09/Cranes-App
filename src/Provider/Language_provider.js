import { Alert, ToastAndroid, I18nManager, Platform } from "react-native";
import { localStorage } from './localStorageProvider';
import { AsyncStorage } from 'react-native';
import { config } from "./configProvider";
import RNRestart from 'react-native-restart';
import { consolepro } from './Messageconsolevalidationprovider/Consoleprovider'
global.language_key = 1;
class Language_provider {

  language_get = async () => {
    var item = await localStorage.getItemObject('language');
    console.log('check launguage option', item)

    consolepro.consolelog('is rtl', I18nManager.isRTL)
    consolepro.consolelog('is rtl config', config.textalign)

    if (item != null) {
      console.log('kya bat h developer', config.language)
      config.language = item;
    }
    console.log('language_key123', config.language)
    if (item != null) {
      if (item == 0) {

        config.textalign = 'left'
        config.inverted = false
      } else {

        config.textalign = 'right'
        config.inverted = true
      }

    } else {
      I18nManager.forceRTL(false);
      I18nManager.allowRTL(false);
      config.textalign = 'left'
      config.inverted = false
      localStorage.setItemObject('language', 0)

    }
  }

  language_set = async (languagem) => {

    console.log('I18nManager.isRTL Developer', I18nManager.isRTL)
    if (languagem == 0) {
      I18nManager.forceRTL(false);
      I18nManager.allowRTL(false);
      config.textalign = 'left';
      config.inverted = false
      localStorage.setItemObject('language', 0)
      localStorage.removeItem('languagecathc')
      localStorage.removeItem('languagesetenglish');
      config.language = 0
    }
    else {
      I18nManager.forceRTL(true);
      I18nManager.allowRTL(true);
      config.textalign = 'right';
      config.inverted = true
      localStorage.setItemObject('language', 1)
      localStorage.setItemObject('languagecathc', 0)
      config.language = 1
    }

    setTimeout(() => {
      RNRestart.Restart()
    }, 500);
  }
	// Media option ///////////////////
	MediaCamera = ['Choose Camera', 'اختر الكاميرا'];
	Mediagallery = ['Choose Gallery', 'اختر المعرض'];
	cancelmedia = ['Cancel', 'الغاء'];

	//-----------not for developer use start ------------------//
	go_back_txt = ['Go back', 'الرجوع']
	do_you_want_exit_txt = ['Do you want to exit app', 'هل تريد الخروج من التطبيق']
	do_you_want_goback_txt = ['Do you want to go back', 'هل تريد الرجوع']
	verify_txt = ['Verify', 'تأكيد']
	resend_txt = ['Resend', 'إعادة إرسال']
	email_txt = ['Email', 'بريد إلكتروني']
	OTP_txt = ['OTP', 'رقم الكود']
	Logout_txt = ['Logout', 'تسجيل خروج']
	are_you_logout = ['Are you sure , you want to logout?', 'هل أنت متأكد أنك تريد تسجيل الخروج؟']
	notification_arr = ['Notification', 'إشعار']
	terms_and_condition_txt = ['I accept all terms and conditions and privacy policy', 'أوافق على جميع الشروط والأحكام وسياسة الخصوصية', 'Terms and Conditions', 'Terms and Conditions']
	privacy_policy_txt = ['Privacy Policy', 'سياسة الخصوصية']
	about_us_txt = ['About Us', 'معلومات عنا']
	delete_account_txt = ['Delete Account', 'حذف الحساب']
	are_you_sure_delete_txt = ['Are you sure? you want to delete your account', 'هل انت متأكد من حذف الحساب؟']
	content_not_found = ['Content Not Available', 'المحتوى غير متوفر']
	Contactus = ['Contact Us', 'اتصل بنا']
	changepassword_txt = ['Change Password', 'تغيير كلمة المرور']
	Setting = ['Setting', 'جلسة']
	notification = ['notification', 'إشعار']
	rate_app = ['Rate App', 'قيم التطبيق']
	share_app = ['Share App', 'شارك التطبيق']
	Logout = ['Logout', 'تسجيل خروج']
	Show = ['Show', 'عرض']
	Hide = ['Hide', 'اخفاء']

	resendOtp = ['Resend OTP', 'إعادة إرسال كلمة المرور لمرة واحدة']

	//--for chat start --------

	online_txt = ['Online', 'متصل']
	offline_txt = ['Offline', 'غير متصل على الانترنت']
	type_something_txt = ['Type Something', 'اكتب شيئا']

	//-----------------------chat page-------------------------------//
	chattextinputmessage = ['Message', '']
	chataction = ['Action', 'Action', '']
	chatreport = ['Report User', 'الابلاغ عن المستخدم']
	chatclear = ['Clear Chat', 'مسح الدردشة']
	chatcancel = ['Cancel', 'الغاء']
	reportmessagepopup = ['Are your sure you want to ? report', 'هل أنت متأكد أنك تريد ذلك؟ الابلاغ']
	chatclearpopup = ['Are your sure you to ? clear chat', 'هل أنت متأكد من ذلك؟ مسح الدردشة']
	ChooseMedia = ['Choose', ''];
	Confirm = ["Confirm", '']
	block_permission = ['Are you sure? you want to block this user', 'هل أنت متأكد؟ تريد حظر هذا المستخدم']
	unblock_permission = ['Are you sure? you want to unblock this user', 'هل أنت متأكد؟ تريد إلغاء حظر هذا المستخدم']
	select_option_txt = ['Select Option', 'حدد الخيار']
	report_txt = ['Report', 'الابلاغ']
	chats_txt = ['Chats', '']
	block_txt = ['Block', '']
	unblock_txt = ['Unblock', '']
	cancel_txt = ['Cancel', 'الغاء']
	submit_txt = ['Submit', 'ارسال']
	reason_txt = ['Reason', 'السبب']
	search_here_txt = ['Search here', ]
	you_blocked_this_user = ['You have Block this person', 'لقد قمت بحظر هذا الشخص']
	no_txt = ['No', 'لا']
	yes_txt = ['Yes', 'نعم']
	//--for chat end --------

	//-------create password start-------------//
	create_password_txt = ['Create Password']
	//-------create password end -------------//
	//-------Delete Account start-------------//
	delete_acc_txt = ['Delete Account', 'حذف الحساب']
	//-------Delete Account end -------------//
	//-------FAQ's"start-------------//
	faq_txt = ["FAQ's"]
	//-------FAQ's"end -------------//

	//-----------notification start ---------//
	notifications_txt = ['Notifications', "إشعارات"]
	clear_all = ['Clear All', 'امسح الكل']
	info = ['Information', 'معلومات']
	areyousure_txt = ['Are you sure , you want to clear notifications?', 'هل أنت متأكد أنك تريد مسح الاشعارات']
	//-----------notification end

	//----------signup----------//
	signup_txt = ['Sign up']
	fullname_txt = ['Full Name']
	mobile_no_txt = ['Mobile Number']
	address_txt = ['Address']
	pincode_txt = ['Pin Code']
	cpass_txt = ['Confirm Password']
	iaccept_txt = ['I Accept all']
	terms_txt = ['Terms & Conditions', 'البنود والشروط']
	changepassword_txt = ['Change Password']
	and_txt = ['and']
	Privacy_policy_txt = ['Privacy Policy']
	you_already_txt = ['Already have an account?']
	email_txt = ['Email']
	india_txt = ['India']
	canada_txt = ['Canada']
	enter_password = ['Password'];
	login_txt = ['Login'];
	Dont_have_account = ["Don't have an account?"];
	forgot_txt = ["Forgot Password?"];
	forget_password = ["Forget Password"];
	service_provider = ["Service Provider"]
	customer = ['Customer'];
	first_name = ["First Name"];
	last_name = ["Last Name"];
	phone_no_txt = ['Phone Number']
	mobile_no_txt = ["Mobile Number"];
	firstName = ["Enter first name"];
	lastName = ["Enter last name"];
	Number = ["Enter mobile number"];
	email = ["Enter email"];
	pwd = ["Enter password"];
	cpwd = ["Confirm password"];
	or = ["Or"];

	rateNowTxt = ["Rate Now", "قيم الآن"];

	currentPassword = ["Current Password"];
	newPassword = ["New Password"];
	confirmNewPassword = ["Confirm New Password"];

	modifyNumber = ["Modify Number"];
	enterVerificationCodeTxt = ["Enter Verification Code"];

	pleaseEnterFourDigitCodeTxt = ['Please enter the 4-digits code sent to']

	Send_txt = ["Send", 'ارسال'];

	update_txt = ["Update"];

	Avinash = ["Avinash Chauhan"];

	location = ["A 70, Mount Kailash Apartment"];

	categories = ["Categories"];
	viewAll = ["View All"];
	mostBookedServicesTxt = ["Most Booked Services"]

	basinTxt = ["Basin & Sink"];
	subTxt = ["Waste Pipe Leakage"];
	rating = ["4.5"];
	rs = ["₹ 100"];

	findDeepCleanTxt = ['Find Deep clean'];
	servicesTxt = ['Services'];
	nearYouTxt = ['near you'];
	electricalTxt = ["Electrial"];
	plumberTxt = ["Plumber"];
	searchTxt = ['Search', 'بحث'];

	bookingDetailsTxt = ["Booking Details"];
	serviceDetailsTxt = ["Service Details"];
	providerDetailsTxt = ["Provider Detail"];
	customerDetailsTxt = ["Customer Details"];
	bookingId = ["Booking ID ", "معرف الحجز"];

	completedTxt = ["Completed", "مكتمل"];
	dateTxt = ["Date :"];
	dateNumberTxt = ["27-Apr-2023"];
	timeTxt = ["Time :"];
	timeNumberTxt = [" 09 : 00 AM"];
	VisitingChargesTxt = ["Visiting Charges :"];
	wastePipeTxt = ["Waste Pipe Leakage"];
	blockageTxt = ["Wash Basin Blockage"];
	removalTxt = ["Removal"];
	customerNAmeTxt = ["Customer Name"];

	numberTxt = ["+91 1234567895"];

	avinashMail = ['avinashchauhan@gmail.com'];

	customerAddress = ["Customer Address"];
	addressTxt = ["271 / Raman Smruti Bldg V P Road,Delhi,400004,India"];

	problemImg = ["Images of problem area"];

	mayankTxt = ["Mayank Patidar"];
	mayankNoTxt = ["+91 9836476483"];
	trackingTxt = ["Tracking"];
	rateNowTxt = ["Rate Now", "قيم الآن"];

	acceptedtx = ["Accepted"];
	ontTheWayTxt = ["On the way"];
	reachedTxt = ["Reached"];
	startWorkTxt = ["Start Work"];
	completeWorkTxt = ["Complete Work"];
	completeWorkTxt = ["Complete Work"];
	showLessTxt = ["Show less"];

	trackingDetailsTxt = ['27-Apr-2023,8:30 PM'];
	showLessTxt = ['Show less'];
	messageTxt = ["Messages"];
	profileTxt = ["Profile"];
	editProfileTxt = ["Edit Profile", "تعديل الملف الشخصي"];
	manageAddressTxt = ["Manage Address"];
	myRatingsTxt = ["My Ratings"];
	faqTxt = ["FAQ's"];
	termsConditionTxt = ["Terms And Condition"];
	wastePipeLeakageTxt = ["Waste Pipe Leakage, Wash Basin Blockage"];
	removal2Txt = ["Removal..."];
	providerTxt = ["Provider"];
	userRivewTxt = ["Fantastic Company! Excellent Customer Serice, efficient"];
	processTxt = ["process"];
	groutingTxt = ["Grouting"];
	cancelBookingTxt = ["Cancel Booking", "إلغاء الحجز"];


	//-----------not for developer use end ------------------//

	SignIn_txt = ['Sign In', 'التسجيل']
	Please_enter_you_number = ['Please enter your phone number to continue', 'الرجاء إدخال رقم هاتفك للمتابعة']
	continue_txt = ['Continue', 'استمرار']
	Otp_verfication_txt = ['OTP Verification', 'التحقق من الكود']
	weAreSendingAnOtp_txt = ['We are sending you an OTP to verify,', ' سوف يتم ارسال كود للتحقق']
	edit_txt = ['Edit', 'تعديل']
	user_name = ['Mohammad Khalid', 'محمد خالد']
	home_txt = ['Home', 'الرئيسية']
	Inbox_txt = ['Inbox', 'صندوق الوارد']
	myBooking_txt = ['My Bookings', 'حجوزاتي']
	profile_txt = ['Profile', 'حساب تعريفي']
	myWallet_txt = ['My Wallet', 'محفظتي']
	Setting_txt = ['Settings', 'إعدادات']
	Logout_btn_txt = ['Log Out', 'تسجيل الخروج']
	select_location_txt = ['Select Location', 'اختر موقعا']
	or_txt = ['Or', 'أو']
	pickupLocation = ['Pick up location', 'اختر الوجهة']
	immediate_assist_txt = ['Immediate Assistance', 'المساعدة الفورية']
	towing_type_txt = ['Towing Type', 'نوع السحب']
	book_txt = ['Book', 'حجز']
	details_txt = ['Details', 'تفاصيل']
	normalTowing = ['Normal Towing']
	suitable_for_txt = ['Suitable for normal cars']
	distance_Km_txt = ['75/Km AED']
	billDetails = ['Billing Details', 'تفاصيل الفاتورة']
	totalKms = ['Total Kms', 'إجمالي الكيلومترات']
	twelve_kms = ['12 Kms']
	total_price = ['Total Price', 'السعر الكلي']
	price_txt = ['900 AED']
	pay_now_txt = ['Pay Now', 'ادفع الآن']
	successText = ['Success!']
	submitted_txt = ['You have successfully paid']
BookingConfirmedSuccessfully = ['Your booking has been confirmed successfully', 'لقد تم تأكيد حجزك بنجاح']
	booked_txt = ['Booked']
	dropOff_txt = ['Drop off', 'وجهة الانزال']
	pickupTxt = ['Pick up', 'وجهة بداية الخدمة']
	transaction_txt = ['Transaction History', 'تاريخ المعاملات']
	wallet_txt = ['Wallet', 'محفظة']
	user_number = ['+971 78378 98498']
	Pending_text = ['Pending', 'قيد الانتظار']
	Location_text = ['Location', 'موقع']
	Pick_up_text = ['Pick up', 'الرفع']
	Floor_Yes_text = ['12th Floor Yes Business Center AI Barsha']
	Drop_off_text = ['Drop off', 'النزول']
	NO18_text = ['NO 18 Mishui Avenue Gaomi City']
	Towing_Type_text = ['Towing Type', 'نوع السحب']
	driver_Details_text = ['Driver Details', 'تفاصيل السائق']
	BookingsID_text = ['Booking ID: #9847473478']
	tranasaction_id_txt = ['Transaction ID ', 'رقم المعاملة ']
	Inprogress_text = ['Inprogress', 'جاري البحث']
	track_location_txt = ['Track Location', 'تتبع الموقع']
	English = ['English', 'إنجليزي']
	Language = ['Language', 'اللغة']
	Add_Profile = ['Add Profile', 'أضف الملف الشخصي']
	Upload_Photo = ['Upload Photo', 'حمل الصورة']
	Optional = ['Optional', 'خياري']
	Arabic = ['Arabic', 'عربي']
	umerMalik = ["Umer Malik"]
	submitTxt = ["Submit", "ارسال"]
	enterName = ["Enter name", "أدخل الاسم"]
	yourReviewstxt = ["Your Reviews", 'تعليقاتك']
	dropOffLocation = ["Drop off location", "مكان النزول"]
	enterPhoneNumber = ["Enter Phone Number", "أدخل رقم الهاتف"]
	enterEmail = ["Enter email", "أدخل البريد الإلكتروني"]
	enterMessage = ["Enter message", "أدخل رسالة"]
	message_Txt = ["Message", "رسالة"]
	cancelledTxt = ["Cancelled", "ألغيت"]
	Edit_Profile_text = ["Edit Profile", "تعديل الملف الشخصي"]
	Change_Profile_text = ["Change Profile", "تغيير الملف الشخصي"]
	enterReason = ["Enter reason", "أدخل السبب"]
	Update_text = ["Update", "تحديث"]
	cancellationReasontxt = ["Cancellation Reason", "سبب الإلغاء"]
	reasonForCancellationBookingtxt = ["Reason for cancellation of booking", "سبب إلغاء الحجز"]
	enteryourPickuplocation = ["Enter your pickup location", "أدخل موقع الالتقاط الخاص بك"]
	enteryourDropOfflocation = ["Enter your drop off location", "أدخل موقع النزول الخاص بك"]

	bookingid = ["Booking ID : ", "معرف الحجز :"]
	Cash = ["Cash", "نقدي"]

	chatFirstMessage = ['Hi, welcome to Iraq Crane please reply to this message if you have any problems or questions.', 'مرحبًا، مرحبًا بك في كرين العراق، يرجى الرد على هذه الرسالة إذا كان لديك أي مشاكل أو أسئلة.']

	review = ["Took great care in towing my car, speciazlized tools were\nreality available and used to avoid damage. Technician\nwas knowledgeable and polite."]

	MapTxt = ["Map", "Map"]
	// ========Stripe Text================//

	contine_txt = ['Continue', 'Continue']
	yourCard_txt = ['+ Your Card']
	payment_processing_txt = ['Payment processing', '']
	AddCard_txt = ['Manage card']


	exit = ['Exit', 'خروج']
  ConfirmBooking = ['Confirm Booking', 'تأكيد الحجز']
	type_message_txt = ['Type message', 'اكتب رسالة']
	totalwalletAmt = ['Total wallet amount', 'المبلغ الإجمالي للمحفظة']

	noTowingAvailable = ['No Towing Type Available', 'لا يتوفر نوع السحب']
	noBookingAvailable = ['No Bookings Available', 'لا توجد حجوزات متاحة']

}
export const Lang_chg = new Language_provider();


// import { Alert, ToastAndroid, I18nManager, Platform } from "react-native";
// import { localStorage } from './localStorageProvider';
// import { AsyncStorage } from 'react-native';
// import { config } from "./configProvider";
// import RNRestart from 'react-native-restart';
// import { consolepro } from './Messageconsolevalidationprovider/Consoleprovider'
// global.language_key = 1;
// class Language_provider {

//   language_get = async () => {
//     var item = await localStorage.getItemObject('language');
//     console.log('check launguage option', item)

//     consolepro.consolelog('is rtl', I18nManager.isRTL)
//     consolepro.consolelog('is rtl config', config.textalign)

//     if (item != null) {
//       console.log('kya bat h developer', config.language)
//       config.language = item;
//     }
//     console.log('language_key123', config.language)
//     if (item != null) {
//       if (item == 0) {

//         config.textalign = 'left'
//         config.inverted = false
//       } else {

//         config.textalign = 'right'
//         config.inverted = true
//       }

//     } else {
//       I18nManager.forceRTL(false);
//       I18nManager.allowRTL(false);
//       config.textalign = 'left'
//       config.inverted = false
//       localStorage.setItemObject('language', 0)

//     }
//   }

//   language_set = async (languagem) => {

//     console.log('I18nManager.isRTL Developer', I18nManager.isRTL)
//     if (languagem == 0) {
//       I18nManager.forceRTL(false);
//       I18nManager.allowRTL(false);
//       config.textalign = 'left';
//       config.inverted = false
//       localStorage.setItemObject('language', 0)
//       localStorage.removeItem('languagecathc')
//       localStorage.removeItem('languagesetenglish');
//       config.language = 0
//     }
//     else {
//       I18nManager.forceRTL(true);
//       I18nManager.allowRTL(true);
//       config.textalign = 'right';
//       config.inverted = true
//       localStorage.setItemObject('language', 1)
//       localStorage.setItemObject('languagecathc', 0)
//       config.language = 1
//     }

//     setTimeout(() => {
//       RNRestart.Restart()
//     }, 500);
//   }
//   // Media option ///////////////////
//   MediaCamera = ['Choose Camera', 'اختر الكاميرا'];
//   Mediagallery = ['Choose Gallery', 'اختر المعرض'];
//   cancelmedia = ['Cancel', 'يلغي'];

//   //-----------not for developer use start ------------------//
//   go_back_txt = ['Go back', 'عُد']
//   do_you_want_exit_txt = ['Do you want to exit app', 'هل تريد الخروج من التطبيق']
//   do_you_want_goback_txt = ['Do you want to go back', 'هل تريد العودة']
//   verify_txt = ['Verify', 'يؤكد']
//   resend_txt = ['Resend', 'إعادة إرسال']
//   email_txt = ['Email', 'بريد إلكتروني']
//   OTP_txt = ['OTP', 'OTP']
//   Logout_txt = ['Logout', 'تسجيل خروج']
//   are_you_logout = ['Are you sure , you want to logout?', 'هل أنت متأكد أنك تريد تسجيل الخروج؟']
//   notification_arr = ['Notification', 'إشعار']
//   terms_and_condition_txt = ['I accept all terms and conditions and privacy policy', 'أوافق على جميع الشروط والأحكام وسياسة الخصوصية', 'Terms and Conditions', 'Terms and Conditions']
//   privacy_policy_txt = ['Privacy Policy', 'سياسة الخصوصية']
//   about_us_txt = ['About Us', 'معلومات عنا']
//   delete_account_txt = ['Delete Account', 'حذف الحساب']
//   are_you_sure_delete_txt = ['Are you sure? you want to delete your account', 'هل انت متأكد من حذف الحساب؟']
//   content_not_found = ['Content Not Available', 'المحتوى غير متوفر']
//   Contactus = ['Contact Us', 'اتصل بنا']
//   changepassword_txt = ['Change Password', 'تغيير كلمة المرور']
//   Setting = ['Setting', 'جلسة']
//   notification = ['notification', 'إشعار']
//   rate_app = ['Rate App', 'قيم التطبيق']
//   share_app = ['Share App', 'شارك التطبيق']
//   Logout = ['Logout', 'تسجيل خروج']
//   Show = ['Show', 'يعرض']
//   Hide = ['Hide', 'يخفي']

//   resendOtp = ['Resend OTP', 'إعادة إرسال كلمة المرور لمرة واحدة']

//   //--for chat start --------

//   online_txt = ['Online', 'متصل']
//   offline_txt = ['Offline', 'غير متصل على الانترنت']
//   type_something_txt = ['Type Something', 'اطبع شيئا']

//   //-----------------------chat page-------------------------------//
//   chattextinputmessage = ['Message', '']
//   chataction = ['Action', 'Action', '']
//   chatreport = ['Report User', 'أبلغ عن مستخدم']
//   chatclear = ['Clear Chat', 'دردشة واضحة']
//   chatcancel = ['Cancel', 'يلغي']
//   reportmessagepopup = ['Are your sure you want to ? report', 'هل أنت متأكد أنك تريد ذلك؟ تقرير']
//   chatclearpopup = ['Are your sure you to ? clear chat', 'هل أنت متأكد من ذلك؟ دردشة واضحة']
//   ChooseMedia = ['Choose', ''];
//   Confirm = ["Confirm", '']
//   block_permission = ['Are you sure? you want to block this user', 'هل أنت متأكد؟ تريد حظر هذا المستخدم']
//   unblock_permission = ['Are you sure? you want to unblock this user', 'هل أنت متأكد؟ تريد إلغاء حظر هذا المستخدم']
//   select_option_txt = ['Select Option', 'حدد الخيار']
//   report_txt = ['Report', 'تقرير']
//   chats_txt = ['Chats', '']
//   block_txt = ['Block', '']
//   unblock_txt = ['Unblock', '']
//   cancel_txt = ['Cancel', 'يلغي']
//   submit_txt = ['Submit', 'يُقدِّم']
//   reason_txt = ['Reason', 'سبب']
//   search_here_txt = ['Search here',]
//   you_blocked_this_user = ['You have Block this person', 'لقد قمت بحظر هذا الشخص']
//   no_txt = ['No', 'لا']
//   yes_txt = ['Yes', 'نعم']
//   //--for chat end --------

//   //-------create password start-------------//
//   create_password_txt = ['Create Password']
//   //-------create password end -------------//
//   //-------Delete Account start-------------//
//   delete_acc_txt = ['Delete Account', 'حذف الحساب']
//   //-------Delete Account end -------------//
//   //-------FAQ's"start-------------//
//   faq_txt = ["FAQ's"]
//   //-------FAQ's"end -------------//

//   //-----------notification start ---------//
//   notifications_txt = ['Notifications', "إشعارات"]
//   clear_all = ['Clear All', 'امسح الكل']
//   info = ['Information', 'معلومة']
//   areyousure_txt = ['Are you sure , you want to clear notifications?', 'هل أنت متأكد أنك تريد مسح الإخطارات؟']
//   //-----------notification end

//   //----------signup----------//
//   signup_txt = ['Sign up']
//   fullname_txt = ['Full Name']
//   mobile_no_txt = ['Mobile Number']
//   address_txt = ['Address']
//   pincode_txt = ['Pin Code']
//   cpass_txt = ['Confirm Password']
//   iaccept_txt = ['I Accept all']
//   terms_txt = ['Terms & Conditions', 'البنود و الظروف']
//   changepassword_txt = ['Change Password']
//   and_txt = ['and']
//   Privacy_policy_txt = ['Privacy Policy']
//   you_already_txt = ['Already have an account?']
//   email_txt = ['Email']
//   india_txt = ['India']
//   canada_txt = ['Canada']
//   enter_password = ['Password'];
//   login_txt = ['Login'];
//   Dont_have_account = ["Don't have an account?"];
//   forgot_txt = ["Forgot Password?"];
//   forget_password = ["Forget Password"];
//   service_provider = ["Service Provider"]
//   customer = ['Customer'];
//   first_name = ["First Name"];
//   last_name = ["Last Name"];
//   phone_no_txt = ['Phone Number']
//   mobile_no_txt = ["Mobile Number"];
//   firstName = ["Enter first name"];
//   lastName = ["Enter last name"];
//   Number = ["Enter mobile number"];
//   email = ["Enter email"];
//   pwd = ["Enter password"];
//   cpwd = ["Confirm password"];
//   or = ["Or"];

//   rateNowTxt = ["Rate Now", "قيم الآن"];

//   currentPassword = ["Current Password"];
//   newPassword = ["New Password"];
//   confirmNewPassword = ["Confirm New Password"];

//   modifyNumber = ["Modify Number"];
//   enterVerificationCodeTxt = ["Enter Verification Code"];

//   pleaseEnterFourDigitCodeTxt = ['Please enter the 4-digits code sent to']

//   Send_txt = ["Send", 'يرسل'];

//   update_txt = ["Update"];

//   Avinash = ["Avinash Chauhan"];

//   location = ["A 70, Mount Kailash Apartment"];

//   categories = ["Categories"];
//   viewAll = ["View All"];
//   mostBookedServicesTxt = ["Most Booked Services"]

//   basinTxt = ["Basin & Sink"];
//   subTxt = ["Waste Pipe Leakage"];
//   rating = ["4.5"];
//   rs = ["₹ 100"];

//   findDeepCleanTxt = ['Find Deep clean'];
//   servicesTxt = ['Services'];
//   nearYouTxt = ['near you'];
//   electricalTxt = ["Electrial"];
//   plumberTxt = ["Plumber"];
//   searchTxt = ['Search', 'يبحث'];

//   bookingDetailsTxt = ["Booking Details"];
//   serviceDetailsTxt = ["Service Details"];
//   providerDetailsTxt = ["Provider Detail"];
//   customerDetailsTxt = ["Customer Details"];
//   bookingId = ["Booking ID ", "معرف الحجز"];

//   completedTxt = ["Completed", "مكتمل"];
//   dateTxt = ["Date :"];
//   dateNumberTxt = ["27-Apr-2023"];
//   timeTxt = ["Time :"];
//   timeNumberTxt = [" 09 : 00 AM"];
//   VisitingChargesTxt = ["Visiting Charges :"];
//   wastePipeTxt = ["Waste Pipe Leakage"];
//   blockageTxt = ["Wash Basin Blockage"];
//   removalTxt = ["Removal"];
//   customerNAmeTxt = ["Customer Name"];

//   numberTxt = ["+91 1234567895"];

//   avinashMail = ['avinashchauhan@gmail.com'];

//   customerAddress = ["Customer Address"];
//   addressTxt = ["271 / Raman Smruti Bldg V P Road,Delhi,400004,India"];

//   problemImg = ["Images of problem area"];

//   mayankTxt = ["Mayank Patidar"];
//   mayankNoTxt = ["+91 9836476483"];
//   trackingTxt = ["Tracking"];
//   rateNowTxt = ["Rate Now", "قيم الآن"];

//   acceptedtx = ["Accepted"];
//   ontTheWayTxt = ["On the way"];
//   reachedTxt = ["Reached"];
//   startWorkTxt = ["Start Work"];
//   completeWorkTxt = ["Complete Work"];
//   completeWorkTxt = ["Complete Work"];
//   showLessTxt = ["Show less"];

//   trackingDetailsTxt = ['27-Apr-2023,8:30 PM'];
//   showLessTxt = ['Show less'];
//   messageTxt = ["Messages"];
//   profileTxt = ["Profile"];
//   editProfileTxt = ["Edit Profile", "تعديل الملف الشخصي"];
//   manageAddressTxt = ["Manage Address"];
//   myRatingsTxt = ["My Ratings"];
//   faqTxt = ["FAQ's"];
//   termsConditionTxt = ["Terms And Condition"];
//   wastePipeLeakageTxt = ["Waste Pipe Leakage, Wash Basin Blockage"];
//   removal2Txt = ["Removal..."];
//   providerTxt = ["Provider"];
//   userRivewTxt = ["Fantastic Company! Excellent Customer Serice, efficient"];
//   processTxt = ["process"];
//   groutingTxt = ["Grouting"];
//   cancelBookingTxt = ["Cancel Booking", "إلغاء الحجز"];


//   //-----------not for developer use end ------------------//

//   SignIn_txt = ['Sign In', 'تسجيل الدخول']
//   Please_enter_you_number = ['Please enter your phone number to continue', 'الرجاء إدخال رقم هاتفك للمتابعة']
//   continue_txt = ['Continue', 'يكمل']
//   Otp_verfication_txt = ['OTP Verification', 'التحقق من OTP']
//   weAreSendingAnOtp_txt = ['We are sending you an OTP to verify,', 'نحن نرسل لك OTP للتحقق']
//   edit_txt = ['Edit', 'يحرر']
//   user_name = ['Mohammad Khalid', 'محمد خالد']
//   home_txt = ['Home', 'بيت']
//   Inbox_txt = ['Inbox', 'صندوق الوارد']
//   myBooking_txt = ['My Bookings', 'حجوزاتي']
//   profile_txt = ['Profile', 'حساب تعريفي']
//   myWallet_txt = ['My Wallet', 'محفظتى']
//   Setting_txt = ['Settings', 'إعدادات']
//   Logout_btn_txt = ['Log Out', 'تسجيل خروج']
//   select_location_txt = ['Select Location', 'اختر موقعا']
//   or_txt = ['Or', 'أو']
//   pickupLocation = ['Pick up location', 'اختر موقعا']
//   immediate_assist_txt = ['Immediate Assistance', 'المساعدة الفورية']
//   towing_type_txt = ['Towing Type', 'نوع القطر']
//   book_txt = ['Book', 'كتاب']
//   details_txt = ['Details', 'تفاصيل']
//   normalTowing = ['Normal Towing']
//   suitable_for_txt = ['Suitable for normal cars']
//   distance_Km_txt = ['75/Km AED']
//   billDetails = ['Billing Details', 'تفاصيل الفاتورة']
//   totalKms = ['Total Kms', 'إجمالي الكيلومترات']
//   twelve_kms = ['12 Kms']
//   total_price = ['Total Price', 'السعر الكلي']
//   price_txt = ['900 AED']
//   pay_now_txt = ['Pay Now', 'ادفع الآن']
//   successText = ['Success!']
//   submitted_txt = ['You have successfully paid']
//   BookingConfirmedSuccessfully = ['Your booking has been confirmed successfully', 'لقد تم تأكيد حجزك بنجاح']
//   booked_txt = ['Booked']
//   dropOff_txt = ['Drop off', 'إنزال']
//   pickupTxt = ['Pick up', 'يلتقط']
//   transaction_txt = ['Transaction History', 'تاريخ المعاملات']
//   wallet_txt = ['Wallet', 'محفظة']
//   user_number = ['+971 78378 98498']
//   Pending_text = ['Pending', 'قيد الانتظار']
//   Location_text = ['Location', 'موقع']
//   Pick_up_text = ['Pick up','يلتقط']
//   Floor_Yes_text = ['12th Floor Yes Business Center AI Barsha']
//   Drop_off_text = ['Drop off', 'إنزال']
//   NO18_text = ['NO 18 Mishui Avenue Gaomi City']
//   Towing_Type_text = ['Towing Type', 'نوع السحب']
//   driver_Details_text = ['Driver Details', 'تفاصيل السائق']
//   BookingsID_text = ['Booking ID: #9847473478']
//   tranasaction_id_txt = ['Transaction ID ', 'رقم المعاملة ']
//   Inprogress_text = ['Inprogress', 'في تَقَدم']
//   track_location_txt = ['Track Location', 'تتبع الموقع']
//   English = ['English', 'إنجليزي']
//   Language = ['Language', 'لغة']
//   Add_Profile = ['Add Profile', 'أضف الملف الشخصي']
//   Upload_Photo = ['Upload Photo', 'حمل الصورة']
//   Optional = ['Optional', 'خياري']
//   Arabic = ['Arabic', 'عربي']
//   umerMalik = ["Umer Malik"]
//   submitTxt = ["Submit", "يُقدِّم"]
//   enterName = ["Enter name", "أدخل الاسم"]
//   yourReviewstxt = ["Your Reviews", 'تعليقاتك']
//   dropOffLocation = ["Drop off location", "مكان النزول"]
//   enterPhoneNumber = ["Enter Phone Number", "أدخل رقم الهاتف"]
//   enterEmail = ["Enter email", "أدخل البريد الإلكتروني"]
//   enterMessage = ["Enter message", "أدخل رسالة"]
//   message_Txt = ["Message", "رسالة"]
//   cancelledTxt = ["Cancelled", "ألغيت"]
//   Edit_Profile_text = ["Edit Profile", "تعديل الملف الشخصي"]
//   Change_Profile_text = ["Change Profile", "تغيير الملف الشخصي"]
//   enterReason = ["Enter reason", "أدخل السبب"]
//   Update_text = ["Update", "تحديث"]
//   cancellationReasontxt = ["Cancellation Reason", "سبب الإلغاء"]
//   reasonForCancellationBookingtxt = ["Reason for cancellation of booking", "سبب إلغاء الحجز"]
//   enteryourPickuplocation = ["Enter your pickup location", "أدخل موقع الالتقاط الخاص بك"]
//   enteryourDropOfflocation = ["Enter your drop off location", "أدخل موقع التسليم الخاص بك"]

//   bookingid = ["Booking ID : ", "معرف الحجز :"]
//   Cash = ["Cash", "نقدي"]

//    chatFirstMessage = ['Hi, welcome to RoadSideAssistance Please reply to this message if you have any problems or questions.', 'مرحبًا، مرحبًا بك في RoadSideAssistance، يرجى الرد على هذه الرسالة إذا كان لديك أي مشاكل أو أسئلة.']

//   review = ["Took great care in towing my car, speciazlized tools were\nreality available and used to avoid damage. Technician\nwas knowledgeable and polite."]

//   MapTxt = ["Map", "Map"]
//   // ========Stripe Text================//

//   contine_txt = ['Continue', 'Continue']
//   yourCard_txt = ['+ Your Card']
//   payment_processing_txt = ['Payment processing', '']
//   AddCard_txt = ['Manage card']


//   exit = ['Exit', 'مخرج']
//   ConfirmBooking = ['Confirm Booking', 'تأكيد الحجز']
//   type_message_txt = ['Type message', 'اكتب الرسالة']
//   totalwalletAmt = ['Total wallet amount', 'المبلغ الإجمالي للمحفظة']

//   noTowingAvailable = ['No Towing Type Available', 'لا يتوفر نوع القطر']
//   noBookingAvailable = ['No Bookings Available', 'لا توجد حجوزات متاحة']

// }
// export const Lang_chg = new Language_provider();