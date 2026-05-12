import { TestBed } from '@angular/core/testing';

import { WebsiteUsersService } from './WebsiteUsersService';

describe('WebsiteUsersService', () => {
  let service: WebsiteUsersService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(WebsiteUsersService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
