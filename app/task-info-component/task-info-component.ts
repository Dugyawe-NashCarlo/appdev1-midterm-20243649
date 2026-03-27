import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TaskService } from '../task.service';
import { Task } from '../task.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-info',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-info-component.html'
})
export class TaskInfoComponent {
  task?: Task;

  constructor(private route: ActivatedRoute, private service: TaskService) {
    const id = Number(this.route.parent?.snapshot.paramMap.get('id'));
    this.task = this.service.getTask(id);
  }
}