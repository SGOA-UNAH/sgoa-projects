import { AxiosResponse } from 'axios';
import { IResponse } from '../interfaces';

export enum ESwalIcons {
	SUCCESS = 'success',
	ERROR = 'error',
}

const getSwal = async () => {
	const module = await import('sweetalert2');
	return module.default;
};

export const genericAlert = async (
	title: string,
	icon: ESwalIcons = ESwalIcons.SUCCESS,
	timer: number = 5000
) => {
	const Swal = await getSwal();
	return Swal.fire({
		position: 'bottom-start',
		icon,
		html: title,
		showConfirmButton: false,
		showCloseButton: true,
		closeButtonAriaLabel: 'Cerrar notificación',
		timer: Math.max(timer, 5000),
		timerProgressBar: true,
		toast: true,
		background:
			'linear-gradient(135deg, #fde047 0%, #f4d434 55%, #facc15 100%)',
		color: '#123a5a',
		iconColor: '#123a5a',
		customClass: {
			popup: 'sgoa-toast',
			title: 'sgoa-toast-title',
			htmlContainer: 'sgoa-toast-text',
			icon: 'sgoa-toast-icon',
			closeButton: 'sgoa-toast-close',
			timerProgressBar: 'sgoa-toast-progress',
		},
		showClass: { popup: 'sgoa-toast-in' },
		hideClass: { popup: 'sgoa-toast-out' },
	});
};

export const alertSuccess = async (res: AxiosResponse<IResponse<unknown>>) =>
	genericAlert(res.data.message);

export interface IApiError {
	message: string;
	statusCode?: number;
}

export const alertError = async (error: unknown) => {
	const message =
		(error as { response?: { data?: IApiError } })?.response?.data
			?.message ??
		(error as IApiError)?.message ??
		'Ha ocurrido un error inesperado';

	await genericAlert(message, ESwalIcons.ERROR, 3000);
};
