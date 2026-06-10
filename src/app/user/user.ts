import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Userr } from './user.types';

@Component({
  selector: 'app-user',
  standalone: false,
  templateUrl: './user.html',
  styleUrl: './user.css',
})

export class User {
  @Input({ required: true }) user!: Userr;
  @Input({ required: true }) selected!: boolean;
  @Output() select = new EventEmitter();

  onSelectedUser() {
    this.select.emit(this.user.id);
  }
}
