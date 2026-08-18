// shared/ui/capacity-bar-chart/capacity-bar-chart.ts
import {
  Component, ElementRef, ViewChild, AfterViewInit, OnDestroy,
  input, effect, ChangeDetectionStrategy
} from '@angular/core';
import { Chart, ChartConfiguration, registerables } from 'chart.js';

Chart.register(...registerables);

export interface WarehouseUsage {
  name: string;
  used: number;
  capacity: number;
}

@Component({
  selector: 'app-capacity-bar-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<canvas #canvas></canvas>`,
})
export class CapacityBarChart implements AfterViewInit, OnDestroy {
  @ViewChild('canvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  data = input.required<WarehouseUsage[]>();

  private chart?: Chart;

  constructor() {
    effect(() => {
      const list = this.data();
      if (this.chart) {
        this.chart.data.labels = list.map(w => w.name);
        this.chart.data.datasets[0].data = list.map(w => w.used);
        this.chart.data.datasets[1].data = list.map(w => w.capacity - w.used);
        this.chart.update();
      }
    });
  }

  ngAfterViewInit() {
    const list = this.data();

    const config: ChartConfiguration = {
      type: 'bar',
      data: {
        labels: list.map(w => w.name),
        datasets: [
          {
            label: 'Utilisé',
            data: list.map(w => w.used),
            backgroundColor: '#059669',
            borderRadius: 4,
            stack: 'capacity',
          },
          {
            label: 'Disponible',
            data: list.map(w => w.capacity - w.used),
            backgroundColor: '#e5e7eb',
            borderRadius: 4,
            stack: 'capacity',
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        indexAxis: 'y',
        scales: {
          x: { stacked: true, grid: { display: false } },
          y: { stacked: true, grid: { display: false } },
        },
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 12 } } },
        },
      },
    };

    this.chart = new Chart(this.canvasRef.nativeElement, config);
  }

  ngOnDestroy() {
    this.chart?.destroy();
  }
}