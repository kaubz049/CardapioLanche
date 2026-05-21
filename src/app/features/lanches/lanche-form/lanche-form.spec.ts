import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LancheForm } from './lanche-form';

describe('LancheForm', () => {
  let component: LancheForm;
  let fixture: ComponentFixture<LancheForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LancheForm],
    }).compileComponents();

    fixture = TestBed.createComponent(LancheForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
