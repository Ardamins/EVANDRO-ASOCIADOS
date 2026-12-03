import { Component } from '@angular/core';

@Component({
  selector: 'app-servicios',
  standalone: true,
  templateUrl: './servicios.component.html',
  styleUrl: './servicios.component.css'
})
export class ServiciosComponent {
  protected readonly servicios = [
    {
      icon: 'fas fa-tree',
      title: 'Procesos forestales',
      description: 'Asesoría legal en aprovechamiento forestal, sanciones y autorizaciones.'
    },
    {
      icon: 'fas fa-hard-hat',
      title: 'Minería ilegal',
      description: 'Defensa especializada frente a fiscalización, interdicción y aspectos penales.'
    },
    {
      icon: 'fas fa-gavel',
      title: 'Procesos penales',
      description: 'Estrategia sólida en todas las etapas del proceso penal.'
    },
    {
      icon: 'fas fa-file-contract',
      title: 'Procesos civiles',
      description: 'Contratos, propiedad, sucesiones, responsabilidad civil.'
    },
    {
      icon: 'fas fa-building',
      title: 'Administrativos',
      description: 'Sancionador y disciplinario. Defensa ante entidades del estado.'
    },
    {
      icon: 'fas fa-chalkboard-user',
      title: 'Gestión Forestal',
      description: 'Cumplimiento normativo, planes de manejo y sostenibilidad legal.'
    }
  ];
}