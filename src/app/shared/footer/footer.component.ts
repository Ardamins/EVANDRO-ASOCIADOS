import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  protected readonly year = 2025;
  protected readonly direccion = 'Jr Condamine 812 - Yurimaguas';
  protected readonly celular = '942618578';
}