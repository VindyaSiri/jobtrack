import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JobService } from '../../../services/job.service';
import { Job } from '../../../models/job';

@Component({
  selector: 'app-job-list',
  imports: [CommonModule],
  templateUrl: './job-list.component.html',
  styleUrl: './job-list.component.css',
})
export class JobListComponent implements OnInit {
  private jobService = inject(JobService);

  jobs = this.jobService.jobs;
  selectedJob: Job | null = null;

  ngOnInit(): void {
    this.jobService.getJobs().subscribe();
  }

  editJob(job: Job) {
    this.jobService.selectedJob.set(job);
  }

  deleteJob(jobId: string) {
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
