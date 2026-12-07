import { useMutation } from '@tanstack/react-query';
import { queryClient } from '@config/lib';
import {
	courseClassroomsApi,
	coursesApi,
	courseStadisticsApi,
} from './courses.api';
import { alertSuccess } from '@shared';
import {
	ICreateCourse,
	IUpdateCourse,
	IUpdateCourseClassroom,
} from './courses.interfaces';
import { TCourseStadisticOmit } from './courses.types';
import { academicAssignmentReportsKeys } from '../assignment-reports';
import { invalidateAcademicData } from '../invalidation';

// Actualiza una clase
export const useUpdateCourse = () =>
	useMutation({
		mutationFn: ({ id, data }: { id: string; data: IUpdateCourse }) =>
			coursesApi.updateCourse(id, data),
		onSuccess: async res => {
			await alertSuccess(res);
			await invalidateAcademicData();
		},
	});

// Crea una nueva clase
export const useCreateCourse = () =>
	useMutation({
		mutationFn: (data: ICreateCourse) => coursesApi.createCourse(data),
		onSuccess: async res => {
			await alertSuccess(res);
			await invalidateAcademicData();
		},
	});

// Eliminar una sección de clase
export const useDeleteCourseClassroom = () => {
	const { mutateAsync, isPending } = useMutation({
		mutationFn: (id: string) =>
			courseClassroomsApi.deleteCourseClassroom(id),
		onSuccess: async res => {
			try {
				await alertSuccess(res);
			} catch {
				// Ignore alert errors
			}

			await invalidateAcademicData();
		},
	});

	return {
		deleteCourseClassroom: mutateAsync,
		isPendingDeleteCourseClassroom: isPending,
	};
};

// Actualiza los datos de una sección de clase (fila de planificación)
export const useUpdateCourseClassroom = () => {
	return useMutation({
		mutationFn: ({
			id,
			data,
		}: {
			id: string;
			data: IUpdateCourseClassroom;
		}) => courseClassroomsApi.updateCourseClassroom(id, data),
		onSuccess: async res => {
			try {
				await alertSuccess(res);
			} catch {
				// Ignorar los errores
			}

			await invalidateAcademicData();
		},
	});
};

// Cambiar el profesor de una sección de clase
export const useChangeTeacherCourseClassroom = () => {
	const { mutateAsync, isPending } = useMutation({
		mutationFn: ({
			courseClassroomId,
			teacherId,
		}: {
			courseClassroomId: string;
			teacherId: string;
		}) =>
			courseClassroomsApi.changeTeacherCourseClassroom(
				courseClassroomId,
				teacherId
			),
		onSuccess: async res => {
			try {
				await alertSuccess(res);
			} catch {
				// Ignore alert errors
			}

			await invalidateAcademicData();
		},
	});

	return {
		changeTeacherCourseClassroom: mutateAsync,
		isPendingChangeTeacherCourseClassroom: isPending,
	};
};

export const useUpdateCourseStadistic = (reportId: string) => {
	const { mutateAsync } = useMutation({
		mutationFn: ({
			courseClassroomId,
			body,
		}: {
			courseClassroomId: string;
			body: TCourseStadisticOmit;
		}) =>
			courseStadisticsApi.updateCourseStadistic(courseClassroomId, body),
		onSuccess: async res => {
			try {
				await alertSuccess(res);
			} catch {
				// Ignore alert errors
			}

			await invalidateAcademicData();
			await queryClient.invalidateQueries({
				queryKey: academicAssignmentReportsKeys.report(reportId),
			});
		},
	});

	return {
		updateCourseStadistic: mutateAsync,
	};
};
