export interface Product
{
  productID: number,
  materialID: number,
  materialName: string | null,
  productName: string,
  productDescription: string,
  productImages: string[],
  unitPrice: number,
  process:string,
  category: string,
  machineID: number,
  machineName: string | null,
  facilityID: number
}

export interface ProductGetAll
{
  productID: number,
  productName: string,
  unitPrice: number
}
