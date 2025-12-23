import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FotoPokemon } from './foto-pokemon';

describe('FotoPokemon', () => {
  let component: FotoPokemon;
  let fixture: ComponentFixture<FotoPokemon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FotoPokemon]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FotoPokemon);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
