importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js");
firebase.initializeApp({
  apiKey: "AIzaSyBptAayHnucorcoyalUJtd48IlxlMus-iA",
  authDomain: "factorypulse-38a2e.firebaseapp.com",
  projectId: "factorypulse-38a2e",
  storageBucket: "factorypulse-38a2e.firebasestorage.app",
  messagingSenderId: "4685598860",
  appId: "1:4685598860:web:61a2c5c609c01c32e5eba9",
  measurementId: "G-DVHE4HDR1L"
});
const messaging = firebase.messaging();

// Handle background messages
messaging.onBackgroundMessage((payload) => {
  console.log("Received background message: ", payload);

  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/assets/icons/icon-192x192.png' // Optional: Customize the icon
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
