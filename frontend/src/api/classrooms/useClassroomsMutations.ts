import { useMutation, useQueryClient } from '@tanstack/react-query';
import { alertSuccess } from '@shared';
import { classroomsApi } from './classrooms.api';
import { classroomsKeys } from './classrooms.keys';
import { TCreateClassroom, TUpdateClassroom } from './classrooms.types';
import { invalidateInfrastructureData } from '../invalidation';

export const useCreateClassroomMutation = () => {
	const { mutateAsync, isPending } = useMutation({
		mutationFn: (body: TCreateClassroom) =>
			classroomsApi.createClassroom(body),
		onSuccess: async res => {
			alertSuccess(res);
			await invalidateInfrastructureData();
		},
	});
	return { createClassroom: mutateAsync, isPendingCreate: isPending };
};

export const useUpdateClassroomMutation = () => {
	const queryClient = useQueryClient();
	const { mutateAsync, isPending } = useMutation({
		mutationFn: ({ id, body }: { id: string; body: TUpdateClassroom }) =>
			classroomsApi.updateClassroom({ id, body }),
		onSuccess: async (res, variables) => {
			alertSuccess(res);
			await Promise.all([
				invalidateInfrastructureData(),
				queryClient.invalidateQueries({
					queryKey: classroomsKeys.detail(variables.id),
				}),
			]);
		},
	});
	return { updateClassroom: mutateAsync, isPendingUpdate: isPending };
};

export const useDeleteClassroomMutation = () => {
	const { mutateAsync, isPending } = useMutation({
		mutationFn: (id: string) => classroomsApi.deleteClassroom(id),
		onSuccess: async res => {
			alertSuccess(res);
			await invalidateInfrastructureData();
		},
	});
	return { deleteClassroom: mutateAsync, isPendingDelete: isPending };
};
