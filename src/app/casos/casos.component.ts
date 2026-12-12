import { Component, OnDestroy, OnInit } from '@angular/core';

interface Caso {
  src: string;
  alt: string;
}

@Component({
  selector: 'app-casos',
  standalone: true,
  templateUrl: './casos.component.html',
  styleUrl: './casos.component.css'
})
export class CasosComponent implements OnInit, OnDestroy {
  protected readonly casos: Caso[] = [
    {
      src: 'assets/casos/procesoforestales.jpeg',
      alt: 'Caso forestal en la Amazonía'
    },
    {
      src: 'assets/casos/defensapenal.jpeg',
      alt: 'Defensa penal en audiencia'
    },
    {
      src: 'assets/casos/procesosadministrativos.jpeg',
      alt: 'Proceso administrativo sancionador'
    },
    {
      src: 'assets/casos/mineriailegal.jpeg',
      alt: 'Minería ilegal: decomiso'
    },
    {
      src: 'assets/casos/procesosciviles.jpeg',
      alt: 'Consultoría civil y contractual'
    }
  ];

  protected currentIndex = 0;

  private autoPlayId: ReturnType<typeof setInterval> | null = null;
  private readonly autoPlayMs = 4000;

  get transformStyle(): string {
    return `translateX(-${this.currentIndex * 100}%)`;
  }

  ngOnInit(): void {
    this.startAutoPlay();
  }

  ngOnDestroy(): void {
    this.stopAutoPlay();
  }

  nextImage(): void {
    this.currentIndex = (this.currentIndex + 1) % this.casos.length;
  }

  goToImage(index: number): void {
    this.currentIndex = index;
    this.restartAutoPlay();
  }

  pauseAutoPlay(): void {
    this.stopAutoPlay();
  }

  resumeAutoPlay(): void {
    this.startAutoPlay();
  }

  private startAutoPlay(): void {
    this.stopAutoPlay();
    this.autoPlayId = setInterval(() => this.nextImage(), this.autoPlayMs);
  }

  private stopAutoPlay(): void {
    if (this.autoPlayId !== null) {
      clearInterval(this.autoPlayId);
      this.autoPlayId = null;
    }
  }

  private restartAutoPlay(): void {
    this.stopAutoPlay();
    this.startAutoPlay();
  }
}