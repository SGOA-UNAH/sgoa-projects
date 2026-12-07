import { queryClient } from '@config/lib';
import { useMutation } from '@tanstack/react-query';
import { alertSuccess } from '@shared/utils';
import { TCreateDepartment, TUpdateDepartment } from '@features/admin';
import { departmentsApi, departmentsKeys } from '../../api';
import { invalidateStructureData } from '../invalidation';

const invalidateDepartment = (departmentId?: string) =>
	Promise.all([
		...(departmentId
			? [
					queryClient.invalidateQueries({
						queryKey: departmentsKeys.detail(departmentId),
					}),
				]
			: []),
		invalidateStructureData(),
	]);

export const useCreateDepartment = () =>
	useMutation({
		mutationFn: (body: TCreateDepartment) =>
			departmentsApi.createDepartment(body),
		onSuccess: async res => {
			alertSuccess(res);
			await invalidateDepartment();
		},
	});

export const useUpdateDepartment = (departmentId: string) => {
	const action = departmentsApi.updateDepartment;

	const { mutateAsync, isPending } = useMutation({
		mutationFn: ({ id, body }: { id: string; body: TUpdateDepartment }) =>
			action({ id, body }),
		onSuccess: async res => {
			alertSuccess(res);
			await invalidateDepartment(departmentId);
		},
	});

	return { updateDepartment: mutateAsync, isPendingUpdate: isPending };
};

export const useDeleteDepartmentMutation = (departmentId: string) => {
	const { mutateAsync, isPending } = useMutation({
		mutationFn: (id: string) => departmentsApi.deleteDepartment(id),
		onSuccess: async res => {
			alertSuccess(res);
			await invalidateDepartment(departmentId);
		},
	});

	return { deleteDepartment: mutateAsync, isPendingDelete: isPending };
};
