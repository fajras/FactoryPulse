import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DocumentService} from '../../../endpoints/document-endpoints/document.service';
import { DocumentDto} from '../../../models/DocumentDto.model';

@Component({
  selector: 'app-document-management',
  templateUrl: './document.component.html',
  styleUrls: ['./document.component.css']
})
export class DocumentComponent {
  fileData: File | null = null;
  fileContent: ArrayBuffer | null = null;

  constructor(private router: Router, private documentService: DocumentService) {}

  uploadFile() {
    const fileInput = document.getElementsByName('fileInput')[0];

    // Convert the ArrayBuffer to Base64 string before sending
    const base64Content = this.arrayBufferToBase64(this.fileContent);


    const file: DocumentDto = {
      ID: 0,
      DocumentName: '123',  // assuming it's a string
      DocumentType: 'Invoice',
      CooperatorID: 1,
      UserID: 1,
      Status: true,
      CreatedDate: '2024-11-15T10:24:04.929Z',
      Content: base64Content // Send Base64 string to backend
    };

    this.documentService.createDocuments(file).subscribe({
      next: (response: DocumentDto) => {
        console.log('Document created:', response);
        console.log('CONTENT: ',base64Content);
        const backToFIle = this.base64ToArrayBuffer(response.Content);

        const imgUrl = this.arrayBufferToJpg(backToFIle);

// Set the image URL to an img tag
        const imgElement = document.createElement('img');
        imgElement.src = imgUrl;
        document.body.appendChild(imgElement);

      },
      error: (error) => {
        console.error('Error creating Document:', error);
      }
    });

  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.fileData = input.files[0];

      // File reader to read file as ArrayBuffer
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.fileContent = e.target.result;
        console.log('File content (ArrayBuffer):', this.fileContent);
      };
      reader.readAsArrayBuffer(this.fileData); // Read the file as ArrayBuffer
    }
  }

  // Convert ArrayBuffer to Base64 string
  arrayBufferToBase64(buffer: ArrayBuffer | null): string {
    if (!buffer) return '';
    let binary = '';
    const bytes = new Uint8Array(buffer);
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return window.btoa(binary); // Base64 encode
  }

  base64ToArrayBuffer(base64: string): ArrayBuffer {
    // Decode the Base64 string
    const binaryString = window.atob(base64);

    // Create a new ArrayBuffer
    const buffer = new ArrayBuffer(binaryString.length);
    const bytes = new Uint8Array(buffer);

    // Fill the Uint8Array with the binary data
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }

    return buffer;
  }

  arrayBufferToJpg(arrayBuffer: ArrayBuffer): string {
    // Create a blob from the ArrayBuffer
    const blob = new Blob([arrayBuffer], {type: 'image/png'});

    // Create a URL for the blob
    const url = URL.createObjectURL(blob);

    // Return the URL (can be used to display or download the image)
    return url;
  }
}
