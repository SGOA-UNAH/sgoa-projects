import { queryClient } from '@config/lib';
import { useMutation } from '@tanstack/react-query';
import { alertSuccess } from '@shared/utils';
import { TCreateFaculty, TUpdateFaculty } from '@features/admin';
import { facultiesApi, facultiesKeys } from '../../api';
import { invalidateStructureData } from '../invalidation';

export const useCreateFaculty = () =>
	useMutation({
		mutationFn: (body: TCreateFaculty) => facultiesApi.createFaculty(body),
		onSuccess: async res => {
			alertSuccess(res);
			await invalidateStructureData();
		},
	});

export const useUpdateFaculty = (facultyId: string) => {
	const action = facultiesApi.updateFaculty;

	const { mutateAsync, isPending } = useMutation({
		mutationFn: ({ id, body }: { id: string; body: TUpdateFaculty }) =>
			action({ id, body }),
		onSuccess: async res => {
			alertSuccess(res);

			await Promise.all([
				queryClient.invalidateQueries({
					queryKey: facultiesKeys.detail(facultyId),
				}),
				invalidateStructureData(),
			]);
		},
	});

	return { updateFaculty: mutateAsync, isPendingUpdate: isPending };
};

export const useDeleteFacultyMutation = (facultyId: string) => {
	const { mutateAsync, isPending } = useMutation({
		mutationFn: (id: string) => facultiesApi.deleteFaculty(id),
		onSuccess: async res => {
			alertSuccess(res);

			await Promise.all([
				queryClient.invalidateQueries({
					queryKey: facultiesKeys.detail(facultyId),
				}),
				invalidateStructureData(),
			]);
		},
	});

	return { deleteFaculty: mutateAsync, isPendingDelete: isPending };
};
