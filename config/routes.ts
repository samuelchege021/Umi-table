// config/routes.ts
export default [
  {
    path: '/',
    component: '@/layouts/AppLayout',
    routes: [
      { path: '/', redirect: '/stocks-analysis' },
      { path: '/stocks-analysis', component: '@/pages/StocksAnalysis' },
      // { path: '/orders', component: '@/pages/Orders' },
      // { path: '/receipts', component: '@/pages/Receipts' },
      // { path: '/user-profiles', component: '@/pages/UserProfiles' },
    ],
  },
];
