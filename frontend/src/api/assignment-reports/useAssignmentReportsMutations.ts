import { useMutation } from '@tanstack/react-query';
import {
	ICreateAcademicAssignmentArrayParams,
	ICreateAcademicAssignmentParams,
	IViewAcademicAssignmentParams,
} from './assignment-reports.interfaces';
import { alertSuccess } from '@shared';
import { academicAssignmentReportsApi } from './assignment-reports.api';
import { invalidateAcademicData } from '../invalidation';

export const useCreateAcademicAssignmentMutation = () => {
	return useMutation({
		mutationFn: ({
			centerDepartmentId,
			formData,
		}: ICreateAcademicAssignmentParams) =>
			academicAssignmentReportsApi.createAcademicAssignment(
				centerDepartmentId,
				formData
			),
		onSuccess: async res => {
			alertSuccess(res);
			await invalidateAcademicData();
		},
	});
};

export const useCreateAcademicAssignmentArrayMutation = () => {
	return useMutation({
		mutationFn: ({
			centerDepartmentId,
			assignments,
		}: ICreateAcademicAssignmentArrayParams) =>
			academicAssignmentReportsApi.createAcademicAssignmentArray(
				centerDepartmentId,
				assignments
			),
		onSuccess: async res => {
			alertSuccess(res);
			await invalidateAcademicData();
		},
	});
};

export const useViewAcademicAssignmentMutation = () => {
	return useMutation({
		mutationFn: ({
			centerDepartmentId,
			formData,
		}: IViewAcademicAssignmentParams) =>
			academicAssignmentReportsApi.getAcademicAssignmentArray(
				centerDepartmentId,
				formData
			),
		onSuccess: alertSuccess,
	});
};
