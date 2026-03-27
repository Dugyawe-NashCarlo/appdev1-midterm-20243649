import { Component } from '@angular/core';
import { TaskComponent } from './task.component';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TaskComponent, RouterModule],
  template: '' // add template later
})
export class AppComponent {}