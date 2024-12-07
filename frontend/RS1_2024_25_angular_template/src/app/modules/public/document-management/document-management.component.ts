import {Component, OnInit} from '@angular/core';
import { Router } from '@angular/router';
import { DocumentService} from '../../../endpoints/document-endpoints/document.service';
import { DocumentDto} from '../../../models/documentDto';

@Component({
  selector: 'app-document-management',
  templateUrl: './document-management.component.html',
  styleUrls: ['./document-management.component.css']
})
export class DocumentManagementComponent implements OnInit{
  fileData: File | null = null; // FILE KOJI SE SELEKTA ZA UPLOAD RAW
  fileContent: ArrayBuffer | null = null; // Pretvara fajl u ARRAY BUFFER (NIZ BYTES)
  fileContentResponse:string=''; // ZA POTREBE TEST-A
  fileName:string ='';

  constructor(private router: Router, private documentService: DocumentService) {}

  ngOnInit()
  {
    this.getDocuments();
  }

  uploadFile() {

    // Convert the ArrayBuffer to Base64 string before sending
    const base64Content = this.arrayBufferToBase64(this.fileContent);
    const date=new Date();

    const file: DocumentDto = {
      id: 0,
      documentName: this.fileName,
      documentType: 'Invoice', // TODO:Napraviti dropdown meni za izbor tipa fajla
      cooperatorID: 1, // TODO: Napraviti da automatski povlaci ukoliko je cooperator njegov id
      userID: 1, //TODO: Napraviti da automatski povlaci id
      status: true,
      createdDate: date.toISOString(), // TODO: Napraviti Format datuma
      content: base64Content // Send Base64 string to backend
    };

    this.documentService.createDocument(file).subscribe({
      next: (response: DocumentDto) => { //TODO: Izbrisati nepotrebne stvari koje su dodane samo za porebe testiranja
        console.log('Document created:', response);
        console.log('CONTENT: ',base64Content);
        this.fileContentResponse=response.content;
        const backToFIle = this.base64ToArrayBuffer(this.fileContentResponse);

        //const imgUrl = this.arrayBufferToJpg(backToFIle);

    // Set the image URL to an img tag
       // const imgElement = document.createElement('img');
       // imgElement.src = imgUrl;
        //document.body.appendChild(imgElement);

        this.downloadWordProccesingFile(backToFIle,this.fileName);

      },
      error: (error:any) => {
        console.error('Error creating Document:', error);
      }
    });
    this.getDocuments();
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.fileData = input.files[0];
      this.fileName = input.files[0].name;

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


  downloadWordProccesingFile(content: ArrayBuffer, filename: string): void { //TODO: Napraviti da radi za word, pdf i excel file
    // Create a Blob with the Word file MIME type
    if (this.fileName.endsWith('.docx'))
    {
      const blob = new Blob([content], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename.endsWith('.docx') ? filename : `${filename}.docx`; // Ensure file extension
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url); // Clean up
    }
    if (this.fileName.endsWith('.pdf'))
    {
      const blob = new Blob([content], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename.endsWith('.pdf') ? filename : `${filename}.pdf`; // Ensure file extension
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url); // Clean up
    }
    if (this.fileName.endsWith('.xlsx'))
    {
      const blob = new Blob([content], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename.endsWith('.xlsx') ? filename : `${filename}.xlsx`; // Ensure file extension
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url); // Clean up
    }
    if (this.fileName.endsWith('.jpg') || this.fileName.endsWith('.jpeg') || this.fileName.endsWith('.png'))
    {
      const blob = new Blob([content], {type: 'image/png'});
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url); // Clean up
    }
    // Use the download logic
  }
  getDocuments() : void
  {
    const table=document.querySelector('#documents tbody');
    if(table == null)
    {
      console.log('Cannot find the table tag');
      return;
    }
    table.innerHTML = '';
    let documents:any;
    this.documentService.getDocuments().subscribe(
      {
        next: (response) =>
        {
          documents=response;
          documents.forEach((document : DocumentDto) =>
          {
            table.innerHTML += `<tr class="tablerow">` +
              `<td>${document.id}</td>` +
              `<td>${document.documentName}</td>` +
              `<td>${document.documentType}</td>` +
              `<td>${document.createdDate}</td>` +
              `<td>${document.userID}</td>` +
              `<td>${document.status ? 'Aktivan' : 'Neakitavn'}</td>` +
              `<td>${document.cooperatorID ? document.cooperatorID : '-'}</td>` +
              `</tr>`;
          })
        }
      }
    );

  }
}
