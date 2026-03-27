import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TaskService } from '../task.service';
import { Task } from '../task.model';

@Component({
  selector: 'app-task-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Edit Task</h2>
    <form *ngIf="task" (ngSubmit)="updateTask()">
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
      <button class="btn btn-primary">Update Task</button>
    </form>
  `
})
export class TaskEditComponent {
  task?: Task;

  constructor(private route: ActivatedRoute, private taskService: TaskService, private router: Router) {
    const id = Number(this.route.parent?.snapshot.paramMap.get('id'));
    this.task = this.taskService.getTask(id);
    // clone to avoid editing original object before submit
    this.task = { ...this.task } as Task;
  }

  updateTask() {
    if (this.task) {
      this.taskService.updateTask(this.task);
      this.router.navigate(['/tasks', this.task.id]);
    }
  }
}