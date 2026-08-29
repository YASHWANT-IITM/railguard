import type {
  TrainService,
  MenuProfile,
  MenuOption,
  MenuSection,
  MenuSet,
  FoodItem,
  TrainDetailWithMeals,
  BillCheckItem,
  FoodItemWithPrice,
} from "../types/menu";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

async function request<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`);

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  return response.json();
}

export const api = {
  testDatabase: () => request<{ database: string; result: number }>("/test-database"),

  getTrainServices: () => request<TrainService[]>("/menu/train-services"),
  getProfiles: (trainServiceId: number) =>
    request<MenuProfile[]>(`/menu/train-services/${trainServiceId}/profiles`),
  getOptions: (profileId: number) =>
    request<MenuOption[]>(`/menu/profiles/${profileId}/options`),
  getSections: (optionId: number) =>
    request<MenuSection[]>(`/menu/options/${optionId}/sections`),
  getSets: (sectionId: number) =>
    request<MenuSet[]>(`/menu/sections/${sectionId}/sets`),
  getItems: (setId: number) => request<FoodItem[]>(`/menu/sets/${setId}/items`),
  getProfileItems: (profileId: number) =>
    request<FoodItemWithPrice[]>(`/menu/profiles/${profileId}/items`),

  getAllTrainsWithMeals: () =>
    request<TrainDetailWithMeals[]>("/menu/train-services-with-details"),
  getBillCheckItems: () =>
    request<BillCheckItem[]>("/menu/bill-check-items"),
};
