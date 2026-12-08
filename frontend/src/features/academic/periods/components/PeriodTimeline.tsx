import type { TCurrentAcademicPeriod } from '@api/periods';
import { cn } from '@config/lib';
import {
	formatPeriodRange,
	getPeriodStatus,
	parsePeriodDate,
	type TPeriodStatus,
} from '../utils/periods.utils';

const BLOCK_COLOR: Record<TPeriodStatus, string> = {
	current: 'border-green-500 bg-green-500/20 text-green-800',
	upcoming: 'border-blue-500 bg-blue-500/15 text-blue-800',
	finished: 'border-gray-400 bg-gray-400/20 text-gray-600',
};

const DAY_IN_MS = 24 * 60 * 60 * 1000;

interface PeriodTimelineProps {
	periods: TCurrentAcademicPeriod[];
	year: number;
	showToday?: boolean;
}

export const PeriodTimeline = ({
	periods,
	year,
	showToday = true,
}: PeriodTimelineProps) => {
	const today = new Date();
	const isCurrentYear = today.getFullYear() === year;

	const parsed = periods
		.map(period => ({
			period,
			start: parsePeriodDate(period.startDate),
			end: parsePeriodDate(period.endDate),
		}))
		.filter(
			(
				item
			): item is {
				period: TCurrentAcademicPeriod;
				start: Date;
				end: Date;
			} => Boolean(item.start && item.end)
		);

	if (parsed.length === 0) return null;

	// Todos los periodos ocupan exactamente el mismo ancho.
	const segmentWidth = 100 / parsed.length;

	// El marcador de hoy se ubica dentro del rango real de los periodos.
	const domainStart = Math.min(...parsed.map(item => item.start.getTime()));
	const domainEnd = Math.max(...parsed.map(item => item.end.getTime()));
	const domainSpan = Math.max(domainEnd - domainStart, DAY_IN_MS);
	const todayPct = Math.min(
		100,
		Math.max(0, ((today.getTime() - domainStart) / domainSpan) * 100)
	);
	const showTodayMarker =
		showToday &&
		isCurrentYear &&
		today.getTime() >= domainStart &&
		today.getTime() <= domainEnd;

	return (
		<div className="w-full">
			<div className="relative h-8 w-full overflow-hidden rounded-md border border-border bg-muted/40">
				<div className="absolute inset-0 flex">
					{[...Array(12)].map((_, index) => (
						<span
							key={`month-${index}`}
							className="h-full flex-1 border-r border-background/60 last:border-r-0"
						/>
					))}
				</div>

				{parsed.map(({ period }, index) => {
					const leftPct = index * segmentWidth;

					return (
						<div
							key={period.id}
							className={cn(
								'absolute inset-y-0 flex items-center justify-center overflow-hidden border-l-2 px-1 text-[10px] font-semibold tracking-wide',
								index === 0 && 'border-l-0',
								BLOCK_COLOR[getPeriodStatus(period, today)]
							)}
							style={{
								left: `${leftPct}%`,
								width: `${segmentWidth}%`,
							}}
							title={`PAC ${period.pac} ${period.pac_modality} ${year} · ${formatPeriodRange(period.startDate, period.endDate)}`}
						>
							<span className="truncate">P{period.pac}</span>
						</div>
					);
				})}

				{showTodayMarker && (
					<div
						className="absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 bg-primary"
						style={{ left: `${todayPct}%` }}
						title="Hoy"
					>
						<span className="absolute -top-0.5 left-1/2 size-2 -translate-x-1/2 rounded-full bg-primary ring-2 ring-background" />
					</div>
				)}
			</div>

			<div className="mt-1 flex justify-between px-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
				<span>Ene</span>
				<span>Abr</span>
				<span>Jul</span>
				<span>Oct</span>
				<span>Dic</span>
			</div>
		</div>
	);
};
