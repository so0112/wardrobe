import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { wardrobeApi } from '../api/wardrobeApi';

export const WARDROBE_KEYS = {
  all: ['wardrobe'],
  filtered: (category) => ['wardrobe', category ?? 'all'],
};

export function useWardrobeItems(category) {
  return useQuery({
    queryKey: WARDROBE_KEYS.filtered(category),
    queryFn: () => wardrobeApi.getItems(category),
  });
}

export function useAddItem() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: wardrobeApi.addItem,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: WARDROBE_KEYS.all }),
  });
}

export function useUpdateItem() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => wardrobeApi.updateItem(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: WARDROBE_KEYS.all }),
  });
}

export function useDeleteItem() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: wardrobeApi.deleteItem,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: WARDROBE_KEYS.all }),
  });
}
