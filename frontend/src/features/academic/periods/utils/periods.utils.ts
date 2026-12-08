import type { TCurrentAcademicPeriod } from '@api/periods';

export type TPeriodStatus = 'current' | 'upcoming' | 'finished';

const DAY_IN_MS = 24 * 60 * 60 * 1000;

const longDateFormatter = new Intl.DateTimeFormat('es-HN', {
	day: 'numeric',
	month: 'long',
	timeZone: 'UTC',
});

const longDateWithYearFormatter = new Intl.DateTimeFormat('es-HN', {
	day: 'numeric',
	month: 'long',
	year: 'numeric',
	timeZone: 'UTC',
});

export const parsePeriodDate = (value?: string): Date | null => {
	if (!value) return null;
	const date = new Date(value);
	return Number.isNaN(date.getTime()) ? null : date;
};

// Las fechas se guardan como medianoche UTC; "hoy" se toma del calendario
// local para que el cambio de estado ocurra en el día correcto para el usuario.
const startOfLocalDayAsUtc = (date: Date) =>
	Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());

const startOfUtcDay = (date: Date) =>
	Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());

const formatLongDate = (date: Date) =>
	longDateFormatter.format(date).replace(/\./g, '');

const formatLongDateWithYear = (date: Date) =>
	longDateWithYearFormatter.format(date).replace(/\./g, '');

export const getPeriodStatus = (
	period: Pick<TCurrentAcademicPeriod, 'startDate' | 'endDate'>,
	today: Date = new Date()
): TPeriodStatus => {
	const start = parsePeriodDate(period.startDate);
	const end = parsePeriodDate(period.endDate);
	const todayTime = startOfLocalDayAsUtc(today);

	if (start && todayTime < startOfUtcDay(start)) return 'upcoming';
	if (end && todayTime > startOfUtcDay(end)) return 'finished';
	return 'current';
};

export const formatPeriodRange = (startDate?: string, endDate?: string) => {
	const start = parsePeriodDate(startDate);
	const end = parsePeriodDate(endDate);

	if (!start && !end) return 'Sin fechas registradas';
	if (!end) return `Desde ${formatLongDateWithYear(start as Date)}`;
	if (!start) return `Hasta ${formatLongDateWithYear(end)}`;

	const sameYear = start.getUTCFullYear() === end.getUTCFullYear();
	if (!sameYear) {
		return `${formatLongDateWithYear(start)} - ${formatLongDateWithYear(end)}`;
	}
	return `${formatLongDate(start)} - ${formatLongDate(end)}`;
};

export const getDurationWeeks = (startDate?: string, endDate?: string) => {
	const start = parsePeriodDate(startDate);
	const end = parsePeriodDate(endDate);
	if (!start || !end) return null;

	const days = Math.round((end.getTime() - start.getTime()) / DAY_IN_MS) + 1;
	if (days <= 0) return null;

	return Math.max(1, Math.round(days / 7));
};

export const getPeriodProgress = (
	period: Pick<TCurrentAcademicPeriod, 'startDate' | 'endDate'>,
	today: Date = new Date()
) => {
	const start = parsePeriodDate(period.startDate);
	const end = parsePeriodDate(period.endDate);
	if (!start || !end) return null;

	const total = end.getTime() - start.getTime();
	if (total <= 0) return 100;

	const elapsed = today.getTime() - start.getTime();
	return Math.min(100, Math.max(0, Math.round((elapsed / total) * 100)));
};

export const getTimelineMetrics = (
	period: Pick<TCurrentAcademicPeriod, 'startDate' | 'endDate'>,
	year: number
) => {
	const yearStart = Date.UTC(year, 0, 1);
	const yearEnd = Date.UTC(year, 11, 31, 23, 59, 59);
	const yearSpan = yearEnd - yearStart;

	const start = parsePeriodDate(period.startDate);
	const end = parsePeriodDate(period.endDate);

	const clampedStart = Math.min(
		Math.max(start ? start.getTime() : yearStart, yearStart),
		yearEnd
	);
	const clampedEnd = Math.min(
		Math.max(
			end ? end.getTime() : clampedStart + DAY_IN_MS,
			clampedStart + DAY_IN_MS
		),
		yearEnd
	);

	const leftPct = ((clampedStart - yearStart) / yearSpan) * 100;
	const widthPct = ((clampedEnd - clampedStart) / yearSpan) * 100;

	return {
		leftPct: Math.min(100, Math.max(0, leftPct)),
		widthPct: Math.min(100 - leftPct, Math.max(2, widthPct)),
	};
};

export const getYearProgressPct = (year: number, today: Date = new Date()) => {
	const yearStart = Date.UTC(year, 0, 1);
	const yearEnd = Date.UTC(year, 11, 31, 23, 59, 59);
	const clamped = Math.min(Math.max(today.getTime(), yearStart), yearEnd);

	return ((clamped - yearStart) / (yearEnd - yearStart)) * 100;
};

