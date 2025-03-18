import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Base64HandlerService {

  constructor() { }

  async ConvertArrayToBase64(event: Event) {
    let filesBase64: string[] = [];
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      const files = input.files;

      for (let i = 0; i < files.length; i++) {
        let byteArray = new Uint8Array(await files[i].arrayBuffer());
        let Base64Array = '';

        for (let j = 0; j < byteArray.byteLength; j++) {
          Base64Array += String.fromCharCode(byteArray[j]);
        }

        const base64String = btoa(Base64Array);
        filesBase64.push(base64String);
      }

      console.log(filesBase64);
      return filesBase64;
    }

    return [];
  }

async FilesFormat(event: Event) {
    let filesFormat: string[] = [];
  const input = event.target as HTMLInputElement;

  if (input.files && input.files.length > 0) {
    const files = input.files;
    for (let i = 0; i < files.length; i++) {
        filesFormat.push(files[i].type);
      }
    }
  return [];
}

  Base64ToBlobInputElement(base64: string, event: Event) {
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

  Base64ToBlobURL(base64: string) {
    try {
      let buffer=this.Base64ToArrayBuffer(base64);

      const blob = this.ArrayBufferToImage(buffer);
      const objectURL = URL.createObjectURL(blob);

     return objectURL; // Set the image source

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
