import { TestBed } from '@angular/core/testing';

import { Base64HandlerService } from './base64-handler.service';

describe('Base64HandlerService', () => {
  let service: Base64HandlerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Base64HandlerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
