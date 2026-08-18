// shared/ui/status-donut-chart/status-donut-chart.ts
import {
  Component, ElementRef, ViewChild, AfterViewInit, OnDestroy,
  input, effect, ChangeDetectionStrategy
} from '@angular/core';
import { Chart, ChartConfiguration, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-status-donut-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<canvas #canvas></canvas>`,
})
export class StatusDonutChart implements AfterViewInit, OnDestroy {
  @ViewChild('canvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  available = input.required<number>();
  reserved = input.required<number>();
  expired = input.required<number>();

  private chart?: Chart;

  constructor() {
    // Recrée/actualise le chart chaque fois que les inputs changent
    effect(() => {
      const data = [this.available(), this.reserved(), this.expired()];
      if (this.chart) {
        this.chart.data.datasets[0].data = data;
        this.chart.update();
      }
    });
  }

  ngAfterViewInit() {
    const config: ChartConfiguration<'doughnut'> = {
      type: 'doughnut',
      data: {
        labels: ['Disponible', 'Réservé', 'Périmé'],
        datasets: [{
          data: [this.available(), this.reserved(), this.expired()],
          backgroundColor: ['#10b981', '#f59e0b', '#ef4444'],
          borderWidth: 0,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '65%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: { boxWidth: 10, padding: 16, font: { size: 12 } },
          },
        },
      },
    };

    this.chart = new Chart(this.canvasRef.nativeElement, config);
  }

  ngOnDestroy() {
    this.chart?.destroy();
  }
}