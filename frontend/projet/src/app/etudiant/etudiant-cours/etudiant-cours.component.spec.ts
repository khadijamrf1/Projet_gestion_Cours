import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EtudiantCoursComponent } from './etudiant-cours.component';

describe('EtudiantCoursComponent', () => {
  let component: EtudiantCoursComponent;
  let fixture: ComponentFixture<EtudiantCoursComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EtudiantCoursComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EtudiantCoursComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
