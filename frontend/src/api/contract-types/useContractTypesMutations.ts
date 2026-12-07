import { queryClient } from '@config/lib';
import { useMutation } from '@tanstack/react-query';
import { alertSuccess } from '@shared/utils';
import { contractTypesApi, contractTypesKeys } from '.';
import { invalidateUsersData } from '../invalidation';

export const useCreateContractType = () =>
	useMutation({
		mutationFn: (body: { name: string }) =>
			contractTypesApi.createContractType(body),
		onSuccess: async res => {
			alertSuccess(res);
			await Promise.all([
				queryClient.invalidateQueries({
					queryKey: contractTypesKeys.all,
				}),
				invalidateUsersData(),
			]);
		},
	});

export const useUpdateContractType = () => {
	const { mutateAsync, isPending } = useMutation({
		mutationFn: ({ id, body }: { id: string; body: { name: string } }) =>
			contractTypesApi.updateContractType({ id, body }),
		onSuccess: async res => {
			alertSuccess(res);
			await Promise.all([
				queryClient.invalidateQueries({
					queryKey: contractTypesKeys.all,
				}),
				invalidateUsersData(),
			]);
		},
	});

	return { updateContractType: mutateAsync, isPendingUpdate: isPending };
};

export const useDeleteContractType = () => {
	const { mutateAsync, isPending } = useMutation({
		mutationFn: (id: string) => contractTypesApi.deleteContractType(id),
		onSuccess: async res => {
			alertSuccess(res);
			await Promise.all([
				queryClient.invalidateQueries({
					queryKey: contractTypesKeys.all,
				}),
				invalidateUsersData(),
			]);
		},
	});

	return { deleteContractType: mutateAsync, isPendingDelete: isPending };
};
