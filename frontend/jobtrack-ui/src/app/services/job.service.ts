import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';
import { Job } from '../models/job';
import { CreateJobRequest } from '../dtos/create-job-request';

@Injectable({
  providedIn: 'root',
})
export class JobService {
  private apiUrl = 'http://localhost:5103/api/jobs';

  jobs = signal<Job[]>([]);

  constructor(private http: HttpClient) {}

  getJobs() {
    return this.http.get<Job[]>(this.apiUrl).pipe(
      tap((jobs) => {
        this.jobs.set(jobs);
      }),
    );
  }

  createJob(job: CreateJobRequest) {
    return this.http.post<Job>(this.apiUrl, job).pipe(
      tap((createdJob) => {
        this.jobs.update((currentJobs) => [...currentJobs, createdJob]);
      }),
    );
  }

  deleteJob(jobId: number) {
    return this.http.delete<void>(`${this.apiUrl}/${jobId}`).pipe(
      tap(() => {
        this.jobs.update((currentJobs) => currentJobs.filter((job) => job.id !== jobId));
      }),
    );
  }
}
