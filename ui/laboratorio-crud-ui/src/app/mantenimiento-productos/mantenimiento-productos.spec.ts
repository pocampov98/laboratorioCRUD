import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MantenimientoProductos } from './mantenimiento-productos';

describe('MantenimientoProductos', () => {
  let component: MantenimientoProductos;
  let fixture: ComponentFixture<MantenimientoProductos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MantenimientoProductos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MantenimientoProductos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
