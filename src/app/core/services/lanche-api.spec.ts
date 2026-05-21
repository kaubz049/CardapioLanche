import { TestBed } from '@angular/core/testing';
import { LancheApi } from './lanche-api';

describe('LancheApi', () => {
  let service: LancheApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LancheApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
