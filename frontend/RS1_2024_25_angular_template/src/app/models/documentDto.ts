export interface DocumentDto
{
  ID: number,
  DocumentID : string,
  DocumentType : string,
  Content : string | null,
  UserID : number,
  CooperatorID : number,
  Status : boolean
  CreatedDate: string
}
