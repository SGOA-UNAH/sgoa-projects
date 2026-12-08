import { cn } from '@config/lib';
import type { TPeriodStatus } from '../utils/periods.utils';

const STATUS_CONFIG: Record<
	TPeriodStatus,
	{ label: string; badge: string; dot: string }
> = {
	current: {
		label: 'En curso',
		badge: 'bg-green-50 text-green-700 ring-1 ring-green-600/20',
		dot: 'bg-green-500',
	},
	upcoming: {
		label: 'Próximo',
		badge: 'bg-blue-50 text-blue-700 ring-1 ring-blue-600/20',
		dot: 'bg-blue-500',
	},
	finished: {
		label: 'Finalizado',
		badge: 'bg-gray-100 text-gray-600 ring-1 ring-gray-400/20',
		dot: 'bg-gray-400',
	},
};

interface PeriodStatusBadgeProps {
	status: TPeriodStatus;
	className?: string;
}

export const PeriodStatusBadge = ({
	status,
	className,
}: PeriodStatusBadgeProps) => {
	const config = STATUS_CONFIG[status];

	return (
		<span
			className={cn(
				'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold',
				config.badge,
				className
			)}
		>
			<span className={cn('size-1.5 rounded-full', config.dot)} />
			{config.label}
		</span>
	);
};
