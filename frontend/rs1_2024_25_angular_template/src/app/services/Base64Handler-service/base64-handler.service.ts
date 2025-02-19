import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Base64HandlerService {

  constructor() { }

  Base64ToBlob(base64: string, event: Event) {
    try {
      let buffer=this.Base64ToArrayBuffer(base64);
      const input = event.target as HTMLInputElement;

      const blob = this.ArrayBufferToImage(buffer);
      const objectURL = URL.createObjectURL(blob);

      input.src = objectURL; // Set the image source

    } catch (err) {
      throw new Error('Invalid Base64 string: Decoding failed');
    }
  }

  Base64ToArrayBuffer(base64: string):ArrayBuffer {
    if (!base64) {
      throw new Error('Invalid Base64 string: Input is empty');
    }

    try {
      const binaryString = window.atob(base64); // Decode Base64 string
      const length = binaryString.length;
      const buffer = new ArrayBuffer(length);
      const bytes = new Uint8Array(buffer);

      for (let i = 0; i < length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }

      return buffer;

    } catch (err) {
      throw new Error('Invalid Base64 string: Decoding failed');
    }
  }

  ArrayBufferToImage(arrayBuffer: ArrayBuffer): Blob {
    return new Blob([arrayBuffer], { type: 'image/png' });
  }
}
