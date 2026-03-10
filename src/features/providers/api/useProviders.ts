import { useQuery } from "@tanstack/react-query";
import { getProviders, getCategories } from "./getProviders";

export const useProviders = () =>
  useQuery({
    queryKey: ["providers"],
    queryFn: getProviders,
  });

export const useCategories = () =>
  useQuery({
    queryKey: ["provider-categories"],
    queryFn: getCategories,
  });

