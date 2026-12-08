import { useMemo, useState } from 'react';
import {
	PencilSquareIcon,
	PlusIcon,
	TrashIcon,
} from '@heroicons/react/24/outline';
import { CreateAcademicPeriodModal } from '../components/CreateAcademicPeriodModal';
import { EditAcademicPeriodModal } from '../components/EditAcademicPeriodModal';
import { DeleteAcademicPeriodModal } from '../components/DeleteAcademicPeriodModal';
import { PeriodYearGroup } from '../components/PeriodYearGroup';
import { PeriodStatusBadge } from '../components/PeriodStatusBadge';
import type { IPeriodModalityGroup } from '../components/PeriodYearGroup';
import {
	formatPeriodRange,
	getPeriodStatus,
} from '../utils/periods.utils';
import { useModal, usePaginationParams } from '@shared/hooks';
import {
	TCurrentAcademicPeriod,
	TPacModality,
	useDeleteAcademicPeriod,
	useGetAcademicPeriods,
	useGetCurrentAcademicPeriod,
} from '@api/periods';
import {
	Button,
	DataTable,
	IDataTableColumn,
	Skeleton,
	SkeletonCard,
} from '@shared/components';
import { ESwalIcons, genericAlert } from '@shared/utils';
import { useAbility } from '@config/lib';

type TViewMode = 'cards' | 'table';

type TYearGroup = {
	year: number;
	total: number;
	groups: IPeriodModalityGroup[];
};

const SORT_MODALITIES: TPacModality[] = ['Trimestre', 'Semestre'];

const groupPeriodsByYear = (
	periods: TCurrentAcademicPeriod[]
): TYearGroup[] => {
	const byYear = new Map<number, Map<TPacModality, TCurrentAcademicPeriod[]>>();

	periods.forEach(period => {
		if (!byYear.has(period.year)) byYear.set(period.year, new Map());
		const modalityMap = byYear.get(period.year) as Map<
			TPacModality,
			TCurrentAcademicPeriod[]
		>;
		if (!modalityMap.has(period.pac_modality)) {
			modalityMap.set(period.pac_modality, []);
		}
		(modalityMap.get(period.pac_modality) as TCurrentAcademicPeriod[]).push(
			period
		);
	});

	return [...byYear.entries()]
		.sort(([yearA], [yearB]) => yearA - yearB)
		.map(([year, modalityMap]) => {
			const groups = [...modalityMap.entries()]
				.sort(
					([modalityA], [modalityB]) =>
						SORT_MODALITIES.indexOf(modalityA) -
						SORT_MODALITIES.indexOf(modalityB)
				)
				.map(([modality, modalityPeriods]) => ({
					modality,
					periods: [...modalityPeriods].sort((a, b) => {
						const dateA = a.startDate ?? '';
						const dateB = b.startDate ?? '';
						return (
							dateA.localeCompare(dateB) || a.pac - b.pac
						);
					}),
				}));

			return {
				year,
				groups,
				total: groups.reduce(
					(acc, group) => acc + group.periods.length,
					0
				),
			};
		});
};

const PeriodsGroupedSkeleton = () => (
	<div className="space-y-6">
		{[0, 1].map(yearIndex => (
			<div key={`skeleton-year-${yearIndex}`} className="space-y-3">
				<div className="flex items-center gap-3">
					<Skeleton className="h-6 w-16" />
					<span className="h-px flex-1 bg-border" />
				</div>
				<div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
					{[0, 1, 2].map(cardIndex => (
						<SkeletonCard
							key={`skeleton-card-${yearIndex}-${cardIndex}`}
							fields={3}
							showNumber={false}
						/>
					))}
				</div>
			</div>
		))}
	</div>
);

export const AcademicPeriodsList = () => {
	const [isCreateOpen, openCreate, closeCreate] = useModal();
	const [isEditOpen, openEdit, closeEdit] = useModal();
	const [isDeleteOpen, openDelete, closeDelete] = useModal();
	const [selected, setSelected] = useState<TCurrentAcademicPeriod | null>(
		null
	);
	const [view, setView] = useState<TViewMode>('cards');

	const ability = useAbility();
	const canCreate = ability.can('create', 'periods');
	const canUpdate = ability.can('update', 'periods');
	const canDelete = ability.can('delete', 'periods');

	const { setPage } = usePaginationParams();

	const [yearFilter, setYearFilter] = useState('');
	const [pacFilter, setPacFilter] = useState('');
	const [modalityFilter, setModalityFilter] = useState('');

	const { data: allPeriods } = useGetAcademicPeriods();
	const { data: currentPeriod } = useGetCurrentAcademicPeriod();

	const years = useMemo(() => {
		if (!allPeriods) return [];
		const uniqueYears = [...new Set(allPeriods.map(p => p.year))];
		return uniqueYears.sort((a, b) => a - b);
	}, [allPeriods]);

	const { data: periods, isLoading } = useGetAcademicPeriods(
		yearFilter || undefined,
		pacFilter || undefined,
		modalityFilter || undefined
	);
	const { mutate: deletePeriod, isPending: isDeleting } =
		useDeleteAcademicPeriod();

	const yearGroups = useMemo(
		() => groupPeriodsByYear(periods ?? []),
		[periods]
	);

	const currentPeriodId = currentPeriod?.id;
	// El timeline se muestra solo en el año del periodo vigente.
	const currentYear = currentPeriod?.year ?? new Date().getFullYear();

	const handleOpenEdit = (period: TCurrentAcademicPeriod) => {
		setSelected(period);
		openEdit();
	};

	const handleOpenDelete = (period: TCurrentAcademicPeriod) => {
		setSelected(period);
		openDelete();
	};

	const handleCloseEdit = () => {
		closeEdit();
		setSelected(null);
	};

	const handleClearFilters = () => {
		setYearFilter('');
		setPacFilter('');
		setModalityFilter('');
		setPage(1);
	};

	const handleConfirmDelete = () => {
		if (!selected) return;
		deletePeriod(selected.id, {
			onSuccess: () => {
				genericAlert(
					'Periodo académico eliminado con éxito.',
					ESwalIcons.SUCCESS
				);
				closeDelete();
				setSelected(null);
			},
			onError: () => {
				genericAlert(
					'No se pudo eliminar el periodo académico.',
					ESwalIcons.ERROR
				);
			},
		});
	};

	const columns: IDataTableColumn<TCurrentAcademicPeriod>[] = [
		{
			key: 'year',
			header: 'Año',
			mobileLabel: 'Año',
			className: 'text-gray-800 font-normal p-4',
		},
		{
			key: 'pac',
			header: 'PAC',
			mobileLabel: 'PAC',
			className: 'text-gray-800 font-normal p-4',
		},
		{
			key: 'pac_modality',
			header: 'Modalidad',
			mobileLabel: 'Modalidad',
			className: 'text-gray-800 font-normal p-4',
		},
		{
			key: 'period',
			header: 'Periodo',
			mobileLabel: 'Periodo',
			className: 'text-gray-800 font-normal p-4',
			render: (period: TCurrentAcademicPeriod) =>
				formatPeriodRange(period.startDate, period.endDate),
		},
		{
			key: 'status',
			header: 'Estado',
			mobileLabel: 'Estado',
			className: 'text-gray-800 font-normal p-4',
			render: (period: TCurrentAcademicPeriod) => (
				<div className="flex justify-center">
					<PeriodStatusBadge status={getPeriodStatus(period)} />
				</div>
			),
		},
		...(canUpdate || canDelete
			? [
					{
						key: 'actions' as const,
						header: 'Acciones',
						mobileLabel: 'Acciones',
						className: 'text-center w-32 p-4',
						render: (period: TCurrentAcademicPeriod) => (
							<div className="flex items-center justify-center gap-3">
								{canUpdate && (
									<button
										onClick={() => handleOpenEdit(period)}
										className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-full transition-colors cursor-pointer"
										title="Editar periodo"
										aria-label={`Editar PAC ${period.pac} ${period.pac_modality} ${period.year}`}
									>
										<PencilSquareIcon className="size-5" />
									</button>
								)}
								{canDelete && (
									<button
										onClick={() => handleOpenDelete(period)}
										className="p-1.5 text-red-600 hover:bg-red-50 rounded-full transition-colors cursor-pointer"
										title="Eliminar periodo"
										aria-label={`Eliminar PAC ${period.pac} ${period.pac_modality} ${period.year}`}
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

	const hasFilters = Boolean(yearFilter || pacFilter || modalityFilter);
	const selectClassName =
		'w-full bg-gray-100 cursor-pointer shadow-md rounded-md px-3 py-2 outline-none border border-input focus:ring-2 focus:ring-primary/20 transition-colors';

	return (
		<div className="pb-6 w-full max-w-7xl mx-auto space-y-4">
			<div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
				<div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
					<div>
						<label className="block mb-2 font-semibold text-sm text-foreground">
							Año
						</label>
						<select
							value={yearFilter}
							onChange={e => {
								setYearFilter(e.target.value);
								setPage(1);
							}}
							className={selectClassName}
						>
							<option value="">Todos</option>
							{years.map(y => (
								<option key={y} value={y}>
									{y}
								</option>
							))}
						</select>
					</div>
					<div>
						<label className="block mb-2 font-semibold text-sm text-foreground">
							PAC
						</label>
						<select
							value={pacFilter}
							onChange={e => {
								setPacFilter(e.target.value);
								setPage(1);
							}}
							className={selectClassName}
						>
							<option value="">Todos</option>
							<option value="1">1</option>
							<option value="2">2</option>
							<option value="3">3</option>
						</select>
					</div>
					<div>
						<label className="block mb-2 font-semibold text-sm text-foreground">
							Modalidad
						</label>
						<select
							value={modalityFilter}
							onChange={e => {
								setModalityFilter(e.target.value);
								setPage(1);
							}}
							className={selectClassName}
						>
							<option value="">Todas</option>
							<option value="Trimestre">Trimestre</option>
							<option value="Semestre">Semestre</option>
						</select>
					</div>
					<div>
						<label className="block mb-2 font-semibold text-sm text-foreground">
							Vista
						</label>
						<select
							value={view}
							onChange={e =>
								setView(e.target.value as TViewMode)
							}
							className={selectClassName}
						>
							<option value="cards">Tarjetas</option>
							<option value="table">Lista</option>
						</select>
					</div>
				</div>

				{canCreate && (
					<div className="flex w-full shrink-0 justify-center lg:w-auto lg:justify-end">
						<Button
							onClick={openCreate}
							className="flex w-full items-center justify-center gap-2 bg-green-500 px-4 py-2 text-white shadow-xs transition-all duration-300 hover:bg-green-600 hover:shadow-md active:scale-95 group sm:w-fit"
						>
							<PlusIcon className="size-5 transition-transform duration-300 group-hover:rotate-90" />
							<span>Nuevo Periodo</span>
						</Button>
					</div>
				)}
			</div>

			{isLoading ? (
				view === 'cards' ? (
					<PeriodsGroupedSkeleton />
				) : (
					<DataTable<TCurrentAcademicPeriod>
						columns={columns}
						data={[]}
						getRowKey={period => period.id}
						loading
					/>
				)
			) : yearGroups.length === 0 ? (
				<div className="rounded-xl border border-card-border bg-card p-10 text-center">
					<p className="text-sm font-medium text-foreground">
						{hasFilters
							? 'No hay periodos para los filtros seleccionados.'
							: 'No hay periodos académicos registrados.'}
					</p>
					{hasFilters && (
						<Button
							variant="outline"
							onClick={handleClearFilters}
							className="mt-4"
						>
							Limpiar filtros
						</Button>
					)}
				</div>
			) : view === 'cards' ? (
				<div className="space-y-6">
					{yearGroups.map(group => (
						<PeriodYearGroup
							key={group.year}
							year={group.year}
							currentYear={currentYear}
							groups={group.groups}
							totalPeriods={group.total}
							currentPeriodId={currentPeriodId}
							canUpdate={canUpdate}
							canDelete={canDelete}
							onEdit={handleOpenEdit}
							onDelete={handleOpenDelete}
						/>
					))}
				</div>
			) : (
				<DataTable<TCurrentAcademicPeriod>
					columns={columns}
					data={periods ?? []}
					getRowKey={period => period.id}
					emptyMessage="No hay periodos académicos registrados."
				/>
			)}

			<CreateAcademicPeriodModal
				isOpen={isCreateOpen}
				onClose={closeCreate}
			/>

			<EditAcademicPeriodModal
				isOpen={isEditOpen}
				onClose={handleCloseEdit}
				period={selected}
			/>

			<DeleteAcademicPeriodModal
				isOpen={isDeleteOpen}
				onClose={() => {
					closeDelete();
					setSelected(null);
				}}
				onConfirm={handleConfirmDelete}
				periodTitle={
					selected
						? `PAC ${selected.pac} ${selected.pac_modality} ${selected.year}`
						: undefined
				}
				isPending={isDeleting}
			/>
		</div>
	);
};
