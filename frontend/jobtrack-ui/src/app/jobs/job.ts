import { Component, OnInit } from '@angular/core';
import { JobService } from './job.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-job',
  imports: [CommonModule],
  templateUrl: './job.html',
  styleUrl: './job.css',
})
export class Job implements OnInit {

  jobs: any[] = [];

  constructor(private jobService: JobService) {}

  ngOnInit(): void {
    this.jobService.getJobs().subscribe(data => {
      console.log('Jobs from API:', data);
      this.jobs = data as any[];
    });
  }
}