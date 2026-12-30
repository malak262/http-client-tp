import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { Users } from './users';
import { ApiUser, User } from '../../services/user';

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

describe('Users', () => {
  let fixture: ComponentFixture<Users>;
  let component: Users;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Users],
      providers: [{ provide: User, useValue: { getUsers: () => of([fake]) } }],
    }).compileComponents();

    fixture = TestBed.createComponent(Users);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('affiche les utilisateurs reçus', () => {
    expect(component.users().length).toBe(1);
    expect(fixture.nativeElement.textContent).toContain('Ali');
  });
});