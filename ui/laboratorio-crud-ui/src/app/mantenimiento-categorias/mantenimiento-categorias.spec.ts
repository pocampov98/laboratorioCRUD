import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MantenimientoCategorias } from './mantenimiento-categorias';

describe('MantenimientoCategorias', () => {
  let component: MantenimientoCategorias;
  let fixture: ComponentFixture<MantenimientoCategorias>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MantenimientoCategorias]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MantenimientoCategorias);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
