import { Component } from '@angular/core';

@Component({
  selector: 'app-whatsapp-button',
  standalone: true,
  templateUrl: './whatsapp-button.component.html',
  styleUrl: './whatsapp-button.component.css'
})
export class WhatsappButtonComponent {
  protected readonly telefono = '51942618578';
  protected readonly mensaje = encodeURIComponent(
    'Hola Mgtr. Evandro, necesito asesoría legal.'
  );

  protected get whatsappUrl(): string {
    return `https://wa.me/${this.telefono}?text=${this.mensaje}`;
  }
}