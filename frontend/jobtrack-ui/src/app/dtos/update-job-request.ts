export interface UpdateJobRequest {
  title: string;
  company: string;
  status: string;
  dateApplied: string;
  notes?: string;
  cvLink?: string;
  jobAdLink?: string;
}
