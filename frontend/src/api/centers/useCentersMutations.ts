import { useMutation, useQueryClient } from '@tanstack/react-query';
import { centersApi } from './centers.api';
import { centersKeys } from './centers.keys';
import { invalidateInfrastructureData } from '../invalidation';

export const useCreateCenterMutation = () => {
	return useMutation({
		mutationFn: (data: { name: string }) => centersApi.createCenter(data),
		onSuccess: async () => {
			await invalidateInfrastructureData();
		},
	});
};

export const useUpdateCenterMutation = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: ({ id, data }: { id: string; data: { name: string } }) =>
			centersApi.updateCenter(id, data),
		onSuccess: async (_, variables) => {
			await Promise.all([
				invalidateInfrastructureData(),
				queryClient.invalidateQueries({
					queryKey: centersKeys.detail(variables.id),
				}),
			]);
		},
	});
};

export const useDeleteCenterMutation = () => {
	return useMutation({
		mutationFn: (id: string) => centersApi.deleteCenter(id),
		onSuccess: async () => {
			await invalidateInfrastructureData();
		},
	});
};
