export interface DocumentDto
{
  id: number,
  documentName: string,
  documentType: string,
  content: string,
  createdDate: string,
  userID: string,
  status: boolean,
  role:string,
  userName: string,
}

export class DocumentEditDto
{
  documentName: string = '';
  documentType: string= '';
  createdDate: string='';
  status: boolean=false;
}
