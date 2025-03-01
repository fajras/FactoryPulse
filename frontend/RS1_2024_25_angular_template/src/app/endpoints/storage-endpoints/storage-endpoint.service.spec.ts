import { TestBed } from '@angular/core/testing';

import { StorageEndpointService } from './storage-endpoint.service';

describe('StorageEndpointService', () => {
  let service: StorageEndpointService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StorageEndpointService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
