import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActualizarCategoria } from './actualizar-categoria';

describe('ActualizarCategoria', () => {
  let component: ActualizarCategoria;
  let fixture: ComponentFixture<ActualizarCategoria>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActualizarCategoria]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ActualizarCategoria);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
