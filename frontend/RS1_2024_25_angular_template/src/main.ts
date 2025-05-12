import {platformBrowserDynamic} from '@angular/platform-browser-dynamic';

import {AppModule} from './app/app.module';
import {initializeApp} from 'firebase/app';
import {getApps} from '@angular/fire/app';

platformBrowserDynamic().bootstrapModule(AppModule, {
  ngZoneEventCoalescing: true
})
  .catch(err => console.error(err));

const firebaseConfig = {
  apiKey: "AIzaSyBptAayHnucorcoyalUJtd48IlxlMus-iA",
  authDomain: "factorypulse-38a2e.firebaseapp.com",
  projectId: "factorypulse-38a2e",
  storageBucket: "factorypulse-38a2e.firebasestorage.app",
  messagingSenderId: "4685598860",
  appId: "1:4685598860:web:61a2c5c609c01c32e5eba9",
  measurementId: "G-DVHE4HDR1L"
};

if (getApps().length === 0) {
  initializeApp(firebaseConfig);
}

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('firebase-messaging-sw.js')
    .then((registration) => {
      console.log('Service Worker registered with scope:', registration.scope);
    }).catch((err) => {
    console.error('Service Worker registration failed:', err);
  });
}
