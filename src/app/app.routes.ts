import { Routes } from '@angular/router';
import { Certificates } from './pages/certificates/certificates';
import { FormCertificates } from './pages/form-certificates/form-certificates';
import { Certificate } from './pages/certificate/certificate';

export const routes: Routes = [
  {
    path: '',
    component: Certificates,
  },
  {
    path: 'certificates/new',
    component: FormCertificates,
  },
  {
    path: 'certificates/:id',
    component: Certificate,
  },
];
