import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Disease, DiseaseResult } from '../backend';

export function useGetAllDiseases() {
  const { actor, isFetching } = useActor();

  return useQuery<Disease[]>({
    queryKey: ['diseases'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllDiseases();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetDisease(id: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Disease>({
    queryKey: ['disease', id],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.getDisease(id);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useIdentifyDisease() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation<DiseaseResult, Error, string>({
    mutationFn: async (imagePath: string) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.identifyDisease(imagePath);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['diseases'] });
    },
  });
}
