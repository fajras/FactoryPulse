import {Component, OnInit} from '@angular/core';
import {ThemeService} from './services/Theme-service/theme.service';
import {environment} from '../environments/environment';
import {getMessaging, getToken, onMessage} from 'firebase/messaging';
import {ToastrService} from 'ngx-toastr';
import {AuthService} from './services/auth-services/auth.service';
import {User} from './models/user.model';
import {TranslateService} from '@ngx-translate/core';
import {HttpClient} from '@angular/common/http';
import {AudioService} from './services/Audio-service/audio.service';
import {MyConfig} from './my-config';
import {epicRouteAnimation} from '../assets/Animations/route-animations';
import {RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  standalone: false,
  animations: [epicRouteAnimation],
})
export class AppComponent implements OnInit {
  title = 'FactoryPulse';
  isDarkMode = false;
  user?: User;
  message: any = null;

  constructor(
    public themeService: ThemeService,
    private toastr: ToastrService,
    private authService: AuthService,
    private translate: TranslateService,
    private http: HttpClient,
    private audioService: AudioService,
  ) {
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
    const messaging = getMessaging();

    getToken(messaging, {
      vapidKey: environment.firebase.vapidKey
    })
      .then((currentToken) => {
        if (currentToken) {
          this.sendTokenToBackend(currentToken);
        } else {
          this.toastr.error('No registration token available for notifications.', 'ERROR');
          this.audioService.playErrorAudio();
        }
      })
      .catch((err) => {
        this.toastr.error('An error occurred while retrieving token for notifications', 'ERROR');
        this.audioService.playErrorAudio();
      });
  }

  sendTokenToBackend(token: string) {
    // Replace with your actual API endpoint for subscribing to a topic
    const topicSubscriptionUrl = `${MyConfig.api_address}/api/Notification/subscribe-to-topic`;

    const role = this.user?.role;

    if (!role || !['Admin', 'Cooperator', 'Supplier'].includes(role)) {
      console.warn('Unsupported or missing user role:', role);
      return;
    }

    const payload = {token, topic: role};

    this.http.post(topicSubscriptionUrl, payload).subscribe({
      next: () => {
      },
      error: (error) => {
        this.toastr.error('Failed to send token to backend', 'ERROR:');
        this.audioService.playErrorAudio();
      }
    });
  }

  listen() {
    if (this.user?.role == 'Admin' || this.user?.role == 'Cooperator' || this.user?.role == 'Supplier') {
      const messaging = getMessaging();
      onMessage(messaging, (payload) => {
        this.message = payload;
        this.toastr.success(payload.notification?.body, payload.notification?.title);
      });
    }
  }

  prepareRoute(outlet: RouterOutlet) {
    return outlet && outlet.activatedRouteData && outlet.activatedRouteData['animation'];
  }
}
