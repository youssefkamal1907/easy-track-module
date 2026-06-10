import { Component, Input } from '@angular/core';
import { NewTaskData } from './task/task.types';
import { TasksService } from './tasks.service';

@Component({
  selector: 'app-tasks',
  standalone: false,
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {
  @Input({ required: true }) id!: string;
  @Input({ required: true }) name!: string;
  newTask = false;
  private tasksServices = new TasksService();

get selectedUserTasks() {
  return this.tasksServices.getUserTasks(this.id);
}

onCompleteTask(id: string) {

}

addTask() {
  this.newTask = true;
}
cancelNewTask(){
    this.newTask = false;
  }

addNewTask(taskData: NewTaskData) {

  this.newTask = false;
}

}
