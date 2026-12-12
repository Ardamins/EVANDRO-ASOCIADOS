import { Component, HostListener } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  protected readonly navLinks = [
    { label: 'Inicio', path: '/' },
    { label: 'Servicios', path: '/servicios' },
    { label: 'Casos', path: '/casos' },
    { label: 'Contacto', path: '/contacto' }
  ];

  protected menuAbierto = false;

  protected readonly fallbackLogo =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%231a2a1f'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23e9c468' font-size='40' font-weight='bold'%3EE%26A%3C/text%3E%3C/svg%3E";

  protected onLogoError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = this.fallbackLogo;
  }

  protected toggleMenu(): void {
    this.menuAbierto = !this.menuAbierto;
    document.body.style.overflow = this.menuAbierto ? 'hidden' : '';
  }

  protected cerrarMenu(): void {
    if (!this.menuAbierto) return;
    this.menuAbierto = false;
    document.body.style.overflow = '';
  }

  @HostListener('window:resize')
  protected onResize(): void {
    if (window.innerWidth > 800 && this.menuAbierto) {
      this.cerrarMenu();
    }
  }
}