import { Component, computed, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JobService } from '../../../services/job.service';
import { Job } from '../../../models/job';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-job-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './job-list.component.html',
  styleUrl: './job-list.component.css',
})
export class JobListComponent implements OnInit {
  private jobService = inject(JobService);

  jobs = this.jobService.jobs;
  selectedJob: Job | null = null;
  searchTerm = signal('');
  selectedStatus = signal('All');

  // Filter jobs
  filteredJobs = computed(() => {
    const search = this.searchTerm().toLowerCase();
    const status = this.selectedStatus();

    return this.jobs().filter((job) => {
      const matchesSearch =
        job.title.toLowerCase().includes(search) || job.company.toLowerCase().includes(search);

      const matchesStatus = status === 'All' || job.status === status;

      return matchesSearch && matchesStatus;
    });
  });

  // Sort jobs
  sortedJobs = computed(() => {
    return [...this.filteredJobs()].sort(
      (a, b) => new Date(b.dateApplied).getTime() - new Date(a.dateApplied).getTime(),
    );
  });

  ngOnInit(): void {
    this.jobService.getJobs().subscribe();
  }

  // Edit job
  editJob(job: Job) {
    this.jobService.selectedJob.set(job);
  }

  // Delete jobs
  deleteJob(jobId: string) {
    const deleteConfirmation = window.confirm('Are you sure want to delete this job? ');

    // Exit deleting on 'Cancel'
    if (!deleteConfirmation) {
      return;
    }
    // Continue deleting process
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
