import { inject } from '@angular/core';
import { CanActivateFn, Router, Routes } from '@angular/router';
import { ContentService } from './core/content.service';

/** La page n'existe que pour les entreprises qui recrutent. */
export const recruitmentGuard: CanActivateFn = (route) =>
  !!inject(ContentService).content().recruitment ||
  inject(Router).createUrlTree(['/home'], { queryParams: route.queryParams });

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () =>
      import('./home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./about/about.component').then((m) => m.AboutComponent),
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./contact/contact.component').then((m) => m.ContactComponent),
  },
  {
    path: 'contact/:category',
    loadComponent: () =>
      import('./contact/contact.component').then((m) => m.ContactComponent),
  },
  {
    path: 'recrutement',
    canActivate: [recruitmentGuard],
    loadComponent: () =>
      import('./recruitment/recruitment.component').then(
        (m) => m.RecruitmentComponent,
      ),
  },
  // Les redirections d'Angular conservent les paramètres d'URL.
  { path: '**', redirectTo: 'home', pathMatch: 'full' },
];
