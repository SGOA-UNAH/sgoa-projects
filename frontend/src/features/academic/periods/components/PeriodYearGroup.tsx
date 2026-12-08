import type {
	TCurrentAcademicPeriod,
	TPacModality,
} from '@api/periods';
import { AcademicPeriodCard } from './AcademicPeriodCard';
import { PeriodTimeline } from './PeriodTimeline';
import { getPeriodStatus } from '../utils/periods.utils';

export interface IPeriodModalityGroup {
	modality: TPacModality;
	periods: TCurrentAcademicPeriod[];
}

interface PeriodYearGroupProps {
	year: number;
	currentYear: number;
	groups: IPeriodModalityGroup[];
	totalPeriods: number;
	currentPeriodId?: string;
	canUpdate: boolean;
	canDelete: boolean;
	onEdit: (period: TCurrentAcademicPeriod) => void;
	onDelete: (period: TCurrentAcademicPeriod) => void;
}

export const PeriodYearGroup = ({
	year,
	currentYear,
	groups,
	totalPeriods,
	currentPeriodId,
	canUpdate,
	canDelete,
	onEdit,
	onDelete,
}: PeriodYearGroupProps) => {
	const showModalityLabels = groups.length > 1;
	const showTimeline = year === currentYear;

	return (
		<section className="space-y-3">
			<div className="flex items-center gap-3">
				<h3 className="text-xl font-bold text-foreground">{year}</h3>
				<span className="h-px flex-1 bg-border" />
				<span className="text-xs font-medium text-muted-foreground">
					{totalPeriods}{' '}
					{totalPeriods === 1 ? 'periodo' : 'periodos'}
				</span>
			</div>

			{groups.map(group => (
				<div key={group.modality} className="space-y-3">
					{showModalityLabels && (
						<div className="flex items-center gap-2">
							<span className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-xs font-semibold text-foreground">
								{group.modality}
							</span>
							<span className="text-xs text-muted-foreground">
								{group.periods.length}{' '}
								{group.periods.length === 1
									? 'periodo'
									: 'periodos'}
							</span>
						</div>
					)}

					{showTimeline && (
						<div className="hidden sm:block">
							<PeriodTimeline periods={group.periods} year={year} />
						</div>
					)}

					<div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
						{group.periods.map(period => (
							<AcademicPeriodCard
								key={period.id}
								period={period}
								status={getPeriodStatus(period)}
								isCurrent={period.id === currentPeriodId}
								canUpdate={canUpdate}
								canDelete={canDelete}
								onEdit={onEdit}
								onDelete={onDelete}
							/>
						))}
					</div>
				</div>
			))}
		</section>
	);
};
