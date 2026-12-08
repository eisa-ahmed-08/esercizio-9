import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PiedePagina } from './piede-pagina';

describe('PiedePagina', () => {
  let component: PiedePagina;
  let fixture: ComponentFixture<PiedePagina>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PiedePagina],
    }).compileComponents();

    fixture = TestBed.createComponent(PiedePagina);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
