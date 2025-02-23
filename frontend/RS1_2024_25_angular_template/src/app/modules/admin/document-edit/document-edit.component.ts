import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { DocumentService } from '../../../endpoints/document-endpoints/document.service';
import {DocumentDto, DocumentEditDto} from '../../../models/documentDto';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { noWhitespaceValidator } from '../../public/register-user/register-user.component';

@Component({
    selector: 'app-document-edit',
    templateUrl: './document-edit.component.html',
    styleUrls: ['./document-edit.component.css'],
    standalone: false
})
export class DocumentEditComponent implements OnInit {
  documentForm!: FormGroup;
  document: DocumentEditDto = new DocumentEditDto();
  selectedDocument: DocumentDto | null = null;
  documentExtension:string ='';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private toastr: ToastrService,
    private documentService: DocumentService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];

    // Initialize form group
    this.documentForm = this.fb.group({
      documentName: ['', [Validators.required, noWhitespaceValidator]],
      documentType: ['', [Validators.required]],
      documentStatus: [null, [Validators.required]],
    });

    // Load document data
    this.loadDocumentData(id);
  }

  loadDocumentData(id: number): void {
    this.documentService.getDocument(id).subscribe({
      next: (data: DocumentDto) => {
        console.log('Document data loaded:', data);
        this.document = data;
        this.selectedDocument=data;

        if(data.documentName.endsWith('.jpg'))
        {
          this.documentExtension='.jpg';
        }
        else if(data.documentName.endsWith('.png'))
        {
          this.documentExtension='.png'
        }
        else if(data.documentName.endsWith('.jpeg'))
        {
          this.documentExtension='.jpeg';
        }
        else if(data.documentName.endsWith('.pdf'))
        {
          this.documentExtension='.pdf';
        }
        else if(data.documentName.endsWith('.docx'))
        {
          this.documentExtension='.docx';
        }
        else if(data.documentName.endsWith('.xlsx'))
        {
          this.documentExtension='.xlsx';
        }
        // Populate form with fetched data
        this.documentForm.patchValue({
          documentName: data.documentName.replace(this.documentExtension,''),
          documentType: data.documentType,
          documentStatus: data.status
        });

      },
      error: (err: any) => {
        console.error('Failed to load document data:', err);
        this.toastr.error('Failed to load document data.', 'Error'); // Error notification
        this.router.navigate(['admin/document-management']);
      }
    });
  }

  saveChanges(): void {
    if (this.documentForm.invalid) {
      this.toastr.error('Please fill all required fields.', 'Validation Error');
      return;
    }

    const id = this.route.snapshot.params['id'];
    const formDocument: DocumentEditDto = this.documentForm.value;
    const date = new Date();
    if (this.selectedDocument != null) {
      const newDocument: DocumentDto =
        {
          id: this.selectedDocument.id,
          documentType: this.document.documentType,
          documentName: (this.document.documentName + this.documentExtension),
          status: this.document.status,
          content: this.selectedDocument.content,
          userID: this.selectedDocument.userID,
          createdDate: date.toISOString(),
          role: this.selectedDocument.role,
          userName: this.selectedDocument.userName
        };

      this.documentService.updateDocument(id, newDocument).subscribe({
           next: () => {
             console.log(newDocument);
            this.toastr.success('Document updated successfully!', 'Success');
             setTimeout(() => this.router.navigate(['admin/document-management']), 1500);
           },
            error: (err: any) => {
             console.error('Failed to save changes:', err);
              this.toastr.error('Failed to save changes.', 'Error');
           }
           });
      }
    }

  goBack(): void {
    this.router.navigate(['admin/document-management']);
  }
}
