import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
	TCreateAcademicPeriodDto,
	TUpdateAcademicPeriodDto,
} from './periods.types';
import { academicPeriodsApi } from './periods.api';
import { academicPeriodsKeys } from './periods.keys';
import { invalidatePeriodData } from '../invalidation';

export const useCreateAcademicPeriod = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (data: TCreateAcademicPeriodDto) =>
			academicPeriodsApi.createAcademicPeriod(data),
		onSuccess: async () => {
			await Promise.all([
				queryClient.invalidateQueries({
					queryKey: academicPeriodsKeys.all,
				}),
				invalidatePeriodData(),
			]);
		},
	});
};

export const useUpdateAcademicPeriod = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: ({
			id,
			data,
		}: {
			id: string;
			data: TUpdateAcademicPeriodDto;
		}) => academicPeriodsApi.updateAcademicPeriod(id, data),
		onSuccess: async (_, variables) => {
			await Promise.all([
				queryClient.invalidateQueries({
					queryKey: academicPeriodsKeys.all,
				}),
				queryClient.invalidateQueries({
					queryKey: academicPeriodsKeys.detail(variables.id),
				}),
				invalidatePeriodData(),
			]);
		},
	});
};

export const useDeleteAcademicPeriod = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (id: string) => academicPeriodsApi.deleteAcademicPeriod(id),
		onSuccess: async () => {
			await Promise.all([
				queryClient.invalidateQueries({
					queryKey: academicPeriodsKeys.all,
				}),
				invalidatePeriodData(),
			]);
		},
	});
};
