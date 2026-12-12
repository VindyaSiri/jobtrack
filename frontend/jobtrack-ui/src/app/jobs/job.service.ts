import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class JobService {

  private apiUrl = 'http://localhost:5103/api/jobs';

  constructor(private http: HttpClient) {}

  getJobs() {
    return this.http.get(this.apiUrl);
  }

   createJob(job: any) {
    return this.http.post(this.apiUrl, job);
  }
}