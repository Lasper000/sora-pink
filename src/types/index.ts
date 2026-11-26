// ============================================================================
// SORA PINK - DATA TYPES & INTERFACES
// ============================================================================

export type UserRole = 'customer' | 'admin';

export interface Profile {
  id: string;
  full_name: string;
  avatar_url?: string;
  phone?: string;
  address?: string;
  role: UserRole;
  created_at?: string;
  updated_at?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image_url: string;
  created_at?: string;
}

export type SkinType = 'ผิวมัน' | 'ผิวแห้ง' | 'ผิวผสม' | 'ผิวแพ้ง่าย' | 'ทุกสภาพผิว';
export type SkinConcern = 'สิว' | 'ความกระจ่างใส' | 'ริ้วรอย' | 'ความชุ่มชื้น' | 'กระชับรูขุมขน';

export interface Product {
  id: string;
  category_id: string;
  name: string;
  description: string;
  ingredients: string;
  how_to_use: string;
  skin_types: string[];
  skin_concerns: string[];
  price: number;
  discount_price?: number | null;
  stock_quantity: number;
  images: string[];
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
  category?: Category;
  rating?: number;
  review_count?: number;
}

export interface CartItem {
  id: string;
  user_id?: string;
  product_id: string;
  quantity: number;
  product: Product;
  selectedShade?: string;
  bundleDiscountPercent?: number;
  bundleLabel?: string;
}

export interface SavedAddress {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  address: string;
  province: string;
  postalCode: string;
  note?: string;
  isDefault?: boolean;
}

export type PaymentMethod = 'promptpay' | 'credit_card' | 'cod' | 'bank_transfer';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';
export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface ShippingAddress {
  fullName: string;
  phone: string;
  address: string;
  province: string;
  postalCode: string;
  note?: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  price_at_purchase: number;
  selected_shade?: string;
  product?: Product;
}

export interface Order {
  id: string;
  user_id?: string;
  total_amount: number;
  discount_amount: number;
  shipping_fee: number;
  shipping_address: ShippingAddress;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  order_status: OrderStatus;
  tracking_number?: string | null;
  slip_url?: string | null;
  admin_verified?: boolean;
  verified_at?: string | null;
  created_at: string;
  updated_at?: string;
  items?: OrderItem[];
}

export interface Review {
  id: string;
  product_id: string;
  user_id: string;
  rating: number;
  comment: string;
  created_at: string;
  user_name?: string;
  user_avatar?: string;
  images?: string[];
  verified_buyer?: boolean;
}

export interface AdminNotificationConfig {
  enabled: boolean;
  telegramBotToken: string;
  telegramChatId: string;
  webhookUrl: string;
}

export interface WishlistItem {
  id: string;
  user_id: string;
  product_id: string;
  created_at: string;
  product?: Product;
}

export interface PromoCode {
  code: string;
  discountPercent?: number;
  discountAmount?: number;
  minSpend?: number;
  freeShipping?: boolean;
  description: string;
  expiresAt?: string | null;
  maxUses?: number | null;
  usedCount?: number;
  onePerUser?: boolean;
  isActive?: boolean;
  /** Restricts promo visibility/validity to an active seasonal festival id unless overridden by admin */
  festivalId?: string;
  /** Glow Points required to unlock/redeem this reward voucher */
  pointsCost?: number;
}

export interface PointRedemptionRecord {
  id: string;
  userId: string;
  code: string;
  title: string;
  pointsSpent: number;
  redeemedAt: string;
}

export interface FilterState {
  searchQuery: string;
  categoryId: string;
  priceRange: [number, number];
  skinTypes: string[];
  skinConcerns: string[];
  minRating: number;
  sortBy: 'featured' | 'price_asc' | 'price_desc' | 'rating' | 'newest';
}
