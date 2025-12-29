
export enum Role {
  CUSTOMER = 'CUSTOMER',
  STAFF = 'STAFF',
  ADMIN = 'ADMIN'
}

export enum OrderStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  PREPARING = 'PREPARING',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

export enum ContactMethod {
  PHONE = 'Điện thoại',
  TELEGRAM = 'Telegram',
  FACEBOOK = 'Facebook',
  WECHAT = 'WeChat'
}

export interface Topping {
  id: string;
  name: string;
  price: number; // Price in USD
}

export interface Category {
  id: string;
  name: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number; // Price in USD
  image: string;
  category: string;
  isAvailable: boolean;
  toppings?: Topping[];
}

export interface CartItem extends Product {
  cartId: string;
  quantity: number;
  selectedToppings: Topping[];
  note?: string;
}

export interface ContactLink {
  id: string;
  platform: string; // Facebook, Zalo, etc.
  label: string;
  value: string; // The URL or Phone number
  isActive: boolean;
}

export interface SystemConfig {
  storeName: string;
  storeAddress: string;
  storePhone: string;
  telegramUsername: string; // For Customer Support Link
  telegramBotToken?: string; // New: For API Sending
  telegramChatId?: string;   // New: Group ID to receive alerts
  exchangeRateKHR: number;
  exchangeRateVND: number;
  bannerUrl: string;
  notificationText: string;
  kitchenNotificationText: string;
  contactLinks: ContactLink[];
}

export interface Order {
  id: string;
  items: CartItem[];
  totalAmount: number; // Total in USD
  status: OrderStatus;
  createdAt: number;
  customerName?: string;
  contactMethod: ContactMethod;
  contactValue: string;
  deliveryAddress?: string;
  tableNumber?: string;
  cancelReason?: string;
}

export interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  topSelling: string;
}
