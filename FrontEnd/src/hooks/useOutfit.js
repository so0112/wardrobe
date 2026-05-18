import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getOutfits, createOutfit, deleteOutfit } from '../api/outfitApi';

export function useOutfits() {
  return useQuery({ queryKey: ['outfits'], queryFn: getOutfits });
}

export function useCreateOutfit() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createOutfit,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['outfits'] }),
  });
}

export function useDeleteOutfit() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteOutfit,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['outfits'] }),
  });
}
