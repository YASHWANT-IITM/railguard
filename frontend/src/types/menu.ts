export interface TrainService {
  id: number;
  service_group: string;
  service_name: string;
  train_number: string | null;
}

export interface MenuProfile {
  id: number;
  train_service_id: number;
  menu_name: string;
  class_name: string | null;
  is_late_running: boolean;
}

export interface MenuOption {
  id: number;
  menu_profile_id: number;
  option_name: string;
  option_type: string;
}

export interface MenuSection {
  id: number;
  menu_option_id: number;
  section_name: string;
  display_order: number;
}

export interface MenuSet {
  id: number;
  menu_section_id: number;
  set_number: number;
  set_name: string;
}

export interface FoodItem {
  id: number;
  name: string;
  category: string;
  description: string | null;
  is_vegetarian: boolean | null;
}

export interface StopInfo {
  station: string;
  arrival: string;
  delivery_window: string;
  status: "Departed" | "Available" | "Next" | "Closed" | string;
}

export interface FoodItemWithPrice {
  id: number;
  name: string;
  category: string;
  description: string | null;
  is_vegetarian: boolean | null;
  in_train_price: number;
  at_station_price: number;
  rating: number;
  prep_time: string;
}

export interface TrainDetailWithMeals {
  id: number;
  number: string;
  name: string;
  service_group: string;
  route: string;
  pnr: string;
  coach: string;
  seat: string;
  eta: string;
  delay: string;
  stops: StopInfo[];
  profiles: MenuProfile[];
  meals: FoodItemWithPrice[];
}

export interface BillCheckItem {
  id: number;
  train_name: string;
  meal_name: string;
  category: string;
  official_price: number;
  at_station_price: number;
  is_vegetarian: boolean | null;
}
