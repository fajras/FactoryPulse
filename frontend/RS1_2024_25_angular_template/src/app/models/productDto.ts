export interface Product
{
  productID: number,
  materialID: number,
  productName: string,
  productDescription: string,
  productImages: string,
  unitPrice: number,
  process:string,
  category: string,
  machineID: number,
  ArrayIndex: number,
 // facilityID: number, TODO: Dodati Facility u bazu
}
