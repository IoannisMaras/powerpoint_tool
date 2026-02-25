import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'upload',
        pathMatch: 'full',
    },
    {
        path: 'upload',
        loadComponent: () => import('./pages/upload/upload-page').then(m => m.UploadPage),
        title: 'Presenton | Open Source AI presentation generator',
    },
    {
        path: 'dashboard',
        loadComponent: () => import('./pages/dashboard/dashboard-page').then(m => m.DashboardPage),
        title: 'Dashboard | Presenton',
    },
    {
        path: 'outline',
        loadComponent: () => import('./pages/outline/outline-page').then(m => m.OutlinePage),
        title: 'Outline Presentation | Presenton',
    },
    {
        path: 'documents-preview',
        loadComponent: () => import('./pages/upload/document-preview-page').then(m => m.DocumentPreviewPage),
        title: 'Preview Documents | Presenton',
    },
    {
        path: 'presentation',
        loadComponent: () => import('./pages/presentation/presentation-page').then(m => m.PresentationPage),
        title: 'Presentation | Presenton',
    },
    {
        path: '**',
        redirectTo: 'upload',
    },
];
