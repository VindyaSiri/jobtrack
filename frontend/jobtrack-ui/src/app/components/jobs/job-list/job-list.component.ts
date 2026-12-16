import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JobService } from '../../../services/job.service';

@Component({
  selector: 'app-job-list',
  imports: [CommonModule],
  templateUrl: './job-list.component.html',
  styleUrl: './job-list.component.css',
})
export class JobListComponent implements OnInit {
  private jobService = inject(JobService);

  jobs = this.jobService.jobs;

  ngOnInit(): void {
    this.jobService.getJobs().subscribe();
  }

  deleteJob(jobId: number) {
    this.jobService.deleteJob(jobId).subscribe({
      next: () => {
        console.log('Job deleted successfully');
      },
      error: (error) => {
        console.error('Unable to delete job. Please try again. ', error);
      },
    });
  }
}
