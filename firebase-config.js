(function () {
  const firebaseConfig = {
    apiKey: "AIzaSyB3yrXEKm_FAyGIhfPYTYEMPkJ16pRKm7M",
    authDomain: "wedigy-2fc98.firebaseapp.com",
    databaseURL: "https://wedigy-2fc98-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "wedigy-2fc98",
    storageBucket: "wedigy-2fc98.firebasestorage.app",
    messagingSenderId: "1003133517014",
    appId: "1:1003133517014:web:68382e2722e0cfeafcdd77",
    measurementId: "G-TP0M715LES"
  };

  if (typeof firebase !== "undefined" && !firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
  }

  window.wedigyAuth = typeof firebase !== "undefined" ? firebase.auth() : null;
  window.wedigyDb = typeof firebase !== "undefined" ? firebase.database() : null;
})();
