import { FormsModule } from '@angular/forms';
import { JobService } from '../../../services/job.service';
import { Component, effect, inject, signal } from '@angular/core';
import { CreateJobRequest } from '../../../dtos/create-job-request';
import { UpdateJobRequest } from '../../../dtos/update-job-request';

@Component({
  selector: 'app-job-form',
  imports: [FormsModule],
  templateUrl: './job-form.component.html',
  styleUrl: './job-form.component.css',
})
export class JobFormComponent {
  private jobService = inject(JobService);

  selectedJob = this.jobService.selectedJob;
  isSaving = signal(false);
  errorMessage = signal('');

  job = signal<CreateJobRequest>({
    title: '',
    company: '',
    status: '',
    dateApplied: '',
    notes: '',
    cvLink: '',
    jobAdLink: '',
  });

  constructor() {
    effect(() => {
      const selected = this.selectedJob();

      if (!selected) {
        return;
      }

      this.job.set({
        title: selected.title,
        company: selected.company,
        status: selected.status,
        dateApplied: selected.dateApplied,
        notes: selected.notes,
        cvLink: selected.cvLink,
        jobAdLink: selected.jobAdLink,
      });
    });
  }

  saveJob() {
    this.isSaving.set(true);
    this.errorMessage.set('');
    const selected = this.selectedJob();

    if (selected) {
      const updateRequest: UpdateJobRequest = {
        title: this.job().title,
        company: this.job().company,
        status: this.job().status,
        dateApplied: this.job().dateApplied ?? '',
        notes: this.job().notes,
        cvLink: this.job().cvLink,
        jobAdLink: this.job().jobAdLink,
      };

      this.jobService.updateJob(selected.id, updateRequest).subscribe({
        next: () => {
          console.log('Job updated');

          this.jobService.clearSelectedJob();
          this.resetForm();
        },

        error: () => {
          this.handleError('Unable to update job. Please try again.');
        },

        complete: () => {
          this.isSaving.set(false);
        },
      });
    } else {
      this.jobService.createJob(this.job()).subscribe({
        next: () => {
          console.log('Job created');
          this.resetForm();
        },

        error: () => {
          this.handleError('Unable to save job. Please try again.');
        },

        complete: () => {
          this.isSaving.set(false);
        },
      });
    }
  }

  cancelEdit() {
    this.jobService.clearSelectedJob();
    this.resetForm();
  }

  resetForm() {
    this.job.set({
      title: '',
      company: '',
      status: '',
      dateApplied: '',
      notes: '',
      cvLink: '',
      jobAdLink: '',
    });
  }

  private handleError(message: string) {
    this.errorMessage.set(message);
    this.isSaving.set(false);
  }
}
