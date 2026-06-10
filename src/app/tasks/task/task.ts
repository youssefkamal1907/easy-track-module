import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Taask } from '../task/task.types';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-task',
  standalone: false,
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  @Input({ required: true }) task!: Taask;
  @Output() complete = new EventEmitter();

  onCompleteTask() {
    this.complete.emit(this.task.id);
  }
}
