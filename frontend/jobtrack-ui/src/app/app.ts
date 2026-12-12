import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Job } from './jobs/job';

@Component({
  imports: [RouterOutlet, Job],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('jobtrack-ui');
}
