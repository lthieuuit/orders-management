import type { ProductInterface } from "./products.type";

export interface OrderItemInterface {
  product: ProductInterface;
  quantity: number;
}
