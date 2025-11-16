import Firebase from 'firebase';
const config = {
    apiKey: "",
    authDomain: "",
    databaseURL: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: ""
  };
let firebase = Firebase.initializeApp(config);
export default firebase