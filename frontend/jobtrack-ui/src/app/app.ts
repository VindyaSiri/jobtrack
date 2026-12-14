import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { JobFormComponent } from './components/jobs/job-form/job-form.component';
import { JobListComponent } from './components/jobs/job-list/job-list.component';

@Component({
  imports: [RouterOutlet, JobListComponent, JobFormComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('jobtrack-ui');
}
