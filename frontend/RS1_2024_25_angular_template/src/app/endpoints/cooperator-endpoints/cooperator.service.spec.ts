import { TestBed } from '@angular/core/testing';

import { CooperatorService } from './cooperator.service';

describe('CooperatorService', () => {
  let service: CooperatorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CooperatorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
