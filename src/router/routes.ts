import type { RouteRecordRaw } from 'vue-router';
import { index, ValidationPage, StatisticsPage, HomePage } from '@/pages';
import { LoginPage } from '@/pages';

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    component: () => LoginPage,
  },
  {
    path: '/',
    component: index,
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        component: HomePage,
      },
      {
        path: 'validation',
        component: ValidationPage,
      },
      {
        path: 'stats',
        component: StatisticsPage,
      },
    ],
  },
];

export default routes;
