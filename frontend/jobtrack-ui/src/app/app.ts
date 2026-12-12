import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Job } from './jobs/job';
import { JobForm } from './jobs/job-form/job-form';

@Component({
  imports: [RouterOutlet, Job, JobForm],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('jobtrack-ui');
}
