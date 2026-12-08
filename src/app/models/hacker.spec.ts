import { TestBed } from '@angular/core/testing';

import { Hacker } from './hacker';

describe('Hacker', () => {
  let service: Hacker;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Hacker);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
