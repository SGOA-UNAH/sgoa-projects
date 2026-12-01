import LogoUNAH from '/logo-unah-4.png';
import { useFormik } from 'formik';
import {
	ArrowLeft,
	EyeIcon,
	EyeOff,
	GraduationCap,
	Lock,
	KeyRound,
} from 'lucide-react';
import { useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { resetPasswordSchema } from '../schemas';
import { TResetPassword, useResetPassword } from '@api/auth';
import { Button, Error, errorsFormik, useShowPassword } from '@shared';

export const ResetPassword = () => {
	const { showPassword, handleShowPassword } = useShowPassword({
		password: false,
		passwordConfirm: false,
	});

	const [params] = useSearchParams();
	const navigate = useNavigate();
	const { mutateAsync, isError } = useResetPassword();

	const token = params.get('token');

	useEffect(() => {
		// if (!params.get("token")) navigate(`/auth/login`);
		if (!token) navigate(`/auth/login`);
	}, [params]);

	const {
		values,
		setValues,
		errors,
		handleSubmit,
		handleChange,
		handleBlur,
		touched,
	} = useFormik<TResetPassword>({
		initialValues: {
			password: '',
			passwordConfirm: '',
		},
		onSubmit: values => onSubmitting(values),
		validate: values => {
			const result = resetPasswordSchema.safeParse(values);

			if (result.success) return;

			return errorsFormik<TResetPassword>(result);
		},
	});

	const onSubmitting = async (values: TResetPassword) => {
		if (!token) return navigate(`/auth/login`);

		await mutateAsync({
			...values,
			token,
		});

		navigate(`/auth/login`);

		setValues({
			password: '',
			passwordConfirm: '',
		});
	};

	useEffect(() => {
		if (isError) navigate(`/auth/login`);
	}, [isError]);

	return (
		<div className="grid lg:grid-cols-2 h-screen">
			{/* Logo */}
			<div className="relative flex items-center justify-center overflow-hidden bg-linear-to-br from-primary via-[#1a5c8a] to-[#0d3556] min-h-[8vh] lg:min-h-auto">
				<div className="absolute inset-0 opacity-10">
					<svg
						className="w-full h-full"
						xmlns="http://www.w3.org/2000/svg"
					>
						<defs>
							<pattern
								id="grid"
								width="40"
								height="40"
								patternUnits="userSpaceOnUse"
							>
								<path
									d="M 40 0 L 0 0 0 40"
									fill="none"
									stroke="white"
									strokeWidth="0.5"
								/>
							</pattern>
						</defs>
						<rect width="100%" height="100%" fill="url(#grid)" />
					</svg>
				</div>

				<div className="relative z-10 flex items-center gap-4 px-4 py-2 text-left sm:p-6 md:p-8 lg:flex-col lg:gap-0 lg:text-center animate-in slide-up">
					<div className="shrink-0 lg:mb-6 lg:p-4">
						<img
							src={LogoUNAH}
							alt="Logo UNAH"
							className="w-16 h-auto object-contain sm:w-20 lg:w-35"
						/>
					</div>

					<div className="min-w-0 flex-1 lg:flex-none">
						<h1 className="text-3xl sm:text-4xl lg:text-5xl font-display text-white mb-1 md:mb-4 tracking-tight">
							SGOA UNAH
						</h1>

						<p className="text-white/80 text-base sm:text-lg lg:text-xl font-sans max-w-md leading-relaxed lg:px-4">
							Sistema de Gestión y <br />
							Organización Académica
						</p>
					</div>

					<div className="hidden lg:flex mt-6 md:mt-8 items-center gap-2 text-white/60 text-xs md:text-sm">
						<GraduationCap className="w-4 h-4" />
						<span className="hidden sm:inline">
							Universidad Nacional Autónoma de Honduras
						</span>
						<span className="sm:hidden">UNAH</span>
					</div>
				</div>
			</div>

			{/* Formulario */}
			<div className="bg-background flex flex-col items-center justify-center p-4 pt-0 sm:p-6 md:p-8">
				<div className="w-full max-w-md animate-in slide-up stagger-2">
					<div className="p-6 pt-0 sm:p-8">
						<div className="mt-0 mb-8 text-center sm:my-8">
							<h2 className="text-2xl sm:text-3xl font-display text-foreground mb-2">
								Restablecer contraseña
							</h2>
							<p className="text-muted-foreground text-sm">
								Ingresa tu nueva contraseña para continuar
							</p>
						</div>

						<form onSubmit={handleSubmit} className="space-y-2">
							<div className="space-y-1.5">
								<label
									htmlFor="password"
									className="text-sm font-medium text-foreground"
								>
									Nueva contraseña
								</label>
								<div className="relative">
									<Lock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground/60" />
									<input
										id="password"
										name="password"
										className="w-full h-11 pl-10 pr-12 bg-card border border-border rounded-lg
											outline-none text-foreground placeholder:text-muted-foreground/60
											font-medium transition-all duration-200
											focus:border-primary focus:ring-2 focus:ring-primary/20 focus:shadow-lg focus:shadow-primary/10
											hover:border-border-strong"
										placeholder="••••••••"
										type={
											showPassword.password
												? 'text'
												: 'password'
										}
										autoComplete="new-password"
										value={values.password ?? undefined}
										onChange={handleChange}
										onBlur={handleBlur}
									/>
									<Button
										type="button"
										onClick={() =>
											handleShowPassword('password')
										}
										className="absolute right-1 top-1/2 -translate-y-1/2 h-9 w-9 text-muted-foreground hover:text-primary transition-colors"
										variant="ghost"
										size="icon"
									>
										{showPassword.password ? (
											<EyeOff className="w-4 h-4" />
										) : (
											<EyeIcon className="w-4 h-4" />
										)}
									</Button>
								</div>
								{touched.password && errors.password && (
									<Error
										error={errors.password}
										breakLine={false}
										className="text-destructive ml-1 text-xs"
									/>
								)}
							</div>

							<div className="space-y-1.5">
								<label
									htmlFor="passwordConfirm"
									className="text-sm font-medium text-foreground"
								>
									Confirmar contraseña
								</label>
								<div className="relative">
									<Lock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground/60" />
									<input
										id="passwordConfirm"
										name="passwordConfirm"
										className="w-full h-11 pl-10 pr-12 bg-card border border-border rounded-lg
											outline-none text-foreground placeholder:text-muted-foreground/60
											font-medium transition-all duration-200
											focus:border-primary focus:ring-2 focus:ring-primary/20 focus:shadow-lg focus:shadow-primary/10
											hover:border-border-strong"
										placeholder="••••••••"
										type={
											showPassword.passwordConfirm
												? 'text'
												: 'password'
										}
										autoComplete="new-password"
										value={
											values.passwordConfirm ?? undefined
										}
										onChange={handleChange}
										onBlur={handleBlur}
									/>
									<Button
										type="button"
										onClick={() =>
											handleShowPassword(
												'passwordConfirm'
											)
										}
										className="absolute right-1 top-1/2 -translate-y-1/2 h-9 w-9 text-muted-foreground hover:text-primary transition-colors"
										variant="ghost"
										size="icon"
									>
										{showPassword.passwordConfirm ? (
											<EyeOff className="w-4 h-4" />
										) : (
											<EyeIcon className="w-4 h-4" />
										)}
									</Button>
								</div>
								{touched.passwordConfirm &&
									errors.passwordConfirm && (
										<Error
											error={errors.passwordConfirm}
											breakLine={false}
											className="text-destructive ml-1 text-xs"
										/>
									)}
							</div>

							<div className="flex justify-center">
								<Link
									to="/auth/login"
									className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors px-2 -mr-2 py-1"
								>
									<ArrowLeft className="size-4" />
									Volver a iniciar sesión
								</Link>
							</div>

							<Button
								type="submit"
								className="w-full h-11 mt-1 bg-primary hover:bg-primary-hover hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-0.5 active:translate-y-0 text-base"
								variant="default"
							>
								<KeyRound className="size-4" />
								Guardar cambios
							</Button>
						</form>
						<p className="mt-8 text-center text-xs text-muted-foreground">
							© 2025 Carrera de Ingeniería en Sistemas
						</p>
					</div>
				</div>
			</div>
		</div>
	);
};
