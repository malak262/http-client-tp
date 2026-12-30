import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { ApiUser, User } from './user';

const fake: ApiUser = {
  id: 1,
  name: 'Ali',
  username: 'ali',
  email: 'ali@test.com',
  phone: '0600000000',
  website: 'ali.com',
  company: { name: 'Acme' },
  address: { city: 'Oujda' },
};

describe('User', () => {
  let service: User;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(User);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('récupère les utilisateurs avec GET', () => {
    let result: ApiUser[] = [];
    service.getUsers().subscribe((data) => (result = data));

    const req = http.expectOne('https://jsonplaceholder.typicode.com/users');
    expect(req.request.method).toBe('GET');
    req.flush([fake]);

    expect(result.length).toBe(1);
  });
});