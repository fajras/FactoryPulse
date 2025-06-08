import { TestBed } from '@angular/core/testing';

import { TaskEndpointsService } from './task-endpoints.service';

describe('TaskEndpointsService', () => {
  let service: TaskEndpointsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskEndpointsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
