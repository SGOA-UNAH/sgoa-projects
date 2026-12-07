import { queryClient } from '@config';
import {
	academicAssignmentAuthoritiesKeys,
	academicAssignmentCoordinatorKeys,
	academicAssignmentReportsKeys,
} from './assignment-reports/assignment-reports.keys';
import { buildingsKeys } from './buildings/buildings.keys';
import { centersKeys } from './centers/centers.keys';
import { classroomsKeys } from './classrooms/classrooms.keys';
import { courseClassroomsKeys, coursesKeys } from './courses/courses.keys';
import { postgradKeys, undergradKeys } from './degrees/degrees.keys';
import { departmentsKeys } from './departments/departments.keys';
import { facultiesKeys } from './faculties/faculties.keys';
import { monitorKeys } from './monitor/monitor.keys';
import { academicPeriodsKeys } from './periods/periods.keys';
import { coordinatorsKeys, teachersKeys } from './teachers/teachers.keys';
import { usersKeys } from './users/users.keys';

/**
 * Datos académicos: listas/detalles que muestran cursos, secciones,
 * planificaciones, informes y la asignación diaria del monitor.
 */
export const invalidateAcademicData = () =>
	Promise.all([
		queryClient.invalidateQueries({ queryKey: coursesKeys.all }),
		queryClient.invalidateQueries({ queryKey: courseClassroomsKeys.all }),
		queryClient.invalidateQueries({
			queryKey: academicAssignmentReportsKeys.all,
		}),
		queryClient.invalidateQueries({
			queryKey: academicAssignmentCoordinatorKeys.all,
		}),
		queryClient.invalidateQueries({
			queryKey: academicAssignmentAuthoritiesKeys.all,
		}),
		queryClient.invalidateQueries({ queryKey: monitorKeys.all }),
	]);

/**
 * Personas: usuarios, docentes, coordinaciones y asignaciones de monitor.
 */
export const invalidateUsersData = () =>
	Promise.all([
		queryClient.invalidateQueries({ queryKey: usersKeys.all }),
		queryClient.invalidateQueries({ queryKey: teachersKeys.all }),
		queryClient.invalidateQueries({ queryKey: coordinatorsKeys.all }),
		queryClient.invalidateQueries({ queryKey: monitorKeys.all }),
	]);

/**
 * Cambios en la estructura académica (facultades, departamentos, cargos):
 * impactan usuarios, cursos e informes que muestran esos nombres.
 */
export const invalidateStructureData = () =>
	Promise.all([
		queryClient.invalidateQueries({ queryKey: facultiesKeys.all }),
		queryClient.invalidateQueries({ queryKey: departmentsKeys.all }),
		queryClient.invalidateQueries({
			queryKey: departmentsKeys.allForTable,
		}),
		queryClient.invalidateQueries({ queryKey: undergradKeys.all }),
		queryClient.invalidateQueries({ queryKey: postgradKeys.all }),
		invalidateUsersData(),
		invalidateAcademicData(),
	]);

/**
 * Cambios en infraestructura (centros, edificios, aulas): impactan los
 * selectores y filas de cursos/planificaciones que muestran esos nombres.
 */
export const invalidateInfrastructureData = () =>
	Promise.all([
		queryClient.invalidateQueries({ queryKey: centersKeys.all }),
		queryClient.invalidateQueries({ queryKey: buildingsKeys.all }),
		queryClient.invalidateQueries({ queryKey: classroomsKeys.all }),
		invalidateAcademicData(),
	]);

/**
 * Cambios en períodos académicos: impactan listas, selectores y toda la
 * planificación asociada al período.
 */
export const invalidatePeriodData = () =>
	Promise.all([
		queryClient.invalidateQueries({ queryKey: academicPeriodsKeys.all }),
		invalidateAcademicData(),
	]);
