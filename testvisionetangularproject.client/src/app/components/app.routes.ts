import { Routes } from '@angular/router';
import { TaskDetailComponent } from './task-detail.component';

export const routes: Routes = [
  { path: '', component: TaskDetailComponent },
  { path: '**', redirectTo: '' }
];

