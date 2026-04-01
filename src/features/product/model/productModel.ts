export interface ProductModel {
  id: number;
  name: string;
  image: string;
  price: string;
  originalPrice?: string;
  isDiscount: boolean;
  isPreorder: boolean;
  stock: number;
}
