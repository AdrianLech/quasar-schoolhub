const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { 
        path: '', component: () => import('src/pages/StudentsPage.vue') ,
        name: 'Students',
      },
      {
        path: 'classes', component: () => import('src/pages/ClassesPage.vue'),
        name: 'Classes',
      },
    ],
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
]

export default routes
