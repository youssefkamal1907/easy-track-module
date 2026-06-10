import { Component, signal } from '@angular/core';
import { DUMMY_USERS } from './dummy-users';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  users = DUMMY_USERS;
  selectUserId?: string;

  get selectedUser() {
    return this.users.find((user) => user.id === this.selectUserId)!
  }

  onSelectUser(id: string) {
    this.selectUserId = id;
  }

  protected readonly title = signal('first-proj');
}
