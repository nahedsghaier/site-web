import { TestBed } from '@angular/core/testing';

import { Registre } from './registre';

describe('Registre', () => {
  let service: Registre;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Registre);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
