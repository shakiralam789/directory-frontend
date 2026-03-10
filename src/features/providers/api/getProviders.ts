import { providers, categories } from "@/lib/mock-data";
import type { Provider, Category } from "@/lib/types";

export const getProviders = async (): Promise<Provider[]> => {
  // Mock async API
  return providers;
};

export const getCategories = async (): Promise<Category[]> => {
  return categories;
};

