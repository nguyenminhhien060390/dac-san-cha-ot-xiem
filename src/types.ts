export type ProductCategory = 'all' | 'cha' | 'banh-trang' | 'combo';

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  unit: string;
  highlightTag: string;
  image: string;
  comboImages?: string[];
  tasteNotes: string;
  storageGuide: string;
  originNote: string;
}

export type SpiceLevel = 'Cay vừa' | 'Siêu cay';
export type DeliveryMethod = 'Giao hỏa tốc 2H nội thành' | 'Ship COD tỉnh';

export interface OrderPayload {
  customerName: string;
  phone: string;
  address: string;
  productName: string;
  variant: SpiceLevel;
  quantity: number;
  totalPrice: string;
  deliveryMethod: DeliveryMethod;
  note: string;
}
