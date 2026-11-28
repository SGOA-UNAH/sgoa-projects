import React from 'react';
import { Navigate, type RouteObject } from 'react-router-dom';
import {
	DetailPageSkeleton,
	FormPageSkeleton,
	ListPageSkeleton,
} from '@shared/components';
import { ClassroomsRouter } from './ClassroomsRouter';

const ListClassroomsLazy = React.lazy(() =>
	import('../pages/ListClassrooms').then(module => ({
		default: module.ListClassrooms,
	}))
);

const CreateClassroomLazy = React.lazy(() =>
	import('../pages/CreateClassroom').then(module => ({
		default: module.CreateClassroom,
	}))
);

const EditClassroomLazy = React.lazy(() =>
	import('../pages/EditClassroom').then(module => ({
		default: module.EditClassroom,
	}))
);

const ViewClassroomLazy = React.lazy(() =>
	import('../pages/ViewClassroom').then(module => ({
		default: module.ViewClassroom,
	}))
);

export const classroomsRoutes: RouteObject[] = [
	{
		path: '',
		element: <ClassroomsRouter />,
		children: [
			{
				index: true,
				element: (
					<React.Suspense fallback={<ListPageSkeleton columns={6} />}>
						<ListClassroomsLazy />
					</React.Suspense>
				),
			},
			{
				path: 'new',
				element: (
					<React.Suspense fallback={<FormPageSkeleton />}>
						<CreateClassroomLazy />
					</React.Suspense>
				),
			},
			{
				path: 'edit/:id',
				element: (
					<React.Suspense fallback={<FormPageSkeleton />}>
						<EditClassroomLazy />
					</React.Suspense>
				),
			},
			{
				path: 'view/:id',
				element: (
					<React.Suspense fallback={<DetailPageSkeleton />}>
						<ViewClassroomLazy />
					</React.Suspense>
				),
			},
			{
				path: '*',
				element: <Navigate to="/infrastructure/classrooms" replace />,
			},
		],
	},
];
