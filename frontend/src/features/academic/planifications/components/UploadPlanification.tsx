import React, { useRef, useState } from 'react';
import {
	DocumentArrowDownIcon,
	DocumentArrowUpIcon,
} from '@heroicons/react/24/outline';
import { Loader2 } from 'lucide-react';
import {
	TPlanification,
	TPlanificationWithErrors,
	useViewAcademicAssignmentMutation,
	academicAssignmentReportsApi,
} from '@api/assignment-reports';
import { ESwalIcons, genericAlert } from '@shared/utils';
import { Button } from '@shared/components';

interface UploadPlanificationProps {
	centerDepartmentId: string;
	onUploadSuccess: (
		data: TPlanification[],
		invalidElements: TPlanificationWithErrors[]
	) => void;
	onCloseModal: () => void;
}

export const UploadPlanification = ({
	centerDepartmentId,
	onUploadSuccess,
	onCloseModal,
}: UploadPlanificationProps) => {
	const { mutateAsync, isPending } = useViewAcademicAssignmentMutation();
	const [excelFileName, setExcelFileName] = useState<string | null>(null);
	const [excelFile, setExcelFile] = useState<File | null>(null);
	const fileInputRef = useRef<HTMLInputElement>(null);

	const handleFile = (file: File) => {
		const validTypes = [
			'application/vnd.ms-excel', // .xls
			'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
		];

		if (validTypes.includes(file.type)) {
			setExcelFile(file);
			setExcelFileName(file.name);
		} else {
			genericAlert(
				'Solo se permiten archivos Excel (.xls, .xlsx)',
				ESwalIcons.ERROR
			);
			setExcelFile(null);
			setExcelFileName(null);
		}
	};

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (e.target.files && e.target.files[0]) {
			handleFile(e.target.files[0]);
		}
	};

	const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
		e.preventDefault();
		if (e.dataTransfer.files && e.dataTransfer.files[0]) {
			handleFile(e.dataTransfer.files[0]);
		}
	};

	const handleUpload = async () => {
		if (isPending) return;

		if (!excelFile) {
			genericAlert(
				'Por favor selecciona un archivo Excel',
				ESwalIcons.ERROR
			);
			return;
		}

		const formData = new FormData();
		formData.append('file', excelFile);

		try {
			await mutateAsync(
				{
					centerDepartmentId,
					formData,
				},
				{
					onSuccess: response => {
						if (
							response.data.data &&
							response.data.data.courses
						) {
							onUploadSuccess(
								response.data.data.courses,
								response.data.data.invalidElements
							);
							onCloseModal();
						}
					},
				}
			);
		} catch {
			// El error ya se notifica desde el interceptor/mutación.
		}
	};

	const handleDownloadTemplate = async () => {
		try {
			const response =
				await academicAssignmentReportsApi.getAcademicAssignmentTemplate();

			const blob = new Blob([response.data], {
				type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
			});

			const url = URL.createObjectURL(blob);
			const link = document.createElement('a');
			link.href = url;
			link.download = 'Plantilla Planificacion Academica.xlsx';
			document.body.appendChild(link);
			link.click();
			document.body.removeChild(link);
			URL.revokeObjectURL(url);
		} catch {
			genericAlert('No se pudo descargar la plantilla', ESwalIcons.ERROR);
		}
	};

	return (
		<>
			<h2 className="text-2xl font-semibold text-center py-10">
				Registro de nueva de planificación académica
			</h2>
			<div
				className="mx-auto w-full max-w-md border-3 border-dashed border-gray-400 rounded-lg p-6 text-center cursor-pointer hover:bg-gray-100 transition"
				onDragOver={e => e.preventDefault()}
				onDrop={e => {
					if (isPending) return;
					handleDrop(e);
				}}
				onClick={() => {
					if (isPending) return;
					fileInputRef.current?.click();
				}}
			>
				{/* Texto e icono */}
				<p className="text-gray-500 mb-4">
					Arrastra tu archivo Excel aquí o haz clic para seleccionar
				</p>
				<DocumentArrowUpIcon className="size-24 mx-auto text-green-600" />

				{/* Input oculto */}
				<input
					ref={fileInputRef}
					type="file"
					accept=".xls,.xlsx"
					className="hidden"
					onChange={handleChange}
					disabled={isPending}
				/>

				{/* Vista previa: solo nombre de archivo */}
				{excelFileName && (
					<div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-md shadow">
						<p className="text-sm font-medium text-green-700 truncate">
							{excelFileName}
						</p>
					</div>
				)}
			</div>

			<div className="mt-6 mb-10 flex flex-col items-center gap-3">
				<Button
					type="button"
					onClick={handleDownloadTemplate}
					className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#C40C54] p-2 text-[#C40C54] transition duration-500 hover:bg-pink-50 sm:w-auto"
					variant="unstyled"
				>
					<DocumentArrowDownIcon className="size-6" />
					Descargar plantilla
				</Button>

				<Button
					type="button"
					onClick={handleUpload}
					disabled={isPending}
					aria-busy={isPending}
					className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#C40C54] p-2 text-white transition duration-500 hover:bg-pink-500 sm:w-auto"
					variant="unstyled"
				>
					{isPending ? (
						<Loader2
							className="size-6 animate-spin"
							aria-hidden="true"
						/>
					) : (
						<DocumentArrowUpIcon className="size-6" />
					)}
					{isPending ? 'Subiendo…' : 'Subir planificación'}
				</Button>
			</div>
		</>
	);
};
