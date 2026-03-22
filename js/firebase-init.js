// Firebase Initialization
// =====================================================
// Firebase CDN scripts must be loaded BEFORE this file:
//
// <script src="https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js"></script>
// <script src="https://www.gstatic.com/firebasejs/10.12.0/firebase-auth-compat.js"></script>
// <script src="https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore-compat.js"></script>
// <script src="https://www.gstatic.com/firebasejs/10.12.0/firebase-storage-compat.js"></script>
// =====================================================

var firebaseConfig = {
  apiKey: "AIzaSyCLeI3r5DyoSGadeY1mgOYSDerG1d2LzB4",
  authDomain: "magent-bc1e4.firebaseapp.com",
  projectId: "magent-bc1e4",
  storageBucket: "magent-bc1e4.firebasestorage.app",
  messagingSenderId: "1014840599945",
  appId: "1:1014840599945:web:ce4052ea3ef34e6a9f2d58"
};

firebase.initializeApp(firebaseConfig);

var auth = firebase.auth();
var db = firebase.firestore();
var storage = firebase.storage();

// Auth state globals
var currentUser = null;
var userProfile = null;

// Listen for auth state changes
auth.onAuthStateChanged(function(user) {
  currentUser = user;
  if (user) {
    db.collection('users').doc(user.uid).get().then(function(doc) {
      if (doc.exists) {
        userProfile = doc.data();
      }
      window.dispatchEvent(new CustomEvent('authStateChanged', {
        detail: { user: user, profile: userProfile }
      }));
    }).catch(function(error) {
      console.error('Error fetching user profile:', error);
      window.dispatchEvent(new CustomEvent('authStateChanged', {
        detail: { user: user, profile: null }
      }));
    });
  } else {
    userProfile = null;
    window.dispatchEvent(new CustomEvent('authStateChanged', {
      detail: { user: null, profile: null }
    }));
  }
});
