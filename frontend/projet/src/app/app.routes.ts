import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { EtudiantComponent } from './etudiant/etudiant.component';
import { ProfComponent } from './prof/prof.component';
import { ProfCoursComponent } from './prof/prof-cours/prof-cours.component';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'etudiant', component: EtudiantComponent },
  { path: 'prof', component: ProfComponent },
   { path: 'prof/cours/:moduleId', component: ProfCoursComponent }
];