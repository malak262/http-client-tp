import { Component, OnInit, inject, signal } from '@angular/core';
import { finalize } from 'rxjs';
import { ApiUser, User } from '../../services/user';

@Component({
  selector: 'app-users',
  imports: [],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users implements OnInit {
  private userService = inject(User);

  users = signal<ApiUser[]>([]);
  loading = signal(false);
  error = signal('');

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.loading.set(true);
    this.error.set('');

    this.userService
      .getUsers()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (data) => this.users.set(data),
        error: () => this.error.set('Impossible de charger les utilisateurs.'),
      });
  }
}