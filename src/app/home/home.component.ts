import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  protected readonly abogado = {
    nombre: 'Mgtr. Abg. Miguel Evandro Pérez Macedo',
    casm: 'CASM N.° 1322'
  };

  protected readonly whatsappUrl = 'https://wa.me/51942618578';

  protected readonly especialidades = [
    'Penal',
    'Forestal',
    'Minería Ilegal',
    'Civil',
    'Administrativo'
  ];

  protected readonly estadisticas = [
    { valor: '+15', etiqueta: 'Años de experiencia' },
    { valor: '+500', etiqueta: 'Casos atendidos' },
    { valor: '24/7', etiqueta: 'Consulta estratégica' },
    { valor: '100%', etiqueta: 'Compromiso y ética' }
  ];

  protected readonly beneficios = [
    {
      icono: 'fas fa-gavel',
      titulo: 'Estrategia procesal',
      descripcion:
        'Cada caso se analiza con rigor técnico y se diseña una estrategia jurídica a medida, no plantillas genéricas.'
    },
    {
      icono: 'fas fa-shield-alt',
      titulo: 'Defensa firme',
      descripcion:
        'Protegemos tus derechos en todas las instancias: fiscalía, juzgados y procesos administrativos.'
    },
    {
      icono: 'fas fa-clock',
      titulo: 'Atención 24/7',
      descripcion:
        'Sabemos que las urgencias legales no esperan. Disponibilidad permanente para consultas estratégicas.'
    },
    {
      icono: 'fas fa-handshake',
      titulo: 'Compromiso real',
      descripcion:
        'Trabajamos con transparencia, ética y comunicación constante. Tu tranquilidad es nuestra misión.'
    }
  ];
}