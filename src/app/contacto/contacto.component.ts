import { Component } from '@angular/core';

@Component({
  selector: 'app-contacto',
  templateUrl: './contacto.component.html',
  styleUrls: ['./contacto.component.css']
})
export class ContactoComponent {
  // Datos de contacto centralizados para facilitar su edición
  contacto = {
    direccion: 'Jr Condamine 812 - Barrio las Flores - Yurimaguas',
    telefono: '065354152',
    celular: '942618578',
    email: 'miguelevandro22@gmail.com',
    horario: 'Lunes a Viernes 9am - 7pm',
    abogado: 'Mqtr. Abg. Miguel Evandro Pérez Macedo',
    casm: 'CASM N° 1322',
    whatsapp: '51942618578'
  };

  get whatsappUrl(): string {
    return `https://wa.me/${this.contacto.whatsapp}`;
  }
}