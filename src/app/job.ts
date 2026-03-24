import { Injectable } from '@angular/core';

export interface JobData {
  id: number;
  role: string;
  company: string;
  status: 'Applied' | 'Interview' | 'Offer' | 'Rejected';
  date: string;
}

@Injectable({
  providedIn: 'root',
})

export class JobService {
  private jobs: JobData[] = [];
  getJobs(): JobData[] {
    return this.jobs;
  }
  addJob(newRole: string, newCompany: string, newStatus: 'Applied' | 'Interview' | 'Offer' | 'Rejected', newDate: string){
    const jobToAdd: JobData = {
      id: this.jobs.length + 1,
      role: newRole,
      company: newCompany,
      status: newStatus,
      date: newDate
    }
    this.jobs.push(jobToAdd);
  }
  deleteJob(id: number) {
    this.jobs = this.jobs.filter(job => job.id !== id);
  }
}