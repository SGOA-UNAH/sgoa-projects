import { queryClient } from '@config/lib';
import { useMutation } from '@tanstack/react-query';
import { alertSuccess } from '@shared/utils';
import { shiftsApi, shiftsKeys } from '.';
import { invalidateUsersData } from '../invalidation';

export const useCreateShift = () =>
	useMutation({
		mutationFn: (body: { name: string }) => shiftsApi.createShift(body),
		onSuccess: async res => {
			alertSuccess(res);
			await Promise.all([
				queryClient.invalidateQueries({ queryKey: shiftsKeys.all }),
				invalidateUsersData(),
			]);
		},
	});

export const useUpdateShift = () => {
	const { mutateAsync, isPending } = useMutation({
		mutationFn: ({ id, body }: { id: string; body: { name: string } }) =>
			shiftsApi.updateShift({ id, body }),
		onSuccess: async res => {
			alertSuccess(res);
			await Promise.all([
				queryClient.invalidateQueries({ queryKey: shiftsKeys.all }),
				invalidateUsersData(),
			]);
		},
	});

	return { updateShift: mutateAsync, isPendingUpdate: isPending };
};

export const useDeleteShift = () => {
	const { mutateAsync, isPending } = useMutation({
		mutationFn: (id: string) => shiftsApi.deleteShift(id),
		onSuccess: async res => {
			alertSuccess(res);
			await Promise.all([
				queryClient.invalidateQueries({ queryKey: shiftsKeys.all }),
				invalidateUsersData(),
			]);
		},
	});

	return { deleteShift: mutateAsync, isPendingDelete: isPending };
};
