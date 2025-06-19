import {Component} from '@angular/core';
import {Router} from '@angular/router';
import {AudioService} from '../../../services/Audio-service/audio.service';

@Component({
  selector: 'app-landing-page',
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.css'],
  standalone: false,
})
export class LandingPageComponent {
  constructor(private router: Router,
              public audioService: AudioService) {
  }

  navigateToRegister() {
    this.router.navigate(['/register']);
  }

  navigateToLogin() {
    this.router.navigate(['/login']);
  }

  faqs = [
    {
      question: 'What is FactoryPulse?',
      answer:
        'FactoryPulse is a comprehensive system designed to streamline production processes, monitor performance, and enhance communication between team members.',
      open: false,
    },
    {
      question: 'What are its capabilities?',
      answer:
        'FactoryPulse allows order creation, order management, task creation, purchase creation, storage management, facility management, and document handling.',
      open: false,
    },
    {
      question: 'Who are the users?',
      answer:
        'The users include company owners, suppliers, cooperators, workers, and customers.',
      open: false,
    },
    {
      question: 'How do I get started?',
      answer:
        'Register on our website, set up your profile, and start optimizing your production processes with ease.',
      open: false,
    },
  ];

  toggleFAQ(faq: any): void {
    faq.open = !faq.open;
  }
}
