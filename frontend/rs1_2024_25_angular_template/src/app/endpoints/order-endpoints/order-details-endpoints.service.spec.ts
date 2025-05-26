import { TestBed } from '@angular/core/testing';

import { OrderDetailsEndpointsService } from './order-details-endpoints.service';

describe('OrderDetailsEndpointsService', () => {
  let service: OrderDetailsEndpointsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OrderDetailsEndpointsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
