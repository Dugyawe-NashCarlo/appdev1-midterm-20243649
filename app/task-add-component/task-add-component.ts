import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TaskService } from '../task.service';
import { Task } from '../task.model';
import { CommonModule } from '/@angular/common/';
import { FormsModule } from '/@angular/forms/';

@Component({
  selector: 'app-task-add',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Add Task</h2>
    <form (ngSubmit)="addTask()">
      <div class="mb-3">
        <label>Title</label>
        <input [(ngModel)]="task.title" name="title" class="form-control" required>
      </div>
      <div class="mb-3">
        <label>Description</label>
        <textarea [(ngModel)]="task.description" name="description" class="form-control"></textarea>
      </div>
      <div class="mb-3">
        <label>Due Date</label>
        <input [(ngModel)]="task.dueDate" type="date" name="dueDate" class="form-control" required>
      </div>
      <div class="mb-3">
        <label>Status</label>
        <select [(ngModel)]="task.status" name="status" class="form-select">
          <option value="pending">Pending</option>
          <option value="in progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>
      <div class="mb-3">
        <label>Priority</label>
        <select [(ngModel)]="task.priority" name="priority" class="form-select">
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>
      <button class="btn btn-success">Add Task</button>
    </form>
  `
})
export class TaskAddComponent {
  task: Task = { id: 0, title: '', description: '', dueDate: '', status: 'pending', priority: 'low' };

  constructor(private taskService: TaskService, private router: Router) {}

  addTask() {
    this.taskService.addTask(this.task);
    this.router.navigate(['/tasks']);
  }
}