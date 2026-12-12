import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  protected readonly year = new Date().getFullYear();

  protected readonly firma = {
    nombre: 'Evandro & Asociados',
    tipo: 'Firma Legal',
    abogado: 'Mgtr. Abg. Miguel Evandro Pérez Macedo',
    casm: 'CASM N.° 1322'
  };

  protected readonly contacto = {
    direccion: 'Jr. Condamine 812 — Barrio Las Flores, Yurimaguas',
    celular: '942 618 578',
    telefono: '065 354152',
    email: 'miguelevandro22@gmail.com'
  };

  protected readonly areas = [
    'Procesos forestales y ambientales',
    'Procesos penales',
    'Procesos por delitos de corrupción de funcionarios',
    'Procesos civiles',
    'Procesos administrativos (sancionador y disciplinario)'
  ];
}