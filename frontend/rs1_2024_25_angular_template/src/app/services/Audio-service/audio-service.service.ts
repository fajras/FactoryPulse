import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AudioService {

  constructor() { }

  playNotificationAudio()
  {
    const audio= new Audio('../assets/Audio/notification.mp3');
    audio.play();
  }
  playErrorAudio()
  {
    const audio=new Audio('../assets/Audio/error.mp3');
    audio.play();
  }
  playClickAudio()
  {
    const audio=new Audio('../assets/Audio/click.mp3');
    audio.play();
  }
}
