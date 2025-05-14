import {Component, OnInit} from '@angular/core';
import {ThemeService} from './services/Theme-service/theme.service';
import {environment} from "../environments/environment";
import {getMessaging, getToken, onMessage} from "firebase/messaging";
import {ToastrService} from 'ngx-toastr';
import {AuthService} from './services/auth-services/auth.service';
import {User} from './models/user.model';
import {TranslateService} from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  standalone: false
})
export class AppComponent implements OnInit {
  title = 'FactoryPulse';
  isDarkMode = false;
  user?: User;
  message: any = null;

  constructor(public themeService: ThemeService,
              private toastr: ToastrService,
              private authService: AuthService,
              private translate: TranslateService) {
    const savedLang = localStorage.getItem('lang') || 'en';
    translate.setDefaultLang(savedLang);
    translate.use(savedLang);
  }


  ngOnInit(): void {
    this.themeService.darkMode$.subscribe((mode) => {
      this.isDarkMode = mode;

      this.authService.user().subscribe({
        next: (response) => {
          this.user = response;

          // POZOVI NAKON što user postoji
          this.requestPermission();
          this.listen();
        },
      });
    });
  }

  requestPermission() {
    if (environment.production && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('/firebase-messaging-sw.js')
        .then((registration) => {
          console.log('Service Worker registered:', registration);

          const messaging = getMessaging();

          getToken(messaging, {
            vapidKey: environment.firebase.vapidKey,
            serviceWorkerRegistration: registration
          })
            .then((currentToken) => {
              if (currentToken) {
                console.log("Token:", currentToken);
                this.sendTokenToBackend(currentToken);
              } else {
                console.log('No registration token available.');
              }
            })
            .catch((err) => {
              console.log('An error occurred while retrieving token.', err);
            });
        })
        .catch((err) => {
          console.error('Service Worker registration failed:', err);
        });
    } else {
      console.warn('Service Worker registration skipped (not in production or not supported).');
    }
  }

  sendTokenToBackend(token: string) {
    // Replace with your actual API endpoint for subscribing to a topic
    const topicSubscriptionUrl = `http://localhost:7000/api/Notification/subscribe-to-topic`;

    if (this.user?.role === 'Admin') {
      fetch(topicSubscriptionUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({token, topic: 'FactoryPulse'}),
      })
        .then((response) => {
          if (response.ok) {
            console.log('Token successfully sent to backend for topic subscription.' + token);
          } else {
            console.error('Failed to send token to backend:', response.statusText);
          }
        })
        .catch((err) => {
          console.error('Error sending token to backend:', err);
        });
    } else if (this.user?.role === 'Cooperator') {
      fetch(topicSubscriptionUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({token, topic: 'Cooperator'}),
      })
        .then((response) => {
          if (response.ok) {
            console.log('Token successfully sent to backend for topic subscription.' + token);
          } else {
            console.error('Failed to send token to backend:', response.statusText);
          }
        })
        .catch((err) => {
          console.error('Error sending token to backend:', err);
        });
    } else if (this.user?.role === 'Supplier') {
      fetch(topicSubscriptionUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({token, topic: 'Supplier'}),
      })
        .then((response) => {
          if (response.ok) {
            console.log('Token successfully sent to backend for topic subscription.' + token);
          } else {
            console.error('Failed to send token to backend:', response.statusText);
          }
        })
        .catch((err) => {
          console.error('Error sending token to backend:', err);
        });
    }
  }

  listen() {
    if (this.user?.role == 'Admin' || this.user?.role == 'Cooperator' || this.user?.role == 'Supplier') {
      const messaging = getMessaging();
      onMessage(messaging, (payload) => {
        console.log('Message received. ', payload);
        this.message = payload;
        this.toastr.success(payload.notification?.body, 'New Document has been uploaded!');
      });
    }
  }

}
