import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LancheList } from './lanche-list';

describe('LancheList', () => {
  let component: LancheList;
  let fixture: ComponentFixture<LancheList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LancheList],
    }).compileComponents();

    fixture = TestBed.createComponent(LancheList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
