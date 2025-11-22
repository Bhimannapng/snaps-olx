// firebase.js

// Firebase v8 CONFIG (use your real config here if different)
const firebaseConfig = {
    apiKey: "AIzaSyDzhbaaTszyoT43xxhO54M0nvWJgQC4QdU",
    authDomain: "snaps-olx.firebaseapp.com",
    projectId: "snaps-olx",
    storageBucket: "snaps-olx.appspot.com",
    messagingSenderId: "428790632448",
    appId: "1:428790632448:web:acca365b699045df7c48e5"
};

// Initialize Firebase once
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

// Global references
const auth = firebase.auth();
var db   = firebase.firestore();//