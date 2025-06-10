import {Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Base64HandlerService {

  constructor() {
  }

  async ConvertArrayToBase64(event: Event) {
    let filesBase64: string[] = [];
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      const files = input.files;

      for (let i = 0; i < files.length; i++) {
        const base64String = await this.arrayBufferToBase64Engine(await files[i].arrayBuffer());
        filesBase64.push(base64String);
      }
      return filesBase64;
    }
    return [];
  }

  async arrayBufferToBase64Engine(buffer: ArrayBuffer | null) {
    if (!buffer) return '';
    let binary = '';
    const bytes = new Uint8Array(buffer);
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return window.btoa(binary); // Base64 encode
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

  async Base64ToBlobInputElement(base64: string, event: Event) {
    try {
      let buffer = await this.Base64ToArrayBuffer(base64);
      const input = event.target as HTMLInputElement;

      const blob = this.ArrayBufferToImage(buffer);
      const objectURL = URL.createObjectURL(blob);

      input.src = objectURL; // Set the image source

    } catch (err) {
      throw new Error('Invalid Base64 string: Decoding failed');
    }
  }

  async Base64ToBlobURL(base64: string) {
    try {
      let buffer = await this.Base64ToArrayBuffer(base64);

      const blob = this.ArrayBufferToImage(buffer);
      const objectURL = URL.createObjectURL(blob);

      return objectURL; // Set the image source

    } catch (err) {
      throw new Error('Invalid Base64 string: Decoding failed');
    }
  }

  async Base64ToArrayBuffer(base64: string) {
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
    return new Blob([arrayBuffer], {type: 'image/png'});
  }
}
