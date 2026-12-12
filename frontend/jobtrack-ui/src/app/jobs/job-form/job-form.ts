import { FormsModule } from '@angular/forms';
import { JobService } from '../job.service';
import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-job-form',
  imports: [FormsModule],
  templateUrl: './job-form.html',
  styleUrl: './job-form.css',
})
export class JobForm {

  @Output() jobAdded = new EventEmitter<void>();

  job = {
    title: '',
    company: '',
    status: '',
    dateApplied: '',
    notes: '',
    cvLink: '',
    jobAdLink: ''
  };

  constructor(private jobService: JobService) {}

  saveJob() {
    this.jobService.createJob(this.job).subscribe(() => {
      console.log('Job saved');
      this.jobAdded.emit();
    });
  }
}