import { TestBed } from '@angular/core/testing';

import { IntegrationService  } from './integration';

describe('Integration', () => {
  let service: IntegrationService ;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(IntegrationService );
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
