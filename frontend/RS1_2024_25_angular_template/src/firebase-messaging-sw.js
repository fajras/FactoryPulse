import { initializeApp } from 'https://www.gstatic.com/firebasejs/9.0.0/firebase-app.js';
import { getMessaging, onBackgroundMessage, getToken } from 'https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging.js';

// Initialize Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDoq7bEnhdBJr2Z-_cCHx-eDNBChbFZJeg",
  authDomain: "factorypulse-edec8.firebaseapp.com",
  projectId: "factorypulse-edec8",
  storageBucket: "factorypulse-edec8.firebasestorage.app",
  messagingSenderId: "793767055898",
  appId: "1:793767055898:web:53ac3962044964444837a3",
  measurementId: "G-WR9TZWF9TJ"
};

const app = initializeApp(firebaseConfig);
const messaging = getMessaging(app);

// Use the VAPID public key for push notifications
const vapidPublicKey = 'BBU_e_JsSVH96iIIvtDScsxT-sFQ4SOo4zL3xwST2WTmyElhRfZexaOSgE2ymz_Q9ElYTA82GAkHACLHcLef6KQ';  // Replace with your VAPID public key

// Request permission and get the token
getToken(messaging, { vapidKey: vapidPublicKey })
  .then((currentToken) => {
    if (currentToken) {
      console.log('Received FCM token:', currentToken);
      // Send this token to your backend or use it as needed
    } else {
      console.log('No FCM token available.');
    }
  })
  .catch((err) => {
    console.error('Error getting token:', err);
  });

// Handle background messages
onBackgroundMessage(messaging, function(payload) {
  console.log('Received background message: ', payload);
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/firebase-logo.png'
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
