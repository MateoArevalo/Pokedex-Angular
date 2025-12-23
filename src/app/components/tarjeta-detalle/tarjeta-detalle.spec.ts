import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TarjetaDetalle } from './tarjeta-detalle';

describe('TarjetaDetalle', () => {
  let component: TarjetaDetalle;
  let fixture: ComponentFixture<TarjetaDetalle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarjetaDetalle]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TarjetaDetalle);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
