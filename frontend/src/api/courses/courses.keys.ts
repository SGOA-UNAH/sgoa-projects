export const coursesKeys = {
	all: ['courses'] as const,
	detail: (id: string) => [...coursesKeys.all, 'detail', id] as const,
	page: (page: number) => [...coursesKeys.all, 'page', page] as const,
	current: () => [...coursesKeys.all, 'current'] as const,
	period: (periodId: string) =>
		[...coursesKeys.all, 'period', periodId] as const,
	periodCenter: (periodId: string, centerDepartmentId: string) =>
		[
			...coursesKeys.all,
			'period',
			periodId,
			'center',
			centerDepartmentId,
		] as const,
	consolidated: (params: Record<string, unknown>) =>
		[...coursesKeys.all, 'consolidated', params] as const,
};

export const courseClassroomsKeys = {
	all: ['courseClassrooms'] as const,
	lists: () => [...courseClassroomsKeys.all, 'list'] as const,
	centerDepartment: (centerDepartmentId: string, periodId: string) =>
		[
			...courseClassroomsKeys.all,
			'centerDepartment',
			centerDepartmentId,
			'period',
			periodId,
		] as const,
	allList: () => [...courseClassroomsKeys.all, 'all'] as const,
	teacher: (teacherId: string) =>
		[...courseClassroomsKeys.all, 'teacher', teacherId] as const,
	details: () => [...courseClassroomsKeys.all, 'detail'] as const,
	detail: (id: string) => [...courseClassroomsKeys.details(), id] as const,
};
