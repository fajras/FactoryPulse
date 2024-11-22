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
  fileContentResponse:string='';

  constructor(private router: Router, private documentService: DocumentService) {}

  uploadFile() {
    const fileInput = document.getElementsByName('fileInput')[0];

    // Convert the ArrayBuffer to Base64 string before sending
    const base64Content = this.arrayBufferToBase64(this.fileContent);


    const file: DocumentDto = {
      id: 0,
      documentName: '123',  // TODO: Naoraviti da se moze inputat Name Dokumenta
      documentType: 'Invoice', // TODO:Napraviti dropdown meni za izbor tipa fajla
      cooperatorID: 1, // TODO: Napraviti da automatski povlaci ukoliko je cooperator njegov id
      userID: 1, //TODO: Napraviti da automatski povlaci id
      status: true,
      createdDate: '2024-11-15T10:24:04.929Z', // TODO: Napraviti Format datuma
      content: base64Content // Send Base64 string to backend
    };

    this.documentService.createDocuments(file).subscribe({
      next: (response: DocumentDto) => { //TODO: Izbrisati nepotrebne stvari koje su dodane samo za porebe testiranja
        console.log('Document created:', response);
        console.log('CONTENT: ',base64Content);
        this.fileContentResponse=response.content;
        const backToFIle = this.base64ToArrayBuffer(this.fileContentResponse);

        const imgUrl = this.arrayBufferToJpg(backToFIle);

// Set the image URL to an img tag
        const imgElement = document.createElement('img');
        imgElement.src = imgUrl;
        document.body.appendChild(imgElement);

        this.downloadWordFile(this.fileContentResponse,'Test');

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
    if (!base64) {
      throw new Error('Invalid Base64 string: Input is empty');
    }

    // Sanitize Base64 string
    const sanitizedBase64 = base64
      .trim()                                  // Remove extra spaces
      .replace(/-/g, '+')                     // Convert URL-safe Base64 to standard
      .replace(/_/g, '/');                    // Convert URL-safe Base64 to standard

    // Add missing padding if necessary
    const paddedBase64 = sanitizedBase64.padEnd(sanitizedBase64.length + (4 - (sanitizedBase64.length % 4)) % 4, '=');

    try {
      const binaryString = window.atob(paddedBase64); // Decode Base64 string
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


  arrayBufferToJpg(arrayBuffer: ArrayBuffer): string {
    // Create a blob from the ArrayBuffer
    const blob = new Blob([arrayBuffer], {type: 'image/png'});

    // Create a URL for the blob
    const url = URL.createObjectURL(blob);

    // Return the URL (can be used to display or download the image)
    return url;
  }

  downloadWordFile(content: string, filename: string): void { //TODO: Napraviti da radi za word, pdf i excel file
    // Create a Blob with the Word file MIME type
    const blob = new Blob([content], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });

    // Use the download logic
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename.endsWith('.docx') ? filename : `${filename}.docx`; // Ensure file extension
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url); // Clean up
  }
}
