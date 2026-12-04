import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ServiciosComponent } from './servicios/servicios.component';
import { CasosComponent } from './casos/casos.component';
import { ContactoComponent } from './contacto/contacto.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Inicio | Evandro & Asociados' },
  { path: 'servicios', component: ServiciosComponent, title: 'Servicios | Evandro & Asociados' },
  { path: 'casos', component: CasosComponent, title: 'Casos | Evandro & Asociados' },
  { path: 'contacto', component: ContactoComponent, title: 'Contacto | Evandro & Asociados' },
  { path: '**', redirectTo: '' }
];