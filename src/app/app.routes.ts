import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/landing-page/landing-page.component').then(m => m.LandingPageComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login-page/login-page.component').then(m => m.LoginPageComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/register-page/register-page.component').then(m => m.RegisterPageComponent)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard-page/dashboard-page.component').then(m => m.DashboardPageComponent)
  },
  {
    path: 'profile',
    loadComponent: () => import('./pages/profile-page/profile-page.component').then(m => m.ProfilePageComponent)
  },
  {
    path: 'themes',
    loadComponent: () => import('./pages/theme-gallery/theme-gallery.component').then(m => m.ThemeGalleryComponent)
  },
  {
    path: 'builder',
    loadComponent: () => import('./pages/portfolio-builder/portfolio-builder.component').then(m => m.PortfolioBuilderComponent)
  },
  {
    path: 'builder/:themeId',
    loadComponent: () => import('./pages/portfolio-builder/portfolio-builder.component').then(m => m.PortfolioBuilderComponent)
  },
  {
    path: 'preview/:portfolioId',
    loadComponent: () => import('./pages/portfolio-preview/portfolio-preview.component').then(m => m.PortfolioPreviewComponent)
  },
  {
    path: 'subscription',
    loadComponent: () => import('./pages/subscription-page/subscription-page.component').then(m => m.SubscriptionPageComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
