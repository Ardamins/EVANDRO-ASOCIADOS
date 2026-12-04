import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface Caso {
  src: string;
  alt: string;
}

@Component({
  selector: 'app-casos',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './casos.component.html',
  styleUrls: ['./casos.component.css']
})
export class CasosComponent implements OnInit, OnDestroy {
  // 👇 Agrega más casos aquí (solo copia y pega un objeto)
  casos: Caso[] = [
    { src: 'assets/FOTOEVANDRO.png', alt: 'Caso forestal' },
    { src: 'assets/penal.png',       alt: 'Audiencia penal' },
    { src: 'assets/administrativo.png', alt: 'Defensa minería' }
  ];

  currentIndex = 0;
  whatsappUrl = 'https://wa.me/51942618578';

  ngOnInit(): void {
    this.updateCarousel();
  }

  ngOnDestroy(): void {
    // No hay listeners manuales que limpiar (usamos HostListener)
  }

  get totalImages(): number {
    return this.casos.length;
  }

  get transformStyle(): string {
    return `translateX(-${this.currentIndex * 100}%)`;
  }

  nextImage(): void {
    if (this.totalImages === 0) return;
    this.currentIndex = (this.currentIndex + 1) % this.totalImages;
    this.updateCarousel();
  }

  prevImage(): void {
    if (this.totalImages === 0) return;
    this.currentIndex = (this.currentIndex - 1 + this.totalImages) % this.totalImages;
    this.updateCarousel();
  }

  // Recalcular al redimensionar (equivalente al window.addEventListener('resize'))
  @HostListener('window:resize')
  onResize(): void {
    this.updateCarousel();
  }

  private updateCarousel(): void {
    // El binding [style.transform] ya hace el trabajo;
    // este método queda como hook para futuras extensiones.
  }
}