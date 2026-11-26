import { Routes } from '@angular/router';
import { LegalNotice } from './pages/legal-notice/legal-notice';
import { Home } from './pages/home/home';
import { ProjectDetails } from './pages/project-details/project-details';

/** All pages of the application and their URL paths. */
export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'legal-notice',
    component: LegalNotice,
  },
  {
    path: 'project-details/:name',
    component: ProjectDetails,
  },
  {
    // Unknown URLs redirect to the home page
    path: '**',
    redirectTo: '',
  },
];
