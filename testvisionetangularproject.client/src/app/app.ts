import { HttpClient } from '@angular/common/http';
import { Component, OnInit, signal } from '@angular/core';

import { TaskInformation } from './components/task-information.model';
import { CommonModule } from '@angular/common';
import { TASK_DATA } from './components/task-data.mock';

interface WeatherForecast {
  date: string;
  temperatureC: number;
  temperatureF: number;
  summary: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App implements OnInit {
  public forecasts: WeatherForecast[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.getForecasts();
  }

  getForecasts() {
    this.http.get<WeatherForecast[]>('/weatherforecast').subscribe(
      (result) => {
        this.forecasts = result;
      },
      (error) => {
        console.error(error);
      }
    );
  }

  protected readonly title = signal('testvisionetangularproject.client');
  showTaskDetail = false;

  toggleView(): void {
    this.showTaskDetail = !this.showTaskDetail;
  }
}

export class AppComponent {
  title = 'testvisionetangularproject.client';
  showTaskDetail = false;

  toggleView(): void {
    this.showTaskDetail = !this.showTaskDetail;
  }
}
