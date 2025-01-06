import {Component, OnInit} from '@angular/core';
import {ThemeService} from './services/theme.service';
import { environment } from "../environments/environment";
import { getMessaging, getToken, onMessage } from "firebase/messaging";
import {ToastrService} from 'ngx-toastr';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrl: './app.component.css',
    standalone: false
})
export class AppComponent implements OnInit {
  title = 'FactoryPulse';
  isDarkMode = false;
  message:any = null;
  constructor(public themeService: ThemeService,
              private toastr: ToastrService)
  {}
  ngOnInit(): void {
    this.themeService.darkMode$.subscribe((mode) => {
      this.isDarkMode = mode;
      this.requestPermission();
      this.listen();
    });
  }

  requestPermission() {
    const messaging = getMessaging();

    getToken(messaging, { vapidKey: environment.firebase.vapidKey }) //Dobivanje Tokena sa Firebase-a, kako bi odredio koja je App
      .then((currentToken) => {
        if (currentToken) {
          console.log("Token:", currentToken);

          // Ovdje taj token šaljemo na backend
          this.sendTokenToBackend(currentToken);
        } else {
          console.log('No registration token available. Request permission to generate one.');
        }
      })
      .catch((err) => {
        console.log('An error occurred while retrieving token.', err);
      });
  }

  sendTokenToBackend(token: string) {
    // Replace with your actual API endpoint for subscribing to a topic
    const topicSubscriptionUrl = `http://localhost:7000/api/Notification/subscribe-to-topic`;

    fetch(topicSubscriptionUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ token, topic: 'FactoryPulse' }),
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

  listen() {
    const messaging = getMessaging();
    onMessage(messaging, (payload) => {
      console.log('Message received. ', payload);
      this.message=payload;
      this.toastr.success(payload.notification?.body, 'New Document has been uploaded!');
    });
  }
}
