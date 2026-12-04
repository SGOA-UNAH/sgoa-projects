import { TPosition } from '@api/positions';
import { useGetAllMyCoordinations } from '@api/teachers';
import { ICreateUserProps } from '@api/users';
import { Error, InlineFormSkeleton } from '@shared/components';
import { getUniqueCenters } from '@shared/utils';
import { useEffect, useMemo } from 'react';

export const SelectCenterDepartments = ({
	touched,
	values,
	setValues,
	errors,
	handleBlur,
}: ICreateUserProps) => {
	const currentUserCoordinationsInfo = useGetAllMyCoordinations();
	const isLoading = currentUserCoordinationsInfo.isLoading;

	const uniqueCenters = useMemo(
		() =>
			currentUserCoordinationsInfo.data
				? getUniqueCenters(
						currentUserCoordinationsInfo.data as unknown as TPosition[]
					)
				: [],
		[currentUserCoordinationsInfo.data]
	);

	const positionsByCenter = useMemo(
		() =>
			currentUserCoordinationsInfo.data?.filter(
				p => p.center.id === values.centerId
			) ?? [],
		[currentUserCoordinationsInfo.data, values.centerId]
	);

	useEffect(() => {
		if (!positionsByCenter.length) return;

		const isCurrentValid = positionsByCenter.some(
			p => p.centerDepartmentId === values.centerDepartmentId
		);
		if (!values.centerDepartmentId || !isCurrentValid) {
			setValues(prev => ({
				...prev,
				centerDepartmentId:
					positionsByCenter[0].centerDepartmentId,
			}));
		}
	}, [positionsByCenter, values.centerDepartmentId, setValues]);

	if (isLoading) return <InlineFormSkeleton fields={2} className="mt-6" />;

	const hasCenter = Boolean(values.centerId);

	return (
		<>
			<div className="mt-6">
				<label className="block mb-2 font-bold" htmlFor="center">
					Centro
				</label>
				<select
					id="center"
					name="centerId"
					className="w-full bg-gray-100 shadow-md rounded-md px-2 py-2 outline-none"
					value={values.centerId || ''}
					onChange={e => {
						const centerId = e.target.value;
						const firstDepartmentId =
							currentUserCoordinationsInfo.data?.find(
								p => p.center.id === centerId
							)?.centerDepartmentId ?? '';

						setValues(prev => ({
							...prev,
							centerId,
							centerDepartmentId: firstDepartmentId,
						}));
					}}
					onBlur={handleBlur}
				>
					<option value="" disabled>
						Seleccione
					</option>
					{uniqueCenters.map(center => (
						<option key={center.id} value={center.id}>
							{center.name}
						</option>
					))}
				</select>
				{touched.centerId && errors.centerId && (
					<Error error={errors.centerId} />
				)}
			</div>

			<div className="mt-6">
				<label className="block mb-2 font-bold" htmlFor="department">
					Departamento
				</label>
				<select
					id="department"
					name="centerDepartmentId"
					className="w-full bg-gray-100 shadow-md rounded-md px-2 py-2 outline-none disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-500 disabled:shadow-none"
					value={
						hasCenter ? values.centerDepartmentId || '' : ''
					}
					disabled={!hasCenter}
					aria-disabled={!hasCenter}
					onChange={e => {
						const centerDepartmentId = e.target.value;
						setValues(prev => ({
							...prev,
							centerDepartmentId,
						}));
					}}
					onBlur={handleBlur}
				>
					<option value="" disabled>
						{hasCenter
							? 'Seleccione'
							: 'Seleccione un centro primero'}
					</option>
					{positionsByCenter.map(
						({ centerDepartmentId, department }) => (
							<option
								key={centerDepartmentId}
								value={centerDepartmentId}
							>
								{department.name}
							</option>
						)
					)}
				</select>
				{touched.centerDepartmentId && errors.centerDepartmentId && (
					<Error error={errors.centerDepartmentId} />
				)}
			</div>
		</>
	);
};
