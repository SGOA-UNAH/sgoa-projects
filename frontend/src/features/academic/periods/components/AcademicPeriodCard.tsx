import {
	CalendarDaysIcon,
	ClockIcon,
	PencilSquareIcon,
	TrashIcon,
} from '@heroicons/react/24/outline';
import type { TCurrentAcademicPeriod } from '@api/periods';
import { cn } from '@config/lib';
import { PeriodStatusBadge } from './PeriodStatusBadge';
import {
	formatPeriodRange,
	getDurationWeeks,
	getPeriodProgress,
	type TPeriodStatus,
} from '../utils/periods.utils';

const PROGRESS_COLOR: Record<TPeriodStatus, string> = {
	current: 'bg-green-500',
	upcoming: 'bg-blue-500',
	finished: 'bg-gray-400',
};

interface AcademicPeriodCardProps {
	period: TCurrentAcademicPeriod;
	status: TPeriodStatus;
	isCurrent: boolean;
	canUpdate: boolean;
	canDelete: boolean;
	onEdit: (period: TCurrentAcademicPeriod) => void;
	onDelete: (period: TCurrentAcademicPeriod) => void;
}

export const AcademicPeriodCard = ({
	period,
	status,
	isCurrent,
	canUpdate,
	canDelete,
	onEdit,
	onDelete,
}: AcademicPeriodCardProps) => {
	const durationWeeks = getDurationWeeks(period.startDate, period.endDate);
	const progress = status === 'current' ? getPeriodProgress(period) : null;

	return (
		<article
			className={cn(
				'group relative flex h-full flex-col gap-3 rounded-xl border bg-card p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md',
				isCurrent
					? 'border-primary/60 ring-2 ring-primary/20'
					: 'border-card-border hover:border-primary/30'
			)}
		>
			<div className="flex items-start justify-between gap-2">
				<div className="min-w-0">
					<div className="flex items-baseline gap-1.5">
						<span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
							PAC
						</span>
						<span className="text-2xl font-bold leading-none text-foreground">
							{period.pac}
						</span>
					</div>
					<div className="mt-2 flex flex-wrap items-center gap-1.5">
						<span className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-foreground">
							{period.pac_modality}
						</span>
						<span className="text-xs text-muted-foreground">
							{period.year}
						</span>
					</div>
				</div>

				<div className="flex shrink-0 items-center gap-1">
					{canUpdate && (
						<button
							type="button"
							onClick={() => onEdit(period)}
							className="cursor-pointer rounded-full p-1.5 text-blue-600 transition-colors hover:bg-blue-50"
							title="Editar periodo"
							aria-label={`Editar PAC ${period.pac} ${period.pac_modality} ${period.year}`}
						>
							<PencilSquareIcon className="size-5" />
						</button>
					)}
					{canDelete && (
						<button
							type="button"
							onClick={() => onDelete(period)}
							className="cursor-pointer rounded-full p-1.5 text-red-600 transition-colors hover:bg-red-50"
							title="Eliminar periodo"
							aria-label={`Eliminar PAC ${period.pac} ${period.pac_modality} ${period.year}`}
						>
							<TrashIcon className="size-5" />
						</button>
					)}
				</div>
			</div>

			<PeriodStatusBadge status={status} className="w-fit" />

			<div className="space-y-1.5 text-sm text-muted-foreground">
				<p className="flex items-center gap-2">
					<CalendarDaysIcon className="size-4 shrink-0" />
					<span>{formatPeriodRange(period.startDate, period.endDate)}</span>
				</p>
				{durationWeeks && (
					<p className="flex items-center gap-2">
						<ClockIcon className="size-4 shrink-0" />
						<span>
							{durationWeeks}{' '}
							{durationWeeks === 1 ? 'semana' : 'semanas'}
						</span>
					</p>
				)}
			</div>

			{progress !== null && (
				<div className="mt-auto space-y-1.5 pt-1">
					<div className="flex items-center justify-between text-[11px] font-medium text-muted-foreground">
						<span>Avance del periodo</span>
						<span>{progress}%</span>
					</div>
					<div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
						<div
							className={cn(
								'h-full rounded-full transition-all duration-500',
								PROGRESS_COLOR[status]
							)}
							style={{ width: `${progress}%` }}
						/>
					</div>
				</div>
			)}
		</article>
	);
};
