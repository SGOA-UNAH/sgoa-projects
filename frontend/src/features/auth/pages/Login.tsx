import LogoUNAH from '/logo-unah-4.png';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import {
	EyeIcon,
	EyeOff,
	GraduationCap,
	Lock,
	LogIn,
	Mail,
} from 'lucide-react';
import { loginSchema } from '../schemas';
import { IAuthLogin, useForgotPassword } from '@api/auth';
import { useAuth } from '@config';
import {
	Button,
	Error,
	errorsFormik,
	ESwalIcons,
	genericAlert,
	useShowPassword,
} from '@shared';

type ForgotPasswordAction = (variables: { email: string }) => Promise<unknown>;

const askEmail = async (action: ForgotPasswordAction) => {
	const Swal = (await import('sweetalert2')).default;
	let isLoading = false;

	const setLoading = (loading: boolean) => {
		const confirmButton = Swal.getConfirmButton();
		const cancelButton = Swal.getCancelButton();

		if (loading) {
			if (confirmButton) {
				confirmButton.dataset.originalHtml = confirmButton.innerHTML;
				confirmButton.innerHTML = `
					<span class="inline-flex items-center gap-2">
						<span class="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"></span>
						Enviando...
					</span>
				`;
				confirmButton.disabled = true;
				confirmButton.style.opacity = '1';
			}

			cancelButton?.setAttribute('disabled', 'true');
			return;
		}

		if (confirmButton) {
			if (confirmButton.dataset.originalHtml) {
				confirmButton.innerHTML = confirmButton.dataset.originalHtml;
				delete confirmButton.dataset.originalHtml;
			}

			confirmButton.disabled = false;
			confirmButton.style.opacity = '';
		}

		cancelButton?.removeAttribute('disabled');
	};

	await Swal.fire({
		title: 'Recuperar contraseña',
		input: 'email',
		inputLabel: 'Ingresa tu correo electrónico',
		inputPlaceholder: 'correo@ejemplo.com',
		showCancelButton: true,
		confirmButtonText: 'Enviar',
		cancelButtonText: 'Cancelar',
		allowOutsideClick: () => !isLoading,
		allowEscapeKey: () => !isLoading,
		allowEnterKey: () => !isLoading,
		customClass: {
			container: 'container-blur',
			title: '!text-2xl/2 !m-5',
			confirmButton:
				'bg-accent mt-3 p-2 font-medium text-gray-700 rounded-md m-2 cursor-pointer',
			cancelButton:
				'bg-gray-300 mt-3 p-2 font-medium text-gray-700 rounded-md m-2 cursor-pointer',
		},
		buttonsStyling: false,
		inputValidator: value => {
			if (!value) return 'El correo es obligatorio';

			if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
				return 'Correo inválido';

			return null;
		},
		preConfirm: async email => {
			if (isLoading) return false;

			isLoading = true;
			setLoading(true);

			try {
				await action({ email });
				return email;
			} catch {
				isLoading = false;
				setLoading(false);
				return false;
			}
		},
	});
};

export const Login = () => {
	const navigate = useNavigate();
	const { authState, login, cleanErrors } = useAuth();

	const { values, errors, touched, handleBlur, handleChange, handleSubmit } =
		useFormik<IAuthLogin>({
			initialValues: {
				email: '',
				password: '',
			},
			onSubmit: values => handleLogin(values),
			validateOnChange: true,
			validate: values => {
				const result = loginSchema.safeParse(values);

				if (result.success) return;

				return errorsFormik<IAuthLogin>(result);
			},
		});

	const { showPassword, handleShowPassword } = useShowPassword({
		password: false,
	});

	const { mutateAsync } = useForgotPassword();

	const handleLogin = async (values: IAuthLogin) => {
		const { email, password } = values;

		if (email.length < 3 && password.length < 3) return;

		try {
			await login({ email, password });

			const lastPath = localStorage.getItem('lastPath') || '/home';

			genericAlert('Inicio de sesion exitoso!');
			navigate(lastPath, { replace: true });
		} catch (error) {
			console.log('error: ', error);
		}
	};

	useEffect(() => {
		if (authState.errors) {
			genericAlert(authState.errors.toString(), ESwalIcons.ERROR);
			return cleanErrors(null);
		}
	}, [authState.errors]);

	useEffect(() => {
		if (authState.isAuthenticated) {
			const lastPath = localStorage.getItem('lastPath') || '/home';
			navigate(lastPath, { replace: true });
		}
	}, [authState.isAuthenticated]);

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
								¡Bienvenido!
							</h2>
							<p className="text-muted-foreground text-sm">
								Ingresa tus credenciales para continuar
							</p>
						</div>

						<form onSubmit={handleSubmit} className="space-y-2">
							<div className="space-y-1.5">
								<label
									htmlFor="email"
									className="text-sm font-medium text-foreground"
								>
									Correo electrónico
								</label>
								<div className="relative">
									<Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground/60" />
									<input
										id="email"
										name="email"
										className="w-full h-11 pl-10 pr-4 bg-card border border-border rounded-lg
											outline-none text-foreground placeholder:text-muted-foreground/60
											font-medium transition-all duration-200
											focus:border-primary focus:ring-2 focus:ring-primary/20 focus:shadow-lg focus:shadow-primary/10
											hover:border-border-strong"
										placeholder="correo@unah.hn"
										type="text"
										autoComplete="email"
										value={values.email}
										onChange={handleChange}
										onBlur={handleBlur}
										required
									/>
								</div>
								{touched.email && errors.email && (
									<Error
										error={errors.email}
										breakLine={false}
										className="text-destructive ml-1 text-xs"
									/>
								)}
							</div>

							<div className="space-y-1.5">
								<label
									htmlFor="password"
									className="text-sm font-medium text-foreground"
								>
									Contraseña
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
										autoComplete="current-password"
										value={values.password}
										onChange={handleChange}
										onBlur={handleBlur}
										required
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

							<div className="flex justify-center">
								<Button
									type="button"
									onClick={() => askEmail(mutateAsync)}
									className="text-muted-foreground hover:text-primary text-sm font-normal px-2 -mr-2"
									variant="ghost"
								>
									¿Olvidaste tu contraseña?
								</Button>
							</div>

							<Button
								type="submit"
								className="w-full h-11 mt-1 bg-primary hover:bg-primary-hover hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-0.5 active:translate-y-0 text-base"
								variant="default"
							>
								<LogIn className="size-4" />
								Iniciar Sesión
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
