import { Component } from '@angular/core';
import {Router} from '@angular/router';
import {DocumentService} from '../../../endpoints/document-endpoints/document.service';
import {DocumentDto} from '../../../models/documentDto';
import {normalizeExtraEntryPoints} from '@angular-devkit/build-angular/src/tools/webpack/utils/helpers';
import {LocationDto} from '../../../models/LocationDto';
@Component({
  selector: 'app-document-management',
  templateUrl: './document-management.component.html',
  styleUrl: './document-management.component.css'
})
export class DocumentManagementComponent {
  fileData: File | null = null;
  fileContent : ArrayBuffer | null = null;

  constructor(private router: Router,private DocumentService: DocumentService) { }
  uploadFile() {  //TODO: Popraviti funckiju, funkcija treba da mapira byteArray u obliku koji ce razumijeti C# i koji ce se pohraniti u DB
    const fileInput = document.getElementsByName('fileInput')[0];
    const base64Content = this.arrayBufferToBase64(this.fileContent);
    const file : DocumentDto =
    {
      ID: 111,
      DocumentID: 'FinalTest3',                 //TODO: DocumentID -> treba da bude DocumentName i da ga unosi korisnik ili da uzme ime fajla
      DocumentType: 'Invoice',                  //TODO: Unosi korisnik koji je tip dokumenta
      CooperatorID: 1,                          //TODO: U interfejsu promjeniti tipove
      UserID: 1,
      Status: true,
      CreatedDate: '2024-11-14T16:17:26.640Z',
      Content: base64Content
    }
      //console.log(this.fileContent);
    this.DocumentService.createDocument(file).subscribe({
      next: (response : DocumentDto) =>
      {
        console.log('Document created:', response);
        this.downloadImage(response.ID,response.DocumentID);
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
      //console.log('File selected:', this.fileData.name);


      // File reader koji cita file
      const reader = new FileReader();
      reader.onload = (e: any) => {
        // sacuvaj ga arraybyte
        this.fileContent = e.target.result;
        console.log('File content (ArrayBuffer):', this.fileContent);
      };

      reader.readAsArrayBuffer(this.fileData); // Read the file as ArrayBuffer
    }
  }

  arrayBufferToBase64(buffer: ArrayBuffer | null): string { //TODO: Provjeriti da li je dobar encoding
    if (!buffer) return '';
    let binary = '';
    const bytes = new Uint8Array(buffer);
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return window.btoa(binary); // Base64 encode
  }

  downloadImage(documentId: number,docid:string) { //TODO: Provjeriti da li je dobar encoding
    // Call the backend API to get the image content (byte array)
    this.DocumentService.getDocument(documentId,docid).subscribe({
      next: (response: any) => {
        // Assuming the response contains the image content as byte[]
        const byteArray = new Uint8Array(response.content);  // Assuming the response contains a `content` field with byte[]
        this.saveImage(byteArray, 'document_image.png');  // You can specify the image name and extension
      },
      error: (error) => {
        console.error('Error downloading image:', error);
      }
    });
  }

  // Function to convert byte array to an image file and trigger download
  saveImage(byteArray: Uint8Array, fileName: string) { //TODO: Provjeriti da li je dobar encoding
    // Create a Blob from the byte array with an image MIME type (e.g., for PNG or JPEG)
    const blob = new Blob([byteArray], { type: 'image/png' });  // Change MIME type if necessary

    // Create a download link
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = fileName;  // Set the filename here (e.g., 'image.png')
    link.click();  // Programmatically trigger the download
  }

}
