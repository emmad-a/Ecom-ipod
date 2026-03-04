export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  price: number;
  currency: string;
  description: string;
  images: string[];
  sizes?: string[];
  formats?: string[];
  inStock: boolean;
  displayOrder: number;
  floatSize: "sm" | "md" | "lg";
  floatOffset: { x: number; y: number };
  scrollSpeed: number;
  color: string; // placeholder color for product image
  video?: string; // optional video path for 360 rotation
}

export interface CartItem {
  product: Product;
  selectedSize?: string;
  selectedFormat?: string;
  quantity: number;
}

export type CartAction =
  | { type: "ADD_ITEM"; payload: { product: Product; size?: string; format?: string } }
  | { type: "REMOVE_ITEM"; payload: { productId: string; size?: string; format?: string } }
  | { type: "UPDATE_QUANTITY"; payload: { productId: string; size?: string; format?: string; quantity: number } }
  | { type: "CLEAR_CART" };

export interface CartState {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
}
