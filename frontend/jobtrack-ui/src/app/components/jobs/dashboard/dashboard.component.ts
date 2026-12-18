import { Component, computed, inject } from '@angular/core';
import { JobService } from '../../../services/job.service';

@Component({
  imports: [],
  selector: 'app-dashboard',
  styleUrl: './dashboard.component.css',
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent {
  private jobService = inject(JobService);

  jobs = this.jobService.jobs;

  totalJobs = computed(() => this.jobs().length);
  appliedJobs = computed(() => this.countByStatus('Applied'));
  consideringJobs = computed(() => this.countByStatus('Considering'));
  interviewingJobs = computed(() => this.countByStatus('Interviewing'));
  rejectedJobs = computed(() => this.countByStatus('Rejected'));
  expiredJobs = computed(() => this.countByStatus('Expired'));

  private countByStatus(status: string): number {
    return this.jobs().filter((job) => job.status === status).length;
  }
}
