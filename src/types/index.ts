export type UserRole = 'admin' | 'restaurant_admin' | 'staff' | 'customer';

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  role: UserRole;
  created_at: string;
}

export interface Restaurant {
  id: string;
  owner_id: string;
  name: string;
  slug: string;
  logo_url: string | null;
  address: string | null;
  settings: Record<string, any>;
  created_at: string;
}

export interface Category {
  id: string;
  restaurant_id: string;
  name: string;
  order_index: number;
}

export interface MenuItem {
  id: string;
  category_id: string;
  restaurant_id: string;
  name: string;
  description: string | null;
  price: number;
  image_url: string | null;
  model_3d_url: string | null;
  is_available: boolean;
  created_at: string;
}

export interface RestaurantTable {
  id: string;
  restaurant_id: string;
  table_number: string;
  qr_code_url: string | null;
}

export interface Order {
  id: string;
  restaurant_id: string;
  table_id: string;
  customer_id: string | null;
  items: OrderItem[];
  total_amount: number;
  status: 'pending' | 'preparing' | 'served' | 'paid' | 'cancelled';
  created_at: string;
}

export interface OrderItem {
  menu_item_id: string;
  quantity: number;
  price: number;
}
