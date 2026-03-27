import { Routes } from '@angular/router';
import { TaskListComponent } from './task-list-component/task-list-component';
import { TaskAddComponent } from './task-add-component/task-add-component';
import { TaskDetailsComponent } from './task-details-component/task-details-component';
import { TaskEditComponent } from './task-edit-component/task-edit-component';

export const routes: Routes = [
  { path: '', redirectTo: 'tasks', pathMatch: 'full' },
  { path: 'tasks', component: TaskListComponent },
  { path: 'tasks/add', component: TaskAddComponent },
  {
    path: 'tasks/:id',
    component: TaskDetailsComponent,
    children: [
      { path: 'edit', component: TaskEditComponent }
    ]
  },
];