importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js");
firebase.initializeApp({
  apiKey: "AIzaSyDoq7bEnhdBJr2Z-_cCHx-eDNBChbFZJeg",
  authDomain: "factorypulse-edec8.firebaseapp.com",
  projectId: "factorypulse-edec8",
  storageBucket: "factorypulse-edec8.firebasestorage.app",
  messagingSenderId: "793767055898",
  appId: "1:793767055898:web:53ac3962044964444837a3",
  measurementId: "G-WR9TZWF9TJ"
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
