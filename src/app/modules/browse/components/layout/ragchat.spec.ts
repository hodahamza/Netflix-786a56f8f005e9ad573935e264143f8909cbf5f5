import { TestBed } from '@angular/core/testing';

import { Ragchat } from './ragchat';

describe('Ragchat', () => {
  let service: Ragchat;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Ragchat);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
