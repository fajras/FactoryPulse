import {Component, ElementRef, HostListener, OnInit} from '@angular/core';
import { Router } from '@angular/router';
import { DocumentService} from '../../../endpoints/document-endpoints/document.service';
import { DocumentDto} from '../../../models/documentDto';
import {ThemeService} from '../../../services/theme.service';
import {delay} from 'rxjs';
import {User} from '../../../models/user.model';
import {AuthService} from '../../../services/auth-services/auth.service';

@Component({
  selector: 'app-document-management',
  templateUrl: './document-management.component.html',
  styleUrls: ['./document-management.component.css']
})
export class DocumentManagementComponent implements OnInit
{
  //Varijable za manage filova --->
  fileContent: ArrayBuffer | null = null; // Pretvara fajl u ARRAY BUFFER (NIZ BYTES)
  fileContentResponse:string=''; // ZA POTREBE TEST-A
  fileuploded:boolean = false;
  filesToUpload:any;
  isUploading:boolean = false;
  searchQuery: string='';
  documentToDownload: DocumentDto[] | null = null;
  typeOfFile: string='';
  //<-------

  //LoginVar
  user?: User;

  //TABLE VARS / FILTERS ------>
  isDarkMode: boolean = false;
  documents:any;
  filteredDocuments: DocumentDto[] = [];
  suggestedDocument: string[] = [];
  selectedSuggestionIndex: number = -1;
  //<--------

  //Paggin variabls
  pageNumber: number=1;
  pageSize: number=10;
  totalPages: number=0;
  totalItems: number=0;
  pages :number[]=[];

  //DragAndDropVars
  dragActivated:boolean = false;

  constructor(private router: Router,
              private documentService: DocumentService,
              public themeService: ThemeService,
              private authService: AuthService,) {}

  ngOnInit()
  {
    //Handle darkMode
    this.themeService.darkMode$.subscribe((mode) => {
      this.isDarkMode = mode;
    });
    this.getDocuments();
    this.setEventLis();

    //Handle user-a
    this.authService.user().subscribe({
      next: (response) => {
        this.user = response;
      },
    });
    this.user = this.authService.getuser();
  }

  //Handlovanje upload filova
  uploadFile() {
    if(this.filesToUpload.length > 0) {
      this.isUploading=true;
      this.fileuploded=false;
      this.filesToUpload.forEach((f: DocumentDto)  => {
        this.documentService.createDocument(f).subscribe({
          next: (response: DocumentDto) => {
            console.log('Document created:', response);
            this.fileContentResponse = response.content;
            this.isUploading=false;
            window.location.reload();
          },
          error: (error: any) => {
            console.error('Error creating Document:', error);
          }
        });
      })
    }
    this.getDocuments();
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

//skidanje fila
  downloadWordProccesingFile(content: ArrayBuffer, filename: string): void
  {
    if (filename.endsWith('.docx'))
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
    if (filename.endsWith('.pdf'))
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
    if (filename.endsWith('.xlsx'))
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
    if (filename.endsWith('.jpg') || filename.endsWith('.jpeg') || filename.endsWith('.png'))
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

  //Getovanje fajlova iz baze podataka
  getDocuments(filter:string | null= "ALL") : void
  {
    this.documentService.getDocuments(this.pageNumber,this.pageSize).subscribe(
      {
        next: (response:any) =>
        {
          this.documents=response.documents;
          this.filteredDocuments=this.documents;
          this.totalItems=response.totalDocuments;
          if(this.totalItems % 10 ==  0)
            this.totalPages=this.totalItems/10;
          else
            this.totalPages=this.totalItems/10+1;
          this.pages=Array.from({length: this.totalPages}, (_,i)=>i+1);
        }
      }
    );
  }

  //ManuelnoUplodovanjeFajlova
  manualfileUpload() {
    document.getElementById('fileInput')?.addEventListener('change', (event: Event) => {
      const input = event.target as HTMLInputElement;
      const fileList = document.getElementById('fileList')!;
      let filesArrayTemp:Array<DocumentDto>=new Array<DocumentDto>();
      fileList.innerHTML = '';
      this.fileContent=null;
      let base64Content:string='';

      if (input.files?.length) {
        this.isUploading=true;
        this.fileuploded=false;
        Array.from(input.files).forEach((file) => {
          const li = document.createElement('li');
          li.id="list";
          li.textContent = file.name;
          fileList.appendChild(li);
          ////////Logika punjenja niza za fajlove///////
          const fileName = file.name;

          // File reader to read file as ArrayBuffer
          const reader = new FileReader();
          reader.onload = (e: any) => {
            this.fileContent = e.target.result;
            base64Content = this.arrayBufferToBase64(this.fileContent);
            const date=new Date();

            const fileForArray: DocumentDto = {
              id: 0,
              documentName: fileName,
              documentType: this.typeOfFile, // TODO:Napraviti dropdown meni za izbor tipa fajla
              userID: this.user ? this.user.id : '0',
              status: true,
              createdDate: date.toISOString(), // TODO: Napraviti Format datuma
              content: base64Content // Send Base64 string to backend
            };

            filesArrayTemp.push(fileForArray);
          };
          reader.readAsArrayBuffer(file); // Read the file as ArrayBuffer
          //////////////////////////////////////////////////////
        });
        this.filesToUpload=filesArrayTemp;
      } else {
        fileList.innerHTML = '<li>Nije izabran fajl</li>';
      }
      setTimeout(() => {
        this.isUploading=false;
        this.fileuploded=true;
      }, 5000);
    });
  }

  ///DRAGANDDROP
  setEventLis()
  {
    let mainDiv = document.getElementById('main-container');

    if(mainDiv !=null) {
      mainDiv.addEventListener('dragover', (event: Event) => {
        event.preventDefault();
        this.dragActivated = true;
        this.manualfileUpload();
      });
    }
  }

  closeDropUpload()
  {
    this.dragActivated = false;
  }

  filterDocuments(): void {
    const query = this.searchQuery.toLowerCase();
    this.filteredDocuments = this.documents.filter((doc : DocumentDto) =>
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

    if (
      !target.closest('.search-container')
    ) {
      this.suggestedDocument = [];
      this.selectedSuggestionIndex = -1;
    }
  }

  onLogout(): void {
    this.authService.logout();
    this.router.navigateByUrl('/');
  }

  DownloadSelectedFile(documentname: string): void
  {
    this.documentToDownload= this.documents.filter((document:DocumentDto) =>
      document.documentName.toLowerCase().includes(documentname.toLowerCase()));

      if(this.documentToDownload !=null)
        this.downloadWordProccesingFile(this.base64ToArrayBuffer(this.documentToDownload[0].content),this.documentToDownload[0].documentName);
  }

  loadPage(event:Event)
  {
    console.log((event.target as HTMLSelectElement).value);
    this.pageNumber= parseInt(((event.target as HTMLSelectElement).value),10);
    this.getDocuments();
  }

  OnFileType(event:Event)
  {
    this.typeOfFile = (event.target as HTMLSelectElement).value;
    this.filesToUpload.forEach((file:DocumentDto) =>
    {
      file.documentType=this.typeOfFile;
    })

  }

  DeleteDocument(documentname:string)
  {
    let document: DocumentDto[] = this.documentToDownload= this.documents.filter((document:DocumentDto) =>
      document.documentName.toLowerCase().includes(documentname.toLowerCase()));

    this.documentService.deleteDocument(document[0].id).subscribe(
      {
        next: (response: any) =>
        {
          console.log("Document Deleted:",response);
          window.location.reload();
        },
        error: (err) =>
        {
          console.error(err);
          window.location.reload();
        }
      }
    )
  }
}
