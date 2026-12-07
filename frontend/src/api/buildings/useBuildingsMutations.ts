import { useMutation, useQueryClient } from '@tanstack/react-query';
import { buildingsApi } from './buildings.api';
import { buildingsKeys } from './buildings.keys';
import { TCreateBuilding, TUpdateBuilding } from './buildings.types';
import { invalidateInfrastructureData } from '../invalidation';

export const useCreateBuildingMutation = () => {
	return useMutation({
		mutationFn: (data: TCreateBuilding) =>
			buildingsApi.createBuilding(data),
		onSuccess: async () => {
			await invalidateInfrastructureData();
		},
	});
};

export const useUpdateBuildingMutation = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: ({ id, data }: { id: string; data: TUpdateBuilding }) =>
			buildingsApi.updateBuilding(id, data),
		onSuccess: async (_, variables) => {
			await Promise.all([
				invalidateInfrastructureData(),
				queryClient.invalidateQueries({
					queryKey: buildingsKeys.detail(variables.id),
				}),
			]);
		},
	});
};

export const useDeleteBuildingMutation = () => {
	return useMutation({
		mutationFn: (id: string) => buildingsApi.deleteBuilding(id),
		onSuccess: async () => {
			await invalidateInfrastructureData();
		},
	});
};
