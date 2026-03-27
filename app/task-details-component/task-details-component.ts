import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { TaskService } from '../task.service';
import { Task } from '../task.model';

@Component({
  selector: 'app-task-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div *ngIf="task">
      <h2>{{task.title}}</h2>
      <p><strong>Description:</strong> {{task.description}}</p>
      <p><strong>Due Date:</strong> {{task.dueDate}}</p>
      <p><strong>Status:</strong> {{task.status}}</p>
      <p><strong>Priority:</strong> {{task.priority}}</p>

      <a [routerLink]="['edit']" class="btn btn-warning">Edit Task</a>
    </div>
  `
})
export class TaskDetailsComponent {
  task?: Task;

  constructor(private route: ActivatedRoute, private taskService: TaskService) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.task = this.taskService.getTask(id);
  }
}