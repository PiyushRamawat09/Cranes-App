import {Alert, ToastAndroid, Platform} from 'react-native';
import {config} from '../configProvider';
import Toast from 'react-native-simple-toast';
//--------------------------- Message Provider Start -----------------------
class messageFunctionsProviders {
  toast(message, position) {
    if (position == 'center') {
      Toast.showWithGravity(message, Toast.SHORT, Toast.CENTER);
    } else if (position == 'top') {
      Toast.showWithGravity(message, Toast.SHORT, Toast.TOP);
    } else if (position == 'bottom') {
      Toast.showWithGravity(message, Toast.SHORT, Toast.BOTTOM);
    } else if (position == 'long') {
      Toast.showWithGravity(message, Toast.LONG, Toast.CENTER);
    }
  }

  alert(title, message, callback) {
    if (callback === false) {
      Alert.alert(
        title,
        message,
        [
          {
            text: msgTitle.ok[config.language],
          },
        ],
        {
          cancelable: false,
        },
      );
    } else {
      Alert.alert(
        title,
        message,
        [
          {
            text: msgTitle.ok[config.language],
            onPress: () => callback,
          },
        ],
        {
          cancelable: false,
        },
      );
    }
  }

  confirm(title, message, callbackOk, callbackCancel) {
    if (callbackCancel === false) {
      Alert.alert(
        title,
        message,
        [
          {
            text: msgTitle.cancel[config.language],
          },
          {
            text: msgTitle.ok[config.language],
            onPress: () => this.btnPageLoginCall(),
          },
        ],
        {
          cancelable: false,
        },
      );
    } else {
      Alert.alert(
        title,
        message,
        [
          {
            text: msgTitle.cancel[config.language],
            onPress: () => callbackCancel,
          },
          {
            text: msgTitle.ok[config.language],
            onPress: () => callbackOk,
          },
        ],
        {
          cancelable: false,
        },
      );
    }
  }

  later(title, message, callbackOk, callbackCancel, callbackLater) {
    Alert.alert(
      title,
      message,
      [
        {
          text: 'Ask me later',
          onPress: () => msgTitle.later[config.language],
        },
        {
          text: 'Cancel',
          onPress: () => msgTitle.cancel[config.language],
        },
        {
          text: 'OK',
          onPress: () => msgTitle.ok[config.language],
        },
      ],
      {
        cancelable: false,
      },
    );
  }
}

//--------------------------- Title Provider Start -----------------------

class messageTitleProvider {
  //----------------- message buttons
  ok = ['Ok', 'نعم', 'Okay', 'Está bem'];
  cancel = ['Cancel', 'الغاء', 'Cancelar', 'Cancelar'];
  later = ['Later', 'لاحقاً', 'Más tarde', 'Mais tarde'];

  //--------------- message title
  information = [
    'Information Message',
    'رسالة المعلومات',
    'Mensaje informativo',
    'Mensagem Informativa',
  ];
  alert = ['Alert', 'Alerta', 'Alerta'];
  confirm = [
    'Information Message',
    'Mensaje informativo',
    'Mensagem Informativa',
  ];
  validation = [
    'Information Message',
    'Mensaje informativo',
    'Mensagem Informativa',
  ];
  success = [
    'Information Message',
    'Mensaje informativo',
    'Mensagem Informativa',
  ];
  error = [
    'Information Message',
    'Mensaje informativo',
    'Mensagem Informativa',
  ];
  response = ['Response', 'Respuesta', 'Resposta'];
  server = ['Connection Error', 'Error de conexión', 'Erro de conexão'];
  internet = [
    'Connection Error',
    'خطأ في الإتصال',
    'Error de conexión',
    'Erro de conexão',
  ];
  deactivate_msg = ['Account deactived'];
  deactivate = [0];
  usernotexit = ['User id does not exist'];
  account_deactivate_title = ['Your account deactivated please try again'];
}

//--------------------------- Message Provider Start -----------------------

class messageTextProvider {
  // --------don't not change ---------------//
  loginFirst = ['Please login first', 'الرجاء تسجيل الدخول اولا'];
  networkconnection = [
    'Unable to connect. Please check that you are connected to the Internet and try again.',
    'غير قادر على الاتصال. يرجى التحقق من أنك متصل بالإنترنت وحاول مرة أخرى.',
    'Unable to connect. Please check that you are connected to the Internet and try again.',
  ];
  servermessage = [
    'An unexpected error occured , Please try again .If the problem continues , Please do contact us',
    'An unexpected error occured , Please try again .If the problem continues , Please do contact us',
  ];

  //----config------
  accountDeactivated = ['Your account deactivated', 'Your account deactivated'];
  //-- login
  emptyEmail = [
    'Please enter email address',
    'الرجاء إدخال عنوان البريد الإلكتروني',
    'Please enter email address',
  ];
  validEmail = [
    'Email address is not correct, please enter a valid email address',
    'عنوان البريد الإلكتروني غير صحيح، يرجى إدخال عنوان بريد إلكتروني صحيح',
  ];
  emptyPassword = ['Please enter your password', ''];
  passwordMinLength = [
    'Password cannot be less then 6 characters',
    'Password cannot be less then 6 characters',
  ];
  //--otp
  emptyOtp = ['Please enter OTP', 'الرجاء إدخال الكود لمرة واحدة'];
  otpMinLength = [
    'OTP should be atleast 4 digit',
    'يجب ان لا يقل الكود ان اربعة ارقام',
  ];
  //---contact us
  emptyName = [
    'Please enter your name',
    'الرجاء ادخام الاسم',
    'Please enter your name ',
  ];
  nameMinLength = [
    'Please enter minimum 3 characters',
    'الرجاء إدخال 3 أحرف على الأقلs',
    'Please enter minimum 3 characters',
  ];
  emptyContactMessage = ['Please enter message', 'الرجاء إدخال الرسالة'];
  messageMinLength = [
    'Please enter minimum 3 characters',
    'الرجاء إدخال 3 أحرف على الأقل',
    'Please enter minimum 3 characters',
  ];

  //--------for chat start----------------//
  emptyReportMessage = [
    'Please enter report reason',
    'الرجاء إدخال سبب الابلاغ',
  ];
  emptyMessage = ['Please enter message', 'الرجاء إدخال الرسالة'];
  validReportMessage = ['Please enter valid report reason'];
  minimumReportMessage = ['Please enter minimum 3 characters'];
  //--------for chat end----------------//

  //---------for mobile start--------------
  emptyMobile = [
    'Please enter a mobile number',
    'الرجاء إدخال رقم الهاتف النقال',
  ];
  mobileMaxLength = ['Enter a valid mobile number'];
  mobileMinLength = ['Enter a valid mobile number'];
  validMobile = ['Enter a valid mobile number', 'أدخل رقم الهاتف صحيح'];
  //---------for mobile end--------------

  //-------for create password start ------------

  emptyNewPassword = ['Please enter your new password'];
  newPasswordMinLength = ['New password cannot be less then 6 characters'];
  emptyConfirmPassword = ['Please enter confirm new password'];
  confirmPasswordMinLength = [
    'Confirm new password cannot be less then 6 characters',
  ];
  passwordNotMatch = ['New password and confirm new password must be same'];
  //-------for create password end ------------

  // for change password start--------------
  emptyOldPassword = ['Please enter old password'];
  oldPasswordMaxLength = ['old password too long'];
  oldPasswordMinLength = [' old password should be atleast 6 digit'];
  // for change password end--------------

  //----for delete start
  emptyDeleteReasonMessage = [
    'Please enter delete reason',
    'الرجاء إدخال سبب الحذف',
  ];
  enterMinimumThree = [
    'Please enter minimum 3 characters',
    'الرجاء إدخال 3 أحرف على الأقل',
  ];
  //----for delete end

  //---for signup
  acceptTerms = ['Please accept terms & conditions and privacy policy'];

  OtpSentSuccessful = ['OTP verifed successfully', 'تم التحقق من الكود بنجاح '];
  profileUpdatedSuccessfully = [
    'Profile updated successfully',
    'تم تحديث الملف الشخصي بنجاح',
  ];

  emptypickuplocation = [
    'Please enter your pick up location',
    'الرجاء إدخال موقع الالتقاط الخاص بك',
  ];
  emptydropuplocation = [
    'Please enter your drop off location',
    'الرجاء إدخال موقع النزول الخاص بك',
  ];
  bookingCancelledSuccessfully = [
    'Booking cancelled successfully',
    'تم إلغاء الحجز بنجاح',
  ];
  emptyreview = ['Please enter your review', 'الرجاء إدخال رأيك'];

  // ==========Stripe Message ====================//

  information = [
    'Information Message',
    'Mensaje informativo',
    'Mensagem Informativa',
  ];

  //-----------new message for this project --------------//
}

export const msgText = new messageTextProvider();
export const msgTitle = new messageTitleProvider();
export const msgProvider = new messageFunctionsProviders();
//--------------------------- Message Provider End -----------------------
