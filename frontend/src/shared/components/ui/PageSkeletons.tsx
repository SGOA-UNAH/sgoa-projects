import { cn } from '@config/lib';
import {
	Skeleton,
	SkeletonButton,
	SkeletonCard,
	SkeletonCircle,
	SkeletonInput,
	SkeletonTable,
} from './Skeleton';

interface PageSkeletonProps {
	className?: string;
}

export function SkeletonTabs({
	count = 4,
	className,
}: PageSkeletonProps & { count?: number }) {
	return (
		<div className={cn('flex flex-wrap gap-2', className)}>
			{Array.from({ length: count }).map((_, index) => (
				<Skeleton
					key={index}
					className="h-9 w-24 rounded-full sm:w-28"
				/>
			))}
		</div>
	);
}

export function PageHeaderSkeleton({
	withAction = true,
	className,
}: PageSkeletonProps & { withAction?: boolean }) {
	return (
		<div
			className={cn(
				'mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between',
				className
			)}
		>
			<div className="space-y-2">
				<Skeleton className="h-7 w-64 max-w-full rounded" />
				<Skeleton className="h-4 w-96 max-w-full rounded" />
			</div>
			{withAction && <Skeleton className="h-9 w-36 rounded-md" />}
		</div>
	);
}

export function FilterBarSkeleton({
	fields = 3,
	withAction = false,
	className,
}: PageSkeletonProps & { fields?: number; withAction?: boolean }) {
	return (
		<div
			className={cn(
				'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4',
				className
			)}
		>
			{Array.from({ length: fields }).map((_, index) => (
				<div key={index} className="space-y-2">
					<Skeleton className="h-4 w-20 rounded" />
					<SkeletonInput />
				</div>
			))}
			{withAction && (
				<div className="flex items-end">
					<Skeleton className="h-10 w-36 rounded-md" />
				</div>
			)}
		</div>
	);
}

export function SectionCardSkeleton({
	fields = 4,
	className,
}: PageSkeletonProps & { fields?: number }) {
	return (
		<div
			className={cn(
				'rounded-xl border border-card-border bg-card p-5 shadow-sm sm:p-6',
				className
			)}
		>
			<div className="mb-4 flex items-center gap-2.5">
				<Skeleton className="size-9 rounded-lg" />
				<Skeleton className="h-5 w-40 max-w-full rounded" />
			</div>
			<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
				{Array.from({ length: fields }).map((_, index) => (
					<div key={index} className="space-y-2">
						<Skeleton className="h-3 w-24 rounded" />
						<Skeleton className="h-4 w-36 max-w-full rounded" />
					</div>
				))}
			</div>
		</div>
	);
}

export function SectionCardsSkeleton({
	count = 3,
	fields = 3,
	className,
}: PageSkeletonProps & { count?: number; fields?: number }) {
	return (
		<div className={cn('space-y-6', className)}>
			{Array.from({ length: count }).map((_, index) => (
				<SectionCardSkeleton key={index} fields={fields} />
			))}
		</div>
	);
}

export function ListPageSkeleton({
	columns = 5,
	rows = 5,
	filters = 3,
	withAction = true,
	className,
}: PageSkeletonProps & {
	columns?: number;
	rows?: number;
	filters?: number;
	withAction?: boolean;
}) {
	return (
		<div
			className={cn('pb-8 sm:pb-12', className)}
			aria-busy="true"
			aria-label="Cargando contenido"
		>
			<PageHeaderSkeleton withAction={withAction} />
			{filters > 0 && (
				<FilterBarSkeleton fields={filters} className="mb-4" />
			)}
			<div className="overflow-x-auto rounded-lg shadow-md">
				<div className="hidden md:block">
					<SkeletonTable columns={columns} rows={rows} />
				</div>
				<div className="space-y-3 p-4 md:hidden">
					{Array.from({ length: 3 }).map((_, index) => (
						<SkeletonCard
							key={index}
							fields={Math.min(columns, 5)}
							showNumber={false}
						/>
					))}
				</div>
			</div>
		</div>
	);
}

export function DetailPageSkeleton({
	className,
}: PageSkeletonProps) {
	return (
		<div
			className={cn('mx-auto max-w-6xl pb-8 sm:pb-12', className)}
			aria-busy="true"
			aria-label="Cargando detalle"
		>
			<div className="overflow-hidden rounded-xl border border-card-border bg-card shadow-sm">
				<header className="border-b border-card-border px-5 py-5 sm:px-8 sm:py-6">
					<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
						<div className="min-w-0 space-y-3">
							<div className="flex flex-wrap items-center gap-2.5">
								<Skeleton className="h-8 w-56 max-w-full rounded" />
								<Skeleton className="h-6 w-20 rounded-full" />
							</div>
							<Skeleton className="h-4 w-72 max-w-full rounded" />
						</div>
						<div className="flex flex-wrap gap-2">
							<Skeleton className="h-9 w-24 rounded-md" />
							<Skeleton className="h-9 w-36 rounded-md" />
							<Skeleton className="h-9 w-24 rounded-md" />
						</div>
					</div>
				</header>
				<div className="space-y-6 p-5 sm:p-8">
					<div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
						<div className="space-y-6 lg:col-span-2">
							<SectionCardSkeleton fields={4} />
							<SectionCardSkeleton fields={8} />
							<SectionCardSkeleton fields={2} />
						</div>
						<div className="space-y-6">
							<SectionCardSkeleton fields={3} />
							<SectionCardSkeleton fields={2} />
						</div>
					</div>
					<SectionCardSkeleton fields={6} />
				</div>
			</div>
		</div>
	);
}

export function FormPageSkeleton({
	fields = 8,
	titleWidth = 'w-56',
	className,
}: PageSkeletonProps & { fields?: number; titleWidth?: string }) {
	return (
		<div
			className={cn(
				'm-auto mb-8 h-fit w-full max-w-4xl rounded bg-white p-6 shadow-md sm:p-10',
				className
			)}
			aria-busy="true"
			aria-label="Cargando formulario"
		>
			<Skeleton className={cn('h-7 rounded', titleWidth)} />
			<Skeleton className="mt-2 mb-6 h-4 w-72 max-w-full rounded" />
			<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
				{Array.from({ length: fields }).map((_, index) => (
					<div key={index} className="space-y-2">
						<Skeleton className="h-4 w-24 rounded" />
						<SkeletonInput />
					</div>
				))}
			</div>
			<div className="mt-6 flex justify-end gap-2">
				<Skeleton className="h-9 w-24 rounded-md" />
				<Skeleton className="h-9 w-36 rounded-md" />
			</div>
		</div>
	);
}

export function InfoHeaderSkeleton({
	className,
}: PageSkeletonProps) {
	return (
		<div
			className={cn('mb-6 space-y-2', className)}
			aria-busy="true"
			aria-label="Cargando información"
		>
			<Skeleton className="h-7 w-72 max-w-full rounded" />
			<Skeleton className="h-4 w-48 max-w-full rounded" />
			<Skeleton className="h-4 w-40 max-w-full rounded" />
			<Skeleton className="h-4 w-56 max-w-full rounded" />
			<div className="mt-4 space-y-2">
				<Skeleton className="h-4 w-48 rounded" />
				<Skeleton className="h-10 w-full rounded-lg sm:w-72" />
			</div>
		</div>
	);
}

export function DashboardPageSkeleton({
	tabs = 6,
	columns = 6,
	rows = 5,
	filters = 3,
	className,
}: PageSkeletonProps & {
	tabs?: number;
	columns?: number;
	rows?: number;
	filters?: number;
}) {
	return (
		<div
			className={cn('pb-8 sm:pb-12', className)}
			aria-busy="true"
			aria-label="Cargando panel"
		>
			<InfoHeaderSkeleton />
			<div className="mt-4 sm:mt-8">
				<SkeletonTabs count={tabs} className="mb-4 sm:mb-6" />
				{filters > 0 && (
					<FilterBarSkeleton fields={filters} className="mb-4" />
				)}
				<div className="rounded-xl border border-card-border bg-card p-4 shadow-sm">
					<div className="hidden md:block">
						<SkeletonTable columns={columns} rows={rows} />
					</div>
					<div className="space-y-3 md:hidden">
						{Array.from({ length: 3 }).map((_, index) => (
							<SkeletonCard
								key={index}
								fields={Math.min(columns, 5)}
								showNumber={false}
							/>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}

export function ReportPageSkeleton({
	tabs = 0,
	columns = 6,
	rows = 5,
	className,
}: PageSkeletonProps & {
	tabs?: number;
	columns?: number;
	rows?: number;
}) {
	return (
		<div
			className={cn('space-y-5', className)}
			aria-busy="true"
			aria-label="Cargando informe"
		>
			<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
				<Skeleton className="h-7 w-96 max-w-full rounded" />
				<Skeleton className="h-9 w-28 rounded-md" />
			</div>
			<div className="flex flex-col gap-2 sm:flex-row">
				<Skeleton className="h-9 w-10 rounded-md" />
				<Skeleton className="h-9 w-44 rounded-md" />
				<Skeleton className="h-9 w-36 rounded-md" />
			</div>
			{tabs > 0 && <SkeletonTabs count={tabs} />}
			<div className="rounded-lg bg-white p-4">
				<div className="hidden md:block">
					<SkeletonTable columns={columns} rows={rows} />
				</div>
				<div className="space-y-3 md:hidden">
					{Array.from({ length: 3 }).map((_, index) => (
						<SkeletonCard
							key={index}
							fields={Math.min(columns, 5)}
							showNumber={false}
						/>
					))}
				</div>
			</div>
		</div>
	);
}

export function PlanificationPageSkeleton({
	columns = 16,
	rows = 5,
	className,
}: PageSkeletonProps & { columns?: number; rows?: number }) {
	return (
		<div
			className={cn('space-y-6', className)}
			aria-busy="true"
			aria-label="Cargando planificación"
		>
			<div className="flex flex-col items-center gap-2">
				<Skeleton className="h-6 w-64 max-w-full rounded" />
				<Skeleton className="h-5 w-72 max-w-full rounded" />
				<Skeleton className="h-4 w-80 max-w-full rounded" />
			</div>
			<div className="flex flex-wrap justify-center gap-4">
				<Skeleton className="h-9 w-24 rounded-md" />
				<Skeleton className="h-9 w-32 rounded-md" />
				<Skeleton className="h-9 w-44 rounded-md" />
			</div>
			<div className="w-full overflow-x-auto px-5 py-2">
				<div className="overflow-hidden rounded-md shadow-md">
					<div className="hidden md:block">
						<SkeletonTable columns={columns} rows={rows} />
					</div>
					<div className="space-y-3 p-4 md:hidden">
						{Array.from({ length: 3 }).map((_, index) => (
							<SkeletonCard
								key={index}
								fields={6}
								showNumber={false}
							/>
						))}
					</div>
				</div>
			</div>
			<div className="flex justify-center">
				<Skeleton className="h-10 w-48 rounded-md" />
			</div>
		</div>
	);
}

export function ModalFormSkeleton({
	fields = 8,
	className,
}: PageSkeletonProps & { fields?: number }) {
	return (
		<div
			className={cn('flex flex-col gap-4 p-2', className)}
			aria-busy="true"
			aria-label="Cargando formulario"
		>
			<div className="space-y-2">
				<Skeleton className="h-6 w-56 max-w-full rounded" />
				<Skeleton className="h-4 w-72 max-w-full rounded" />
			</div>
			<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
				{Array.from({ length: fields }).map((_, index) => (
					<div key={index} className="space-y-2">
						<Skeleton className="h-4 w-24 rounded" />
						<SkeletonInput />
					</div>
				))}
			</div>
			<div className="flex justify-end gap-2">
				<Skeleton className="h-9 w-24 rounded-md" />
				<Skeleton className="h-9 w-36 rounded-md" />
			</div>
		</div>
	);
}

export function ModalDetailSkeleton({
	fields = 4,
	className,
}: PageSkeletonProps & { fields?: number }) {
	return (
		<div
			className={cn('space-y-4 p-2', className)}
			aria-busy="true"
			aria-label="Cargando detalle"
		>
			<div className="space-y-2">
				<Skeleton className="h-6 w-64 max-w-full rounded" />
				<Skeleton className="h-4 w-40 max-w-full rounded" />
			</div>
			<div className="space-y-3">
				{Array.from({ length: fields }).map((_, index) => (
					<div key={index} className="space-y-2">
						<Skeleton className="h-4 w-28 rounded" />
						<SkeletonInput />
					</div>
				))}
			</div>
			<div className="flex justify-end border-t border-border/50 pt-4">
				<Skeleton className="h-9 w-24 rounded-md" />
			</div>
		</div>
	);
}

export function ModalTableSkeleton({
	columns = 5,
	rows = 6,
	className,
}: PageSkeletonProps & { columns?: number; rows?: number }) {
	return (
		<div
			className={cn('space-y-4 p-2', className)}
			aria-busy="true"
			aria-label="Cargando permisos"
		>
			<div className="space-y-2">
				<Skeleton className="h-6 w-56 max-w-full rounded" />
				<Skeleton className="h-4 w-full rounded" />
				<Skeleton className="h-4 w-3/4 rounded" />
			</div>
			<div className="rounded-lg border border-border/50 p-3">
				<SkeletonTable columns={columns} rows={rows} />
			</div>
			<div className="flex justify-end gap-2">
				<Skeleton className="h-9 w-24 rounded-md" />
				<Skeleton className="h-9 w-32 rounded-md" />
			</div>
		</div>
	);
}

export function ModalListSkeleton({
	rows = 5,
	className,
}: PageSkeletonProps & { rows?: number }) {
	return (
		<div
			className={cn('space-y-4 p-2', className)}
			aria-busy="true"
			aria-label="Cargando registros"
		>
			<div className="space-y-2">
				<Skeleton className="h-6 w-48 max-w-full rounded" />
				<Skeleton className="h-4 w-72 max-w-full rounded" />
			</div>
			<div className="space-y-2">
				{Array.from({ length: rows }).map((_, index) => (
					<Skeleton key={index} className="h-11 w-full rounded-sm" />
				))}
			</div>
		</div>
	);
}

export function InlineFormSkeleton({
	fields = 2,
	className,
}: PageSkeletonProps & { fields?: number }) {
	return (
		<div
			className={cn('grid grid-cols-1 gap-4', className)}
			aria-busy="true"
			aria-label="Cargando opciones"
		>
			{Array.from({ length: fields }).map((_, index) => (
				<div key={index} className="space-y-2">
					<Skeleton className="h-4 w-24 rounded" />
					<SkeletonInput />
				</div>
			))}
		</div>
	);
}

export function HomePageSkeleton({
	className,
}: PageSkeletonProps) {
	return (
		<div
			className={cn(
				'mx-auto mt-4 mb-8 max-w-4xl px-3 sm:mt-6 sm:px-4 md:mt-8 md:mb-12',
				className
			)}
			aria-busy="true"
			aria-label="Cargando información personal"
		>
			<div className="mb-6 text-center sm:mb-8 md:mb-10">
				<Skeleton className="mx-auto h-9 w-72 max-w-full rounded" />
				<Skeleton className="mx-auto mt-3 h-4 w-80 max-w-full rounded" />
			</div>
			<div className="overflow-hidden rounded-xl border border-card-border bg-card shadow-lg shadow-primary/5 md:rounded-2xl">
				<div className="bg-primary/20 px-4 py-5 sm:px-6 sm:py-6 md:px-8">
					<div className="flex items-center gap-3 sm:gap-4">
						<Skeleton className="size-12 rounded-xl bg-white/30 sm:size-14 md:size-16 md:rounded-2xl" />
						<div className="space-y-2">
							<Skeleton className="h-5 w-48 max-w-full rounded bg-white/30" />
							<Skeleton className="h-4 w-32 max-w-full rounded bg-white/30" />
						</div>
					</div>
				</div>
				<div className="p-4 sm:p-6 md:p-8">
					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
						{Array.from({ length: 6 }).map((_, index) => (
							<SkeletonCard
								key={index}
								fields={2}
								showNumber={false}
							/>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}

export function NavbarSkeleton() {
	return (
		<nav className="Navbar-style sticky top-0 z-50 flex w-full items-center justify-between px-3 py-2 md:px-8 md:py-3">
			<Skeleton className="h-6 w-32 rounded bg-white/30" />
			<div className="flex items-center gap-3">
				<Skeleton className="hidden h-4 w-20 rounded bg-white/30 md:block" />
				<SkeletonCircle size="sm" className="bg-white/30" />
			</div>
		</nav>
	);
}

export function AppShellSkeleton() {
	return (
		<div
			className="min-h-screen bg-background"
			aria-busy="true"
			aria-label="Cargando aplicación"
		>
			<NavbarSkeleton />
			<div className="min-h-screen pt-6 pb-12 sm:pt-8 lg:pt-10 lg:pb-16 xl:pt-12">
				<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
					<ListPageSkeleton columns={5} rows={5} filters={3} />
				</div>
			</div>
		</div>
	);
}

export function AuthPageSkeleton() {
	return (
		<div
			className="flex min-h-screen items-center justify-center bg-background p-4"
			aria-busy="true"
			aria-label="Cargando inicio de sesión"
		>
			<div className="w-full max-w-md space-y-6 rounded-2xl border border-card-border bg-card p-8 shadow-lg">
				<div className="flex justify-center">
					<SkeletonCircle size="xl" />
				</div>
				<div className="space-y-2 text-center">
					<Skeleton className="mx-auto h-7 w-48 max-w-full rounded" />
					<Skeleton className="mx-auto h-4 w-64 max-w-full rounded" />
				</div>
				<div className="space-y-4">
					<SkeletonInput />
					<SkeletonInput />
					<SkeletonButton width="w-full" />
				</div>
			</div>
		</div>
	);
}
