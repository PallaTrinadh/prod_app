import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "./api";

export const useCreateProduct = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (product) => (await api.post("/products/", product)).data,
    onSuccess: () => qc.invalidateQueries(["products"]),
  });
};

export const useUpdateProduct = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, product }) =>
      (await api.put(`/products/${id}`, product)).data,
    onSuccess: () => qc.invalidateQueries(["products"]),
  });
};

export const useDeleteProduct = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => (await api.delete(`/products/${id}`)).data,
    onSuccess: () => qc.invalidateQueries(["products"]),
  });
};
