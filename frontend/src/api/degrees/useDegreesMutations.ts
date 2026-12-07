import { useMutation } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { alertSuccess, IResponse } from '@shared';
import {
	TCreateDegreeName,
	TPostgrad,
	TUndergrad,
	TUpdateDegreeName,
} from './degrees.types';
import { degreesApi } from './degrees.api';
import { queryClient } from '@config';
import { postgradKeys, undergradKeys } from './degrees.keys';
import { invalidateUsersData } from '../invalidation';

type MutationBody<T> = { body: T };

type ActionFn<T> = (
	args: MutationBody<T>
) => Promise<AxiosResponse<IResponse<unknown>>>;

const actions = {
	undergrad: {
		add: ({ body }: { body: TUndergrad }) =>
			degreesApi.addTeacherUndergrad({ body }),
		delete: ({ body }: { body: TUndergrad }) =>
			degreesApi.deleteTeacherUndergrad({ body }),
	},
	postgrad: {
		add: ({ body }: { body: TPostgrad }) =>
			degreesApi.addTeacherPostgrad({ body }),
		delete: ({ body }: { body: TPostgrad }) =>
			degreesApi.deleteTeacherPostgrad({ body }),
	},
};

export const useManageTeacherDegrees = <
	TBody,
	T extends keyof typeof actions,
	K extends keyof (typeof actions)[T],
>(
	userId: string,
	degree: T,
	action: K
) => {
	const { mutateAsync, isPending } = useMutation<
		AxiosResponse<IResponse<unknown>>,
		Error,
		MutationBody<TBody>
	>({
		mutationFn: (params: MutationBody<TBody>) =>
			(actions[degree][action] as ActionFn<TBody>)(params),
		onSuccess: async res => {
			alertSuccess(res);

			await Promise.all([
				invalidateUsersData(),
				queryClient.invalidateQueries({
					queryKey: ['teacher', 'detail', userId],
				}),
			]);
		},
	});

	return {
		executeAction: mutateAsync,
		isPending,
	};
};

// ───── Pregrados CRUD ─────

export const useCreateUndergrad = () =>
	useMutation({
		mutationFn: (body: TCreateDegreeName) =>
			degreesApi.createUndergrad(body),
		onSuccess: async res => {
			alertSuccess(res);
			await Promise.all([
				queryClient.invalidateQueries({
					queryKey: undergradKeys.all,
				}),
				invalidateUsersData(),
			]);
		},
	});

export const useUpdateUndergrad = (undergradId: string) => {
	const { mutateAsync, isPending } = useMutation({
		mutationFn: ({ id, body }: { id: string; body: TUpdateDegreeName }) =>
			degreesApi.updateUndergrad({ id, body }),
		onSuccess: async res => {
			alertSuccess(res);
			await Promise.all([
				queryClient.invalidateQueries({ queryKey: undergradKeys.all }),
				queryClient.invalidateQueries({
					queryKey: undergradKeys.detail(undergradId),
				}),
				invalidateUsersData(),
			]);
		},
	});
	return { updateUndergrad: mutateAsync, isPendingUpdate: isPending };
};

export const useDeleteUndergrad = (undergradId: string) => {
	const { mutateAsync, isPending } = useMutation({
		mutationFn: (id: string) => degreesApi.deleteUndergrad(id),
		onSuccess: async res => {
			alertSuccess(res);
			await Promise.all([
				queryClient.invalidateQueries({ queryKey: undergradKeys.all }),
				queryClient.invalidateQueries({
					queryKey: undergradKeys.detail(undergradId),
				}),
				invalidateUsersData(),
			]);
		},
	});
	return { deleteUndergrad: mutateAsync, isPendingDelete: isPending };
};

// ───── Posgrados CRUD ─────

export const useCreatePostgrad = () =>
	useMutation({
		mutationFn: (body: TCreateDegreeName) =>
			degreesApi.createPostgrad(body),
		onSuccess: async res => {
			alertSuccess(res);
			await Promise.all([
				queryClient.invalidateQueries({ queryKey: postgradKeys.all }),
				invalidateUsersData(),
			]);
		},
	});

export const useUpdatePostgrad = (postgradId: string) => {
	const { mutateAsync, isPending } = useMutation({
		mutationFn: ({ id, body }: { id: string; body: TUpdateDegreeName }) =>
			degreesApi.updatePostgrad({ id, body }),
		onSuccess: async res => {
			alertSuccess(res);
			await Promise.all([
				queryClient.invalidateQueries({ queryKey: postgradKeys.all }),
				queryClient.invalidateQueries({
					queryKey: postgradKeys.detail(postgradId),
				}),
				invalidateUsersData(),
			]);
		},
	});
	return { updatePostgrad: mutateAsync, isPendingUpdate: isPending };
};

export const useDeletePostgrad = (postgradId: string) => {
	const { mutateAsync, isPending } = useMutation({
		mutationFn: (id: string) => degreesApi.deletePostgrad(id),
		onSuccess: async res => {
			alertSuccess(res);
			await Promise.all([
				queryClient.invalidateQueries({ queryKey: postgradKeys.all }),
				queryClient.invalidateQueries({
					queryKey: postgradKeys.detail(postgradId),
				}),
				invalidateUsersData(),
			]);
		},
	});
	return { deletePostgrad: mutateAsync, isPendingDelete: isPending };
};
