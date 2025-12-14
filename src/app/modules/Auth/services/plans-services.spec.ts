import { TestBed } from '@angular/core/testing';

import { PlansServices } from './plans-services';

describe('PlansServices', () => {
  let service: PlansServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PlansServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
