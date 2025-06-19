import {Component, HostListener, inject, OnInit} from '@angular/core';
import {Router} from '@angular/router';
import {DocumentService} from '../../../endpoints/document-endpoints/document.service';
import {DocumentDto} from '../../../models/documentDto';
import {ThemeService} from '../../../services/Theme-service/theme.service';
import {User} from '../../../models/user.model';
import {AuthService} from '../../../services/auth-services/auth.service';
import {ToastrService} from 'ngx-toastr';
import CryptoJS from 'crypto-js';
import {HttpClient} from '@angular/common/http';
import {AESDto} from '../../../models/AESDto';
import {MyConfig} from '../../../my-config';
import {AudioService} from '../../../services/Audio-service/audio.service';
import {SnackBarService} from '../../../services/SnackBar-service/snack-bar.service';
import {Base64HandlerService} from '../../../services/Base64Handler-service/base64-handler.service';
import {MatDialog} from '@angular/material/dialog';
import {DeleteDialogComponent} from '../../shared/delete-dialog/delete-dialog.component';
import {DocumentPreview} from '../../../models/DocumentPreviewDto';

@Component({
  selector: 'app-cooperator-document-management',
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
  UserRole: string = "";

  //TABLE VARS / FILTERS ------>
  isDarkMode: boolean = false;
  documents: DocumentDto[] = [];
  filteredDocuments: DocumentDto[] = [];
  suggestedDocument: string[] = [];
  selectedSuggestionIndex: number = -1;
  //<--------

  //Paggin variabls
  pageNumber: number = 1;
  pageSize: number = 5;
  totalPages: number = 0;
  totalItems: number = 0;
  pages: number[] = [];

  //DragAndDropVars
  dragActivated: boolean = false;
  dragAndDropBox: boolean = true;
  fileUploadFailed: boolean = false;

  constructor(private router: Router,
              private documentService: DocumentService,
              public themeService: ThemeService,
              private authService: AuthService,
              private toastr: ToastrService,
              private http: HttpClient,
              private audioService: AudioService,
              private snackBarService: SnackBarService,
              private base64HandlerService: Base64HandlerService) {
  }

  ngOnInit() {
    //Handle darkMode
    this.themeService.darkMode$.subscribe((mode) => {
      this.isDarkMode = mode;
    });
    this.SetEventLis();

    //Handle user-a
    this.authService.user().subscribe({
      next: (response) => {
        this.user = response;
      },
    });
    this.user = this.authService.getuser();
    this.UserRole = this.user ? this.user?.role : '';
    this.GetDocuments();
  }

  //Handlovanje upload filova
  UploadFile() {
    if (this.filesToUpload.length > 0) {
      if (this.filesToUpload[0].documentType != '') {
        this.isUploading = true;
        this.fileuploded = false;
        this.filesToUpload.forEach((f: DocumentDto) => {
          this.documentService.createDocument(f).subscribe({
            next: (response: DocumentDto) => {
              this.fileContentResponse = response.content;
              this.isUploading = false;
              this.toastr.success('Document uploded!', 'SUCCESS');
              this.audioService.playNotificationAudio();
              this.GetDocuments();
              this.CloseDropUpload();
            },
            error: (error: any) => {
              this.snackBarService.openSnackBar("Duplicated document or corrupted!", 'Close', 3000);
              this.audioService.playErrorAudio();
              this.CloseDropUpload();
            }
          });
        })
      } else {
        this.snackBarService.openSnackBar("Choose a type of file!", 'Close', 3000);
        this.audioService.playErrorAudio();
      }
    }
  }

//skidanje fila
  DownloadWordProccesingFile(content: ArrayBuffer, filename: string): void {
    if (filename.endsWith('.docx')) {
      const blob = new Blob([content], {type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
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
      const blob = new Blob([content], {type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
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
      const blob = new Blob([content], {type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename.endsWith('.xlsx') ? filename : `${filename}.xlsx`; // Ensure file extension
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url); // Clean up
    }
    if (filename.endsWith('.jpg') || filename.endsWith('.jpeg') || filename.endsWith('.png')) {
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

  //Getovanje fajlova iz baze podataka
  GetDocuments(): void {
    this.documentService.getDocuments({pageNumber: this.pageNumber, pageSize: this.pageSize, Role: this.UserRole})
      .subscribe(
        {
          next: (response) => {
            // Safeguard: Ensure response.documents is an array
            if (Array.isArray(response.dataItems)) {
              if (response.dataItems.length == 0) {
                if (this.pageNumber > 1)
                  this.pageNumber = this.pageNumber - 1;
                this.GetDocuments();
              }

              this.documents = response.dataItems.sort((a: DocumentDto, b: DocumentDto) =>
                a.documentName.localeCompare(b.documentName)
              );
              this.filteredDocuments = [...this.documents];
            } else {
              this.documents = [];  // Set an empty array in case of error
            }

            this.totalItems = response.totalCount;
            this.totalPages = response.totalPages;
            this.pages = Array.from({length: this.totalPages}, (_, i) => i + 1);

            this.suggestedDocument = [];
            this.selectedSuggestionIndex = -1;
          },
          error: (error: any) => {
          }
        }
      );
  }

  imagePreviews: DocumentPreview[] = [];
  currentIndex = 0;

  OnFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const files = input.files;

    this.imagePreviews = [];
    this.currentIndex = 0;

    if (files && files.length > 0) {
      Array.from(files).forEach(file => {
        const fileType = file.type.toLowerCase();
        if (fileType === 'image/jpeg' || fileType === 'image/png' || fileType === 'image/jpg') {
          const reader = new FileReader();
          reader.onload = (e: ProgressEvent<FileReader>) => {
            const result = e.target?.result as string;
            const documentPreview: DocumentPreview =
              {
                document: result,
                documentName: file.name
              };
            this.imagePreviews.push(documentPreview);
          };
          reader.readAsDataURL(file);
        }
      });
    }
  }

  NextImage(): void {
    if (this.imagePreviews.length > 0) {
      this.currentIndex = (this.currentIndex + 1) % this.imagePreviews.length;
    }
  }

  PrevImage(): void {
    if (this.imagePreviews.length > 0) {
      this.currentIndex = (this.currentIndex - 1 + this.imagePreviews.length) % this.imagePreviews.length;
    }
  }


  //ManuelnoUplodovanjeFajlova
  ManualfileUpload() {
    document.getElementById('fileInput')?.addEventListener('change', (event: Event) => {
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
        this.imagePreviews = [];
        Array.from(input.files).forEach((file) => {
          if (file.name.endsWith('.docx') || file.name.endsWith('.xlsx')
            || file.name.endsWith('.pdf') || file.name.endsWith('.jpg')
            || file.name.endsWith('.jpeg') || file.name.endsWith('.png')) {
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
              this.DeleteDocumentFromList(div.id);
            };
            img.style.width = '25px';
            img.style.height = '25px';
            img.onmouseover = (e: Event) => {
              img.style.transform = 'scale(1.2)';
              img.style.cursor = 'pointer';
              img.style.transition = 'background-color 0.3s ease, transform 0.2s ease';
            }
            img.onmouseout = (e: Event) => {
              img.style.transform = 'scale(1)';
            }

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
            reader.onload = async (e: any) => {
              this.fileContent = e.target.result;
              base64Content = await this.base64HandlerService.arrayBufferToBase64Engine(this.fileContent);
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
                role: this.UserRole//this.user ? this.user.role : 'undefined'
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
        fileList.innerHTML = '<li>File is not chosen</li>';
      }
      setTimeout(() => {
        this.isUploading = false;
        this.fileuploded = true;
      }, 5000);
    });
    this.dragAndDropBox = true;
  }

  ///DRAGANDDROP
  SetEventLis() {
    let mainDiv = document.getElementById('main-container');

    if (mainDiv != null) {
      mainDiv.addEventListener('dragover', (event: Event) => {
        event.preventDefault();
        this.imagePreviews = [];
        this.dragActivated = true;
        this.ManualfileUpload();
      });
    }
  }

  CloseDropUpload() {
    this.imagePreviews = [];
    this.currentIndex = 0;
    const fileInput = document.getElementById('fileInput') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
    this.dragActivated = false;
  }

  FilterDocuments(): void {
    const query = this.searchQuery.toLowerCase();
    this.filteredDocuments = this.documents.filter((doc: DocumentDto) =>
      doc.documentName.toLowerCase().includes(query)
    );

    this.suggestedDocument = this.filteredDocuments
      .map((document) => document.documentName)
      .slice(0, 5);
    this.selectedSuggestionIndex = -1;
  }

  ApplySuggestion(suggestion: string): void {
    this.searchQuery = suggestion;
    this.FilterDocuments();
    this.suggestedDocument = [];
    this.selectedSuggestionIndex = -1;
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent): void {
    const target = event.target as HTMLElement;

    if (
      !target.closest('.search-container')
    ) {
      this.suggestedDocument = [];
      this.selectedSuggestionIndex = -1;
    }
  }

  OnLogout(): void {
    this.audioService.playClickAudio();
    this.authService.logout();
    this.router.navigateByUrl('/');
  }

  DownloadSelectedFile(documentname: string): void {
    this.audioService.playClickAudio();
    let base64Text: string = "";
    this.documentToDownload = this.documents.filter((document: DocumentDto) =>
      document.documentName.toLowerCase().includes(documentname.toLowerCase()));

    if (this.documentToDownload != null) {
      this.http.get<AESDto>(`${MyConfig.api_address}/api/AES/${this.user?.id}` + '?AddAuth=true').subscribe(
        {
          next: async (response: AESDto) => {
            this.Key = response.key;
            this.IV = response.iv;
            if (this.documentToDownload != null) {
              base64Text = this.DecryptContent(this.documentToDownload[0].content, this.Key, this.IV);

              this.DownloadWordProccesingFile(await this.base64HandlerService.Base64ToArrayBuffer(base64Text), this.documentToDownload[0].documentName);
            }
          },
          error: (err) => {
          }
        });
    }
  }

  loadPage(event: Event) {
    this.pageNumber = parseInt(((event.target as HTMLSelectElement).value), 10);
    this.GetDocuments();
  }

  OnFileType(event: Event) {
    this.typeOfFile = (event.target as HTMLSelectElement).value;
    this.filesToUpload.forEach((file: DocumentDto) => {
      file.documentType = this.typeOfFile;
    })

  }

  openDialogDelete(document: DocumentDto): void {
    const dialogRef = this.dialog.open(DeleteDialogComponent, {
      width: '600px',
      data: {
        Title: document.documentName,
        Description: 'Are you sure that you want to delete this document?',
        darkMode: this.isDarkMode
      },
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.documentService.deleteDocument(document.id).subscribe({
          next: (resault: DocumentDto) => {
            this.toastr.success(`Document (${document.documentName}) deleted!`, 'SUCCESS');
            this.audioService.playNotificationAudio();
            this.GetDocuments();
          },
          error: (err) => {
            this.toastr.error(err.message, "ERROR:");
            this.audioService.playErrorAudio();
          }
        });
      }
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
          this.ApplySuggestion(
            this.suggestedDocument[this.selectedSuggestionIndex]
          );
        }
      }
    }
  }

  ValidationOfDocuments(documentName: string) {
    this.snackBarService.openSnackBar("Invalid file format: " + documentName, 'Close', 7000);
    this.audioService.playErrorAudio();
    this.CloseDropUpload();
  }

  EditDocument(documentId: number): void {
    this.audioService.playClickAudio();
    this.router.navigate(['admin/document-edit/', documentId]);
  }

  DeleteDocumentFromList(divID: string) {
    let div = document.getElementById(divID);
    let documentName: string | undefined = div?.getElementsByTagName('p')[0].innerHTML;
    let documentToDelete: DocumentDto | null = null;
    let filesToUploadTemp: any [] = [];
    if (documentName != undefined) {
      this.filesToUpload.forEach((doc: any) => {
        if (doc.documentName == documentName) {
          documentToDelete = doc;
        } else {
          filesToUploadTemp.push(doc);
        }
      });
      if (documentToDelete != null) {
        this.filesToUpload = filesToUploadTemp;
        let imagesPreviewTemp: DocumentPreview[] = []
        this.imagePreviews.forEach(i => {
          if (i.documentName != documentName) {
            imagesPreviewTemp.push(i);
          }
        });

        this.imagePreviews = [];
        this.imagePreviews = imagesPreviewTemp;
        if (div != null)
          div.remove();
        if (this.filesToUpload.length <= 0)
          this.CloseDropUpload();
      }
    }
  }

  DecryptContent(encryptedContent: string, encryptionKey2: string, iv2: string): string {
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

  goBack(): void {
    this.audioService.playClickAudio();
    this.router.navigate(['cooperator/cooperator-available-orders']);
  }

  readonly dialog = inject(MatDialog);
}
