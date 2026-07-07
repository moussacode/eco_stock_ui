import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeWarehouse } from './liste-warehouse';

describe('ListeWarehouse', () => {
  let component: ListeWarehouse;
  let fixture: ComponentFixture<ListeWarehouse>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeWarehouse],
    }).compileComponents();

    fixture = TestBed.createComponent(ListeWarehouse);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
