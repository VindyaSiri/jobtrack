import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// import { JobComponent } from './jobs/job';
import { JobFormComponent } from './jobs/job-form/job-form.component';
import { JobListComponent } from './jobs/job-list/job-list.component';

@Component({
  imports: [RouterOutlet, JobListComponent, JobFormComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('jobtrack-ui');
}
