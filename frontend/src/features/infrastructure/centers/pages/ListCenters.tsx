import { useState } from 'react';
import { useGetAllCenters } from '@api/centers/useCentersQueries';
import { useDeleteCenterMutation } from '@api/centers/useCentersMutations';
import { TCenter } from '@api/centers/centers.types';
import { CreateCenterModal } from '../components/CreateCenterModal';
import { EditCenterModal } from '../components/EditCenterModal';
import { DeleteCenterModal } from '../components/DeleteCenterModal';
import {
	PencilSquareIcon,
	TrashIcon,
	PlusIcon,
} from '@heroicons/react/24/outline';
import {
	Button,
	DataTable,
	ESwalIcons,
	genericAlert,
	IDataTableColumn,
	useModal,
} from '@shared';
import { useAbility } from '@config';

export const ListCenters = () => {
	const [isModalOpen, openModal, closeModal] = useModal();
	const [isCreateModalOpen, openCreateModal, closeCreateModal] = useModal();
	const [isEditModalOpen, openEditModal, closeEditModal] = useModal();
	const [selectedCenter, setSelectedCenter] = useState<TCenter | null>(null);

	const ability = useAbility();
	const canCreate = ability.can('create', 'centers');
	const canUpdate = ability.can('update', 'centers');
	const canDelete = ability.can('delete', 'centers');

	const { data: centers, isLoading } = useGetAllCenters();
	const { mutate: deleteCenter, isPending: isDeleting } =
		useDeleteCenterMutation();

	const openDeleteModal = (center: TCenter) => {
		setSelectedCenter(center);
		openModal();
	};

	const handleOpenEditModal = (center: TCenter) => {
		setSelectedCenter(center);
		openEditModal();
	};

	const handleConfirmDelete = () => {
		if (selectedCenter) {
			deleteCenter(selectedCenter.id, {
				onSuccess: () => {
					genericAlert(
						'Se ha eliminado el centro operativo con éxito.',
						ESwalIcons.SUCCESS
					);
					closeModal();
					setSelectedCenter(null);
				},
				onError: () => {
					genericAlert(
						'No se pudo eliminar el centro operativo.',
						ESwalIcons.ERROR
					);
				},
			});
		}
	};

	const handleCloseEdit = () => {
		closeEditModal();
		setSelectedCenter(null);
	};

	const columns: IDataTableColumn<TCenter>[] = [
		{
			key: 'name',
			header: 'Nombre',
			className: 'text-gray-800 font-normal p-4',
		},
		...(canUpdate || canDelete
			? [
					{
						key: 'actions' as const,
						header: 'Acciones',
						className: 'text-center w-32 p-4',
						render: (center: TCenter) => (
							<div className="flex items-center justify-center gap-3">
								{canUpdate && (
									<button
										onClick={() =>
											handleOpenEditModal(center)
										}
										className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-full transition-colors cursor-pointer"
										title="Editar centro"
									>
										<PencilSquareIcon className="size-5" />
									</button>
								)}
								{canDelete && (
									<button
										onClick={() => openDeleteModal(center)}
										className="p-1.5 text-red-600 hover:bg-red-50 rounded-full transition-colors cursor-pointer"
										title="Eliminar centro"
									>
										<TrashIcon className="size-5" />
									</button>
								)}
							</div>
						),
					},
				]
			: []),
	];

	return (
		<div className="pb-8 sm:pb-12">
			<div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
				<div>
					<h1 className="text-2xl font-bold text-foreground">
						Gestión de Centros
					</h1>
					<p className="text-muted-foreground mt-1">
						Administración de centros operativos de la institución.
					</p>
				</div>
				{canCreate && (
					<Button
						onClick={openCreateModal}
						className="flex w-full flex-row items-center justify-center gap-2 bg-green-500 p-2 text-white transition duration-500 hover:bg-green-600 sm:w-fit"
					>
						<PlusIcon className="size-5 transition-transform duration-300 group-hover:rotate-90" />
						<span>Nuevo Centro</span>
					</Button>
				)}
			</div>

			<DataTable<TCenter>
				columns={columns}
				data={centers ?? []}
				getRowKey={center => center.id}
				loading={isLoading}
			/>

			<CreateCenterModal
				isOpen={isCreateModalOpen}
				onClose={closeCreateModal}
			/>

			<EditCenterModal
				isOpen={isEditModalOpen}
				onClose={handleCloseEdit}
				center={selectedCenter}
			/>

			<DeleteCenterModal
				isOpen={isModalOpen}
				onClose={() => {
					closeModal();
					setSelectedCenter(null);
				}}
				onConfirm={handleConfirmDelete}
				centerName={selectedCenter?.name}
				isPending={isDeleting}
			/>
		</div>
	);
};
