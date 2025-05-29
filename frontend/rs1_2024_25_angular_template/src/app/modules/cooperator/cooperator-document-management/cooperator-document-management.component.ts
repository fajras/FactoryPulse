import { Component, ElementRef, HostListener, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DocumentService } from '../../../endpoints/document-endpoints/document.service';
import { DocumentDto } from '../../../models/documentDto';
import { ThemeService } from '../../../services/Theme-service/theme.service';
import { User } from '../../../models/user.model';
import { AuthService } from '../../../services/auth-services/auth.service';
import { ToastrService } from 'ngx-toastr';
import { MatSnackBar } from '@angular/material/snack-bar';
import CryptoJS from 'crypto-js';
import { HttpClient } from '@angular/common/http';
import { AESDto } from '../../../models/AESDto';
import { MyConfig } from '../../../my-config';

@Component({
  selector: 'app-document-management',
  templateUrl: './cooperator-document-management.component.html',
  styleUrls: ['./cooperator-document-management.component.css'],
  standalone: false,
})
export class CooperatorDocumentManagementComponent implements OnInit {
  //Varijable za manage filova --->
  fileContent: ArrayBuffer | null = null; // Pretvara fajl u ARRAY BUFFER (NIZ BYTES)
  fileContentResponse: string = ''; // ZA POTREBE TEST-A
  fileuploded: boolean = false;
  filesToUpload: any;
  isUploading: boolean = false;
  searchQuery: string = '';
  documentToDownload: DocumentDto[] | null = null;
  typeOfFile: string = '';
  Key: string = '';
  IV: string = '';
  //<-------

  //LoginVar
  user?: User;
  UserRole: string = '';

  //TABLE VARS / FILTERS ------>
  isDarkMode: boolean = false;
  documents: DocumentDto[] = [];
  filteredDocuments: DocumentDto[] = [];
  suggestedDocument: string[] = [];
  selectedSuggestionIndex: number = -1;
  //<--------

  //Paggin variabls
  pageNumber: number = 1;
  pageSize: number = 10;
  totalPages: number = 0;
  totalItems: number = 0;
  pages: number[] = [];

  //DragAndDropVars
  dragActivated: boolean = false;
  dragAndDropBox: boolean = true;

  constructor(
    private router: Router,
    private documentService: DocumentService,
    public themeService: ThemeService,
    private authService: AuthService,
    private toastr: ToastrService,
    private snackBar: MatSnackBar,
    private http: HttpClient
  ) {}

  ngOnInit() {
    //Handle darkMode
    this.themeService.darkMode$.subscribe((mode) => {
      this.isDarkMode = mode;
    });
    this.setEventLis();

    //Handle user-a
    this.authService.user().subscribe({
      next: (response) => {
        this.user = response;
      },
    });
    this.user = this.authService.getuser();
    this.UserRole = this.user ? this.user?.role : '';
    console.log(this.UserRole);
    this.getDocuments();
  }

  //Handlovanje upload filova
  uploadFile() {
    if (this.filesToUpload.length > 0) {
      if (this.filesToUpload[0].documentType != '') {
        this.isUploading = true;
        this.fileuploded = false;
        this.filesToUpload.forEach((f: DocumentDto) => {
          this.documentService.createDocument(f).subscribe({
            next: (response: DocumentDto) => {
              console.log('Document created:', response);
              this.fileContentResponse = response.content;
              this.isUploading = false;
              this.toastr.success('Document uploded!', 'SUCCESS');
              this.playNotificationAudio();
              this.getDocuments();
              this.closeDropUpload();
            },
            error: (error: any) => {
              console.error('Error creating Document:', error);
              this.snackBar.open('Duplicated document or corrupted!', 'Close', {
                duration: 3000, // Snackbar će trajati 3 sekunde
                verticalPosition: 'top', // Može biti 'top' ili 'bottom'
                horizontalPosition: 'left', // Može biti 'start', 'center', 'end', ili 'left'/'right'
                panelClass: ['mat-snack-bar-container'],
              });
              this.playErrorAudio();
              this.closeDropUpload();
            },
          });
        });
      } else {
        this.snackBar.open('Choose a type of file!', 'Close', {
          duration: 3000, // Snackbar će trajati 3 sekunde
          verticalPosition: 'top', // Može biti 'top' ili 'bottom'
          horizontalPosition: 'left', // Može biti 'start', 'center', 'end', ili 'left'/'right'
          panelClass: ['mat-snack-bar-container'],
        });
        this.playErrorAudio();
      }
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

  //Convertovanje base64 to binary array
  base64ToArrayBuffer(base64: string): ArrayBuffer {
    if (!base64) {
      throw new Error('Invalid Base64 string: Input is empty');
    }

    // Sanitize Base64 string
    const sanitizedBase64 = base64
      .trim() // Remove extra spaces
      .replace(/-/g, '+') // Convert URL-safe Base64 to standard
      .replace(/_/g, '/'); // Convert URL-safe Base64 to standard

    // Add missing padding if necessary
    const paddedBase64 = sanitizedBase64.padEnd(
      sanitizedBase64.length + ((4 - (sanitizedBase64.length % 4)) % 4),
      '='
    );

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

  //skidanje fila
  downloadWordProccesingFile(content: ArrayBuffer, filename: string): void {
    if (filename.endsWith('.docx')) {
      const blob = new Blob([content], {
        type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename.endsWith('.docx') ? filename : `${filename}.docx`; // Ensure file extension
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url); // Clean up
    }
    if (filename.endsWith('.pdf')) {
      const blob = new Blob([content], {
        type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename.endsWith('.pdf') ? filename : `${filename}.pdf`; // Ensure file extension
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url); // Clean up
    }
    if (filename.endsWith('.xlsx')) {
      const blob = new Blob([content], {
        type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename.endsWith('.xlsx') ? filename : `${filename}.xlsx`; // Ensure file extension
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url); // Clean up
    }
    if (
      filename.endsWith('.jpg') ||
      filename.endsWith('.jpeg') ||
      filename.endsWith('.png')
    ) {
      const blob = new Blob([content], { type: 'image/png' });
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

  //Getovanje fajlova iz baze podataka
  getDocuments(): void {
    this.documentService
      .getDocuments(this.pageNumber, this.pageSize, this.UserRole)
      .subscribe({
        next: (response: any) => {
          // Safeguard: Ensure response.documents is an array
          if (Array.isArray(response.documentArray)) {
            this.documents = response.documentArray.sort(
              (a: DocumentDto, b: DocumentDto) =>
                a.documentName.localeCompare(b.documentName)
            );
            this.filteredDocuments = [...this.documents];
          } else {
            console.error(
              'Invalid response format: documents array is missing'
            );
            this.documents = []; // Set an empty array in case of error
          }

          this.totalItems = response.totalDocuments;
          this.totalPages = Math.ceil(this.totalItems / 10);
          this.pages = Array.from({ length: this.totalPages }, (_, i) => i + 1);

          this.suggestedDocument = [];
          this.selectedSuggestionIndex = -1;
        },
        error: (error: any) => {
          console.error('Error fetching documents:', error);
        },
      });
  }

  //ManuelnoUplodovanjeFajlova
  manualfileUpload() {
    document
      .getElementById('fileInput')
      ?.addEventListener('change', (event: Event) => {
        const input = event.target as HTMLInputElement;
        const fileList = document.getElementById('fileList')!;
        let filesArrayTemp: Array<DocumentDto> = new Array<DocumentDto>();
        fileList.innerHTML = '';
        this.fileContent = null;
        let base64Content: string = '';
        let idNumber: number = 0;

        if (input.files?.length) {
          this.isUploading = true;
          this.fileuploded = false;
          this.dragAndDropBox = false;
          Array.from(input.files).forEach((file) => {
            if (
              file.name.endsWith('.docx') ||
              file.name.endsWith('.xlsx') ||
              file.name.endsWith('.pdf') ||
              file.name.endsWith('.jpg') ||
              file.name.endsWith('.jpeg') ||
              file.name.endsWith('.png')
            ) {
              const div = document.createElement('div');
              const img = document.createElement('img');

              div.style.display = 'flex';
              div.style.flexDirection = 'row';
              div.style.alignItems = 'center';
              div.style.width = 'auto';
              div.id = 'LIST:' + idNumber.toString();
              idNumber++;

              img.src = '../../../assets/img/Red_x.svg';
              img.id = 'ximg';
              img.onclick = (e: Event) => {
                this.deleteDocumentFromList(div.id);
              };
              img.style.width = '25px';
              img.style.height = '25px';
              img.onmouseover = (e: Event) => {
                img.style.transform = 'scale(1.2)';
                img.style.cursor = 'pointer';
                img.style.transition =
                  'background-color 0.3s ease, transform 0.2s ease';
              };
              img.onmouseout = (e: Event) => {
                img.style.transform = 'scale(1)';
              };

              const li = document.createElement('p');
              li.classList.add('list');
              li.textContent = file.name;
              div.appendChild(img);
              div.appendChild(li);
              fileList.appendChild(div);
              ////////Logika punjenja niza za fajlove///////
              const fileName = file.name;

              // File reader to read file as ArrayBuffer
              const reader = new FileReader();
              reader.onload = (e: any) => {
                this.fileContent = e.target.result;
                base64Content = this.arrayBufferToBase64(this.fileContent);
                const date = new Date();

                const fileForArray: DocumentDto = {
                  id: 0,
                  documentName: fileName,
                  documentType: this.typeOfFile,
                  userID: this.user ? this.user.id : '0',
                  status: true,
                  createdDate: date.toISOString(),
                  content: base64Content, // Send Base64 string to backend
                  userName: this.user ? this.user.userName : 'undefined',
                  role: this.UserRole, //this.user ? this.user.role : 'undefined'
                };

                filesArrayTemp.push(fileForArray);
              };
              reader.readAsArrayBuffer(file); // Read the file as ArrayBuffer
            } else {
              this.ValidationOfDocuments(file.name);
              return;
            }
            //////////////////////////////////////////////////////
          });
          this.filesToUpload = filesArrayTemp;
        } else {
          fileList.innerHTML = '<li>Nije izabran fajl</li>';
        }
        setTimeout(() => {
          this.isUploading = false;
          this.fileuploded = true;
        }, 5000);
      });
    this.dragAndDropBox = true;
  }

  ///DRAGANDDROP
  setEventLis() {
    let mainDiv = document.getElementById('main-container');

    if (mainDiv != null) {
      mainDiv.addEventListener('dragover', (event: Event) => {
        event.preventDefault();
        this.dragActivated = true;
        this.manualfileUpload();
      });
    }
  }

  closeDropUpload() {
    this.dragActivated = false;
  }

  filterDocuments(): void {
    const query = this.searchQuery.toLowerCase();
    this.filteredDocuments = this.documents.filter((doc: DocumentDto) =>
      doc.documentName.toLowerCase().includes(query)
    );

    this.suggestedDocument = this.filteredDocuments
      .map((document) => document.documentName)
      .slice(0, 5);
    this.selectedSuggestionIndex = -1;
  }

  applySuggestion(suggestion: string): void {
    this.searchQuery = suggestion;
    this.filterDocuments();
    this.suggestedDocument = [];
    this.selectedSuggestionIndex = -1;
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent): void {
    const target = event.target as HTMLElement;

    if (!target.closest('.search-container')) {
      this.suggestedDocument = [];
      this.selectedSuggestionIndex = -1;
    }
  }

  onLogout(): void {
    this.playClickAudio();
    this.authService.logout();
    this.router.navigateByUrl('/');
  }

  DownloadSelectedFile(documentname: string): void {
    this.playClickAudio();
    let base64Text: string = '';
    this.documentToDownload = this.documents.filter((document: DocumentDto) =>
      document.documentName.toLowerCase().includes(documentname.toLowerCase())
    );

    if (this.documentToDownload != null) {
      this.http.get<AESDto>(`${MyConfig.api_address}/api/AES`).subscribe({
        next: (response: AESDto) => {
          this.Key = response.key;
          this.IV = response.iv;
          if (this.documentToDownload != null) {
            base64Text = this.decryptContent(
              this.documentToDownload[0].content,
              this.Key,
              this.IV
            );

            this.downloadWordProccesingFile(
              this.base64ToArrayBuffer(base64Text),
              this.documentToDownload[0].documentName
            );
          }
        },
        error: (err) => {
          console.log('ERROR while getting AES credidentials: ' + err);
        },
      });
    }
  }

  loadPage(event: Event) {
    console.log((event.target as HTMLSelectElement).value);
    this.pageNumber = parseInt((event.target as HTMLSelectElement).value, 10);
    this.getDocuments();
  }

  OnFileType(event: Event) {
    this.typeOfFile = (event.target as HTMLSelectElement).value;
    this.filesToUpload.forEach((file: DocumentDto) => {
      file.documentType = this.typeOfFile;
    });
  }

  DeleteDocument(documentname: string) {
    this.playClickAudio();
    let document: DocumentDto[] = this.documents.filter(
      (document: DocumentDto) =>
        document.documentName.toLowerCase().includes(documentname.toLowerCase())
    );

    this.documentService.deleteDocument(document[0].id).subscribe({
      next: (response: any) => {
        console.log('Document Deleted:', response);
        this.toastr.success(
          'Document deleted successfully - ' + response.documentName,
          'SUCCESS'
        );
        this.playNotificationAudio();
        this.getDocuments();
      },
      error: (err) => {
        console.error(err);
        this.toastr.error('Error while deleting a document - ' + err, 'ERROR');
        this.playErrorAudio();
      },
    });
  }

  @HostListener('keydown', ['$event'])
  handleKeydown(event: KeyboardEvent): void {
    if (this.suggestedDocument.length > 0) {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        this.selectedSuggestionIndex =
          (this.selectedSuggestionIndex + 1) % this.suggestedDocument.length;
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        this.selectedSuggestionIndex =
          (this.selectedSuggestionIndex - 1 + this.suggestedDocument.length) %
          this.suggestedDocument.length;
      } else if (event.key === 'Enter') {
        event.preventDefault();
        if (this.selectedSuggestionIndex >= 0) {
          this.applySuggestion(
            this.suggestedDocument[this.selectedSuggestionIndex]
          );
        }
      }
    }
  }

  ValidationOfDocuments(documentName: string) {
    this.snackBar.open('Invalid file format: ' + documentName, 'Close', {
      duration: 70000, // Snackbar će trajati 3 sekunde
      verticalPosition: 'top', // Može biti 'top' ili 'bottom'
      horizontalPosition: 'left', // Može biti 'start', 'center', 'end', ili 'left'/'right'
      panelClass: ['mat-snack-bar-container'],
    });
    this.playNotificationAudio();
    this.closeDropUpload();
  }

  editDocument(documentId: number): void {
    console.log(documentId);
    this.playClickAudio();
    this.router.navigate(['/document-edit', documentId]);
  }

  deleteDocumentFromList(divID: string) {
    let div = document.getElementById(divID);
    let documentName: string | undefined =
      div?.getElementsByTagName('p')[0].innerHTML;
    let documentToDelete: DocumentDto | null = null;
    if (documentName != undefined) {
      this.filesToUpload.forEach((doc: any) => {
        if (doc.documentName == documentName) {
          documentToDelete = doc;
        }
      });
      if (documentToDelete != null) {
        this.filesToUpload.pop(documentToDelete);
        if (div != null) div.remove();
        if (this.filesToUpload.length <= 0) this.closeDropUpload();
      }
    }
  }

  decryptContent(
    encryptedContent: string,
    encryptionKey2: string,
    iv2: string
  ): string {
    const encryptionKey: string = encryptionKey2;
    const iv = CryptoJS.enc.Base64.parse(iv2); // 16 bytes of zeros in hex
    const key = CryptoJS.enc.Utf8.parse(encryptionKey);

    const bytes = CryptoJS.AES.decrypt(encryptedContent, key, {
      iv: iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    });

    return bytes.toString(CryptoJS.enc.Base64);
  }

  playNotificationAudio() {
    const audio = new Audio('../../../assets/Audio/notification.mp3');
    audio.play();
  }
  playErrorAudio() {
    const audio = new Audio('../../../assets/Audio/error.mp3');
    audio.play();
  }
  playClickAudio() {
    const audio = new Audio('../../../assets/Audio/click.mp3');
    audio.play();
  }
}
