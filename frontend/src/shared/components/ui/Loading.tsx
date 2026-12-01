import { GraduationCap } from 'lucide-react';
import { useId } from 'react';
import { createPortal } from 'react-dom';

const portalRoot = document.getElementById('portal-root') ?? document.body;

export const Loading = () => {
	const gradientId = useId().replace(/:/g, '');

	const loading = (
		<div
			className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background/80 backdrop-blur-md"
			role="status"
			aria-live="polite"
			aria-label="Cargando"
		>
			<div className="sgoa-loader">
				<span className="sgoa-loader-glow" />

				<svg
					className="sgoa-loader-ring"
					viewBox="0 0 100 100"
					aria-hidden="true"
				>
					<defs>
						<linearGradient
							id={gradientId}
							x1="0%"
							y1="0%"
							x2="100%"
							y2="100%"
						>
							<stop
								offset="0%"
								stopColor="var(--primary)"
							/>
							<stop
								offset="55%"
								stopColor="var(--primary-hover)"
							/>
							<stop offset="100%" stopColor="var(--accent)" />
						</linearGradient>
					</defs>

					<circle
						className="sgoa-loader-track"
						cx="50"
						cy="50"
						r="42"
					/>
					<circle
						className="sgoa-loader-arc"
						cx="50"
						cy="50"
						r="42"
						pathLength="100"
						stroke={`url(#${gradientId})`}
					/>
				</svg>

				<span className="sgoa-loader-core">
					<GraduationCap className="sgoa-loader-cap" />
				</span>
			</div>

			<p className="sgoa-loader-caption">Cargando...</p>
		</div>
	);

	return createPortal(loading, portalRoot);
};
