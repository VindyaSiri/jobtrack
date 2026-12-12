import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JobService } from './job.service';

@Component({
  selector: 'app-job',
  imports: [CommonModule],
  templateUrl: './job.html',
  styleUrl: './job.css',
})
export class Job implements OnInit {

  jobs = signal<any[]>([]);

  constructor(private jobService: JobService) {}

  ngOnInit(): void {
    this.jobService.getJobs().subscribe(data => {
      console.log('Jobs from API:', data);
      this.jobs.set(data as any[]);
    });
  }
}