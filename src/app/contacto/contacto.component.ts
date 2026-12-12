import { Component } from '@angular/core';

@Component({
  selector: 'app-contacto',
  standalone: true,
  templateUrl: './contacto.component.html',
  styleUrl: './contacto.component.css'
})
export class ContactoComponent {
  protected readonly contacto = {
    direccion: 'Jr. Condamine 812 — Barrio Las Flores, Yurimaguas',
    telefono: '065 354152',
    celular: '942 618 578',
    email: 'miguelevandro22@gmail.com',
    horario: 'Lunes a Viernes, 9:00 a.m. — 7:00 p.m.',
    abogado: 'Mgtr. Abg. Miguel Evandro Pérez Macedo',
    casm: 'CASM N.° 1322',
    whatsapp: '51942618578'
  };

  protected get whatsappUrl(): string {
    return `https://wa.me/${this.contacto.whatsapp}`;
  }
}