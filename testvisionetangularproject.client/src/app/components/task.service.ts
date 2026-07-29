import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { TaskInformation } from './task-information.model';
import { TASK_DATA } from './task-data.mock';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  
  getTaskData(): Observable<TaskInformation> {
    return of(TASK_DATA);
  }
}
