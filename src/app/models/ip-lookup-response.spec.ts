import { TestBed } from '@angular/core/testing';

import { IpLookupResponse } from './ip-lookup-response';

describe('IpLookupResponse', () => {
  let service: IpLookupResponse;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(IpLookupResponse);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
