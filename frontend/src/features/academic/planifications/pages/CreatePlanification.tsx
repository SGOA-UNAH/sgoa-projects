import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AxiosError } from 'axios';
import { ESwalIcons, genericAlert } from '@shared/utils';
import {
	Button,
	ModalBase,
	PlanificationPageSkeleton,
} from '@shared/components';
import { useUser } from '@config/providers';
import { useGetAcademicPeriodNextToCreate } from '@api/periods';
import { useGetAllCoursesCoordinatorByPeriod } from '@api/courses';
import { useModal } from '@shared/hooks';
import {
	CourseClassroomsTable,
	PlanificationForm,
	UploadPlanification,
} from '@features/academic/planifications';
import {
	TPlanification,
	TPlanificationWithErrors,
	useCreateAcademicAssignmentArrayMutation,
} from '@api/assignment-reports';
import {
	PlusCircleIcon,
	DocumentCheckIcon,
	ArrowUpTrayIcon,
	TrashIcon,
	PencilSquareIcon,
} from '@heroicons/react/24/outline';
import { ArrowLeftIcon } from 'lucide-react';

export const CreatePlanification = () => {
	const navigate = useNavigate();

	const { centerDepartmentId } = useParams();

	const currentUser = useUser();
	const currentCenter = currentUser.headPositions.find(
		p => p.centerDepartmentId === centerDepartmentId
	);

	const academicPeriodNextToCreate = useGetAcademicPeriodNextToCreate();
	const coursesInfo = useGetAllCoursesCoordinatorByPeriod(
		academicPeriodNextToCreate.data?.id || '',
		centerDepartmentId
	);

	const isLoading = [academicPeriodNextToCreate, coursesInfo].some(
		q => q.isLoading
	);

	const [isOpenFormModal, handleShowFormModal, handleCloseFormModal] =
		useModal();
	const [isOpenUploadModal, handleShowUploadModal, handleCloseUploadModal] =
		useModal();
	const [
		isOpenInvalidElements,
		handleShowInvalidElements,
		handleCloseInvalidElements,
	] = useModal();

	const [rows, setRows] = useState<TPlanification[]>([]);
	const [editingIndex, setEditingIndex] = useState<number | null>(null);

	const [invalidElements, setInvalidElements] = useState<
		TPlanificationWithErrors[]
	>([]);

	const { mutateAsync } = useCreateAcademicAssignmentArrayMutation();

	const openAdd = () => {
		setEditingIndex(null);
		handleShowFormModal();
	};

	const openEdit = (index: number) => {
		setEditingIndex(index);
		handleShowFormModal();
	};

	const handleDelete = (index: number) => {
		setRows(rows.filter((_, i) => i !== index));
		// Mantiene el resaltado alineado con los índices tras eliminar la fila.
		setInvalidElements(prev =>
			prev
				.filter(el => el.originalIndex !== index)
				.map(el =>
					typeof el.originalIndex === 'number' &&
					el.originalIndex > index
						? { ...el, originalIndex: el.originalIndex - 1 }
						: el
				)
		);
	};

	const handleSave = (data: TPlanification) => {
		if (editingIndex !== null) {
			setRows(rows.map((r, i) => (i === editingIndex ? data : r)));
			// La fila corregida deja de estar resaltada.
			setInvalidElements(prev =>
				prev.filter(el => el.originalIndex !== editingIndex)
			);
		} else {
			setRows([...rows, data]);
		}
		handleCloseFormModal();
	};

	const handleUploadSuccess = (
		uploadedData: TPlanification[],
		invalidElements: TPlanificationWithErrors[]
	) => {
		setRows(uploadedData);

		if (invalidElements.length) {
			setInvalidElements([...invalidElements]);
			handleShowInvalidElements();
		}
	};

	const handleSend = async () => {
		if (rows.length === 0) {
			genericAlert(
				'Debes agregar al menos una fila antes de guardar.',
				ESwalIcons.ERROR
			);
			return;
		}

		if (!centerDepartmentId) {
			genericAlert(
				'No se encontró el ID del centro-departamento en la URL',
				ESwalIcons.ERROR
			);
			return;
		}

		await mutateAsync(
			{
				centerDepartmentId,
				assignments: rows,
			},
			{
				onSuccess: () => {
					navigate(`/dashboard/coordinator/${centerDepartmentId}`, {
						replace: true,
					});
				},
				onError: (error: unknown) => {
					const axiosError = error as AxiosError<{
						data: {
							invalidElements?: TPlanificationWithErrors[];
						};
					}>;

					const failedElements =
						axiosError.response?.data?.data?.invalidElements ?? [];

					// No se reemplazan las filas: se conservan todas para que el
					// usuario corrija solo las que tuvieron conflictos.
					setInvalidElements(failedElements);

					if (failedElements.length) {
						handleShowInvalidElements();
					}
				},
			}
		);
	};

	if (isLoading) return <PlanificationPageSkeleton />;

	return (
		<>
			<div className="flex flex-col items-center">
				<p className="text-2xl font-semibold">
					{currentCenter?.center.name ?? 'UNAH Campus Copán'}
				</p>
				<p className="text-1xl font-semibold">
					{currentCenter?.department.name ?? ''}
				</p>
				<p>
					Asignación Académica Presencial | Pac No.{' '}
					{academicPeriodNextToCreate.data?.pac} año{' '}
					{academicPeriodNextToCreate.data?.year}
				</p>
			</div>

			<div className="mb-6 mt-6 flex flex-col items-stretch gap-2 sm:flex-row sm:justify-center">
				<Button
					onClick={() => navigate(-1)}
					variant="outline"
					className="w-full justify-center sm:w-auto"
				>
					<ArrowLeftIcon className="h-5 w-5" />
					Volver
				</Button>

				<Button
					onClick={openAdd}
					className="flex w-full items-center justify-center gap-2 bg-[#5BC85C] text-white px-4 py-2 hover:bg-green-300 transition duration-300 cursor-pointer sm:w-auto"
					variant="unstyled"
					size="default"
				>
					<PlusCircleIcon className="h-5 w-5" />
					Agregar fila
				</Button>

				<Button
					onClick={handleShowUploadModal}
					className="flex w-full items-center justify-center gap-2 bg-[#3B82F6] text-white px-4 py-2 hover:bg-blue-400 transition duration-300 cursor-pointer sm:w-auto"
					variant="unstyled"
					size="default"
				>
					<ArrowUpTrayIcon className="h-5 w-5" />
					Subir desde archivo
				</Button>
			</div>

			{/* Tabla de filas */}
			<div className="w-full py-2 text-sm sm:px-5">
				<div className="mx-auto overflow-x-auto rounded-md shadow-md">
					<table className="w-full">
						<thead className="bg-[#144C74] text-white">
							<tr>
								<th className="py-2 px-4">#</th>
								<th className="py-2 px-4">No. Empleado</th>
								<th className="py-2 px-4">Nombre</th>
								<th className="py-2 px-4">Codigo</th>
								<th className="py-2 px-4">Asignatura</th>
								<th className="py-2 px-4">Sección</th>
								<th className="py-2 px-4">UV</th>
								<th className="py-2 px-4">Días</th>
								<th className="py-2 px-4">No. Alumnos</th>
								<th className="py-2 px-4">No. Aula</th>
								<th className="py-2 px-4">Carrera</th>
								<th className="py-2 px-4">Jefe/Coordinador</th>
								<th className="py-2 px-4">Centro/Telecentro</th>
								<th className="py-2 px-4">Est. Por Egresar</th>
								<th className="py-2 px-4">Observación</th>
								<th className="py-2 px-4 sticky right-0 z-20 bg-[#144C74] shadow-[-8px_0_8px_-8px_rgba(0,0,0,0.15)]">
									Acciones
								</th>
							</tr>
						</thead>

						<tbody className="[&>tr:nth-child(odd)]:bg-white [&>tr:nth-child(even)]:bg-gray-100 text-center">
							{rows.length === 0 ? (
								<tr>
									<td
										colSpan={16}
										className="py-6 text-gray-500"
									>
										Sin registros. Presiona "Agregar fila"
										para crear.
									</td>
								</tr>
							) : (
								rows.map((r, i) => {
									const rowErrors = invalidElements.find(
										el => el.originalIndex === i
									)?.errors;

									return (
										<tr
											id={i.toString()}
											key={i}
											className={
												rowErrors
													? 'bg-red-50!'
													: undefined
											}
											title={rowErrors?.join('\n')}
										>
											<td
												className={
													'py-2 px-2 border' +
													(rowErrors
														? ' font-bold text-red-700'
														: '')
												}
											>
												{i + 1}
												{rowErrors ? ' ⚠' : ''}
											</td>
											<td className="py-2 px-2 border">
												{r.teacherCode}
											</td>
											<td className="py-2 px-2 border">
												{r.teacherName}
											</td>
											<td className="py-2 px-2 border">
												{r.courseCode}
											</td>
											<td className="py-2 px-2 border">
												{r.courseName}
											</td>
											<td className="py-2 px-2 border">
												{r.section}
											</td>
											<td className="py-2 px-2 border">
												{r.uv}
											</td>
											<td className="py-2 px-2 border">
												{r.days}
											</td>
											<td className="py-2 px-2 border">
												{r.studentCount ??
													'Sin información'}
											</td>
											<td className="py-2 px-2 border">
												{r.classroomName}
											</td>
											<td className="py-2 px-2 border">
												{r.departmentName}
											</td>
											<td className="py-2 px-2 border">
												{r.coordinator}
											</td>
											<td className="py-2 px-2 border">
												{r.center}
											</td>
											<td className="py-2 px-2 border">
												{r.nearGraduation ? 'Sí' : 'No'}
											</td>
											<td className="py-2 px-2 border max-w-[50ch] whitespace-normal break-words text-left align-top">
												{r.observation}
											</td>
											<td
												className={
													'py-2 px-2 border sticky right-0 z-10 shadow-[-8px_0_8px_-8px_rgba(0,0,0,0.15)] ' +
													(rowErrors
														? 'bg-red-100!'
														: i % 2 === 0
															? 'bg-white'
															: 'bg-gray-100')
												}
											>
												<div className="flex gap-2 justify-center">
													<Button
														onClick={() =>
															openEdit(i)
														}
														className="p-1.5 text-amber-600 hover:bg-amber-50 rounded-full transition-colors cursor-pointer"
														title="Editar"
														variant="unstyled"
													>
														<PencilSquareIcon className="size-5" />
													</Button>

													<Button
														onClick={() =>
															handleDelete(i)
														}
														className="p-1.5 text-red-600 hover:bg-red-50 rounded-full transition-colors cursor-pointer"
														title="Eliminar"
														variant="unstyled"
													>
														<TrashIcon className="size-5" />
													</Button>
												</div>
											</td>
										</tr>
									);
								})
							)}
						</tbody>
					</table>
				</div>
			</div>

			{coursesInfo.data &&
				coursesInfo.data.length &&
				!coursesInfo.isError && (
					<div className="text-center mt-10">
						<h1 className="text-lg font-semibold">
							Asignaturas ya agregadas
						</h1>
						<CourseClassroomsTable
							coursesInfo={coursesInfo.data}
							isWhithActions
						/>
					</div>
				)}

			<div className="flex justify-center my-8">
				<Button
					className="mx-auto flex w-full max-w-md items-center justify-center gap-2 rounded-lg bg-[#C40C54] p-2 text-white transition duration-500 hover:bg-pink-500 cursor-pointer sm:w-fit"
					onClick={handleSend}
					variant="unstyled"
				>
					<DocumentCheckIcon className="h-5 w-5" />
					Guardar planificación
				</Button>
			</div>

			{/* Modal Base para agregar y tambien editar */}
			<ModalBase isOpen={isOpenFormModal} onClose={handleCloseFormModal}>
				<PlanificationForm
					centerDepartmentId={centerDepartmentId ?? ''}
					initialData={
						editingIndex !== null ? rows[editingIndex] : undefined
					}
					onCancel={handleCloseFormModal}
					onSubmit={handleSave}
				/>
			</ModalBase>

			{/* Modal para subir Excel */}
			<ModalBase
				isOpen={isOpenUploadModal}
				onClose={handleCloseUploadModal}
			>
				<UploadPlanification
					centerDepartmentId={centerDepartmentId ?? ''}
					onUploadSuccess={handleUploadSuccess}
					onCloseModal={handleCloseUploadModal}
				/>
			</ModalBase>

			{/* Modal para mostrar los elementos con errores */}
			<ModalBase
				isOpen={isOpenInvalidElements}
				onClose={handleCloseInvalidElements}
			>
				<div className="mt-2 h-[50vh] overflow-auto">
					<div className="sticky top-0 z-20 bg-white mb-5">
						<h1 className="text-2xl font-semibold">
							Asignaturas con errores
						</h1>
						<p className="mt-1 text-sm text-gray-600">
							Corrige las filas resaltadas en la tabla y vuelve a
							guardar.
						</p>
						<hr className="h-px my-2 bg-gray-200 border-0" />
					</div>
					{invalidElements.map((el, index) => (
						<div
							key={`${el.originalIndex ?? index}-${el.courseCode}-${el.section}`}
							className="m-6 block w-auto rounded-lg border border-red-300 bg-white hover:bg-red-50"
						>
							<div className="border-b border-gray-400 p-4">
								<h5 className="mb-2 text-2xl font-bold tracking-tight">
									# {(el.originalIndex ?? index) + 1}
								</h5>
							</div>

							<div className="p-4">
								<h6 className="mb-2 text-xl font-bold tracking-tight">
									Datos:
								</h6>
								<dl className="grid grid-cols-1 gap-10 sm:grid-cols-2 xl:grid-cols-2">
									<div>
										<dt className="font-bold">Docente</dt>
										<dd>
											{el.teacherCode} - {el.teacherName}
										</dd>
									</div>

									<div>
										<dt className="font-bold">
											Asignatura
										</dt>
										<dd>
											{el.courseCode} - {el.courseName}
										</dd>
									</div>

									<div>
										<dt className="font-bold">Horario</dt>
										<dd>
											{el.section} - {el.days}
										</dd>
									</div>

									<div>
										<dt className="font-bold">
											Salón de clase
										</dt>
										<dd>{el.classroomName}</dd>
									</div>
								</dl>
							</div>

							<div className="border-t border-gray-400 p-4">
								<h6 className="mb-2 text-xl font-bold tracking-tight">
									Errores:
								</h6>
								<ul className="list-decimal list-inside">
									{el.errors.map((err, i) => (
										<li key={i}>{err}</li>
									))}
								</ul>
							</div>
						</div>
					))}
				</div>
			</ModalBase>
		</>
	);
};
