import { ProductModel } from "../model/productModel";

export const mapProduct = (item: any): ProductModel => ({
  id: item.id,
  name: item.name,
  image: item.image_url,
  price: item.final_price_formatted,
  originalPrice: item.diskon > 0 ? item.price_formatted : undefined,
  isDiscount: item.diskon > 0,
  isPreorder: item.preorder,
  stock: item.sisastok,
});
