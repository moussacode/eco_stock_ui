import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CapacityBarChart } from './capacity-bar-chart';

describe('CapacityBarChart', () => {
  let component: CapacityBarChart;
  let fixture: ComponentFixture<CapacityBarChart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CapacityBarChart],
    }).compileComponents();

    fixture = TestBed.createComponent(CapacityBarChart);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
