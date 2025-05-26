import { TestBed } from '@angular/core/testing';

import { OrderEndpointsService } from './order-endpoints.service';

describe('OrderEndpointsService', () => {
  let service: OrderEndpointsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OrderEndpointsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
