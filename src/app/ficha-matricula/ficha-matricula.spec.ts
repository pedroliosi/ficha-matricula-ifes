import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FichaMatriculaComponent } from './ficha-matricula';

describe('FichaMatriculaComponent', () => {
  let component: FichaMatriculaComponent;
  let fixture: ComponentFixture<FichaMatriculaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FichaMatriculaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FichaMatriculaComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
