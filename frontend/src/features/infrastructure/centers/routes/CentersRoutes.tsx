import React from 'react';
import { Navigate, type RouteObject } from 'react-router-dom';
import { ListPageSkeleton } from '@shared/components';

const ListCentersLazy = React.lazy(() =>
	import('../pages').then(module => ({ default: module.ListCenters }))
);

export const centersRoutes: RouteObject[] = [
	{
		path: '',
		element: (
			<React.Suspense fallback={<ListPageSkeleton columns={2} />}>
				<ListCentersLazy />
			</React.Suspense>
		),
	},
	{
		path: '*',
		element: <Navigate to="/infrastructure/centers" replace />,
	},
];
