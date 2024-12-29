export interface DocumentDto
{
  id: number,
  documentName: string,
  documentType: string,
  content: string,
  createdDate: string,
  userID: string,
  status: boolean,
}

export class DocumentEditDto
{
  documentName: string = '';
  documentType: string= '';
  createdDate: string='';
  status: boolean=false;
}
