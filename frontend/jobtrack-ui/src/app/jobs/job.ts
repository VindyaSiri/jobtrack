import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JobService } from '../services/job.service';

@Component({
  selector: 'app-job',
  imports: [CommonModule],
  templateUrl: './job.html',
  styleUrl: './job.css',
})
export class JobComponent implements OnInit {
  private jobService = inject(JobService);

  jobs = this.jobService.jobs;

  ngOnInit(): void {
    this.jobService.getJobs().subscribe();
  }
}