import { Component } from '@angular/core';
import { TaskService } from '../task.service';
import { Task } from '../task.model';
import { AsyncPipe, CommonModule } from '/@angular/common/';
import { RouterModule } from '/@angular/router/';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, RouterModule, AsyncPipe],
  template: `
    <h2>Tasks</h2>
    <table class="table table-striped">
      <thead>
        <tr>
          <th>Title</th>
          <th>Due</th>
          <th>Status</th>
          <th>Priority</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr *ngFor="let task of tasks$ | async">
          <td>{{task.title}}</td>
          <td>{{task.dueDate}}</td>
          <td>{{task.status}}</td>
          <td>{{task.priority}}</td>
          <td>
            <a [routerLink]="['/tasks', task.id]" class="btn btn-info btn-sm me-1">View</a>
            <a [routerLink]="['/tasks', task.id, 'edit']" class="btn btn-warning btn-sm me-1">Edit</a>
            <button class="btn btn-danger btn-sm" (click)="delete(task.id)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  `
})
export class TaskListComponent {
  tasks$ = this.taskService.getTasks();

  constructor(private taskService: TaskService) {}

  delete(id: number) {
    this.taskService.deleteTask(id);
  }
}