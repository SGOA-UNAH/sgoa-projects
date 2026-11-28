import React from 'react';
import { type RouteObject } from 'react-router-dom';
import { FormPageSkeleton } from '@shared/components';

const CreateUserLazy = React.lazy(() =>
	import('../pages/CreateUser').then(module => ({
		default: module.CreateUser,
	}))
);

export const usersRoutes: RouteObject[] = [
	{
		path: 'new',
		element: (
			<React.Suspense fallback={<FormPageSkeleton />}>
				<CreateUserLazy />
			</React.Suspense>
		),
	},
];
