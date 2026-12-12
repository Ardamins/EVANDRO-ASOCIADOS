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
      title: 'Procesos forestales y ambientales',
      description:
        'Defensa en procedimientos sancionadores, decomisos, títulos habilitantes y conflictos por aprovechamiento forestal.'
    },
    {
      icon: 'fas fa-gavel',
      title: 'Procesos penales',
      description:
        'Patrocinio en investigación preparatoria, juicio oral y apelaciones. Defensa técnica firme en todas las etapas.'
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'Delitos de corrupción de funcionarios',
      description:
        'Defensa especializada en delitos contra la administración pública, con manejo riguroso de la prueba.'
    },
    {
      icon: 'fas fa-file-signature',
      title: 'Procesos civiles',
      description:
        'Contratos, obligaciones, propiedad, familia y responsabilidad civil. Soluciones estratégicas y preventivas.'
    },
    {
      icon: 'fas fa-balance-scale',
      title: 'Procesos administrativos',
      description:
        'Procedimientos sancionadores y disciplinarios, recursos administrativos y defensa ante entidades públicas.'
    },
    {
      icon: 'fas fa-hard-hat',
      title: 'Minería ilegal',
      description:
        'Defensa en intervenciones, decomisos, formalización y procesos penales ambientales por minería informal.'
    }
  ];
}