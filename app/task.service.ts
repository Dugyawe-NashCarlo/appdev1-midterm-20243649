import { Injectable } from '@angular/core';
import { Task } from './task.model';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private tasks: Task[] = [];
  private tasks$ = new BehaviorSubject<Task[]>(this.tasks);

  getTasks(): Observable<Task[]> {
    return this.tasks$.asObservable();
  }

  saveTask(task: Task): void {
    if (task.id) {
      const index = this.tasks.findIndex(t => t.id === task.id);
      if (index > -1) this.tasks[index] = task;
    } else {
      task.id = Date.now();
      this.tasks.push(task);
    }
    this.tasks$.next(this.tasks);
  }

  deleteTask(id: number): void {
    this.tasks = this.tasks.filter(t => t.id !== id);
    this.tasks$.next(this.tasks);
  }
}