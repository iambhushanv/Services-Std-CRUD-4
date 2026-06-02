import { TestBed } from '@angular/core/testing';

import { StdDashService } from './std-dash.service';

describe('StdDashService', () => {
  let service: StdDashService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StdDashService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
