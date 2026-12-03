import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  protected readonly abogado = {
    nombre: 'Mqtr. Abg. Miguel Evandro Pérez Macedo',
    casm: 'CASM N° 1322'
  };
}