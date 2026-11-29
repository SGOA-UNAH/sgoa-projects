import { PlusIcon } from '@heroicons/react/24/outline';
import { useGetAirConditioners } from '@api/air-conditioners';
import { useAbility } from '@config/lib/casl/ability';
import { Button, ModalBase, useModal } from '@shared';
import { AirConditionersTable } from '../components/AirConditionersTable';
import { CreateAirConditionerForm } from '../components/CreateAirConditionerForm';

export const ListAirConditioners = () => {
	const ability = useAbility();
	const { data, isLoading } = useGetAirConditioners();
	const [isCreateOpen, openCreate, closeCreate] = useModal();

	const canCreate =
		ability.can('create', 'air-conditioners') ||
		ability.can('manage', 'air-conditioners');
	const canUpdate =
		ability.can('update', 'air-conditioners') ||
		ability.can('manage', 'air-conditioners');
	const canDelete =
		ability.can('delete', 'air-conditioners') ||
		ability.can('manage', 'air-conditioners');

	const handleCreateSuccess = () => {
		closeCreate();
	};

	return (
		<div className="pb-8 sm:pb-12">
			{/* Encabezado y botón de creación */}
			<div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
				{/* Info de la página */}
				<div>
					<h1 className="text-2xl font-bold text-foreground">
						Gestión de Aires Acondicionados
					</h1>
					<p className="text-muted-foreground mt-1">
						Administración del inventario de aires acondicionados.
					</p>
				</div>

				{/* Botón condicionado de crear aire acondicionado */}
				{canCreate && (
					<Button
						type="button"
						className="flex w-full flex-row items-center justify-center gap-2 bg-green-500 p-2 text-white transition duration-500 hover:bg-green-600 sm:w-fit"
						onClick={openCreate}
					>
						<PlusIcon className="size-5 transition-transform duration-300 group-hover:rotate-90" />
						<span>Nuevo Aire Acondicionado</span>
					</Button>
				)}
			</div>

			{/* Tabla */}
			<AirConditionersTable
				data={data ?? []}
				isLoading={isLoading}
				canUpdate={canUpdate}
				canDelete={canDelete}
			/>

			{/* Modal de creación */}
			<ModalBase isOpen={isCreateOpen} onClose={closeCreate}>
				<CreateAirConditionerForm
					onCancel={closeCreate}
					onSuccess={handleCreateSuccess}
				/>
			</ModalBase>
		</div>
	);
};
