import { Component, OnInit } from '@angular/core';
import { JobService, JobData } from '../job';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  myJobs: JobData[] = [];
  constructor(private jobService: JobService) {}
  ngOnInit() {
    this.myJobs = this.jobService.getJobs();
  }
  addNewJob(newRole: string, newCompany: string, newStatus: any, newDate: string) {
    if (!newRole || !newCompany || !newDate) {
      alert('Please fill in all fields');
      return;
    }
    this.jobService.addJob(newRole, newCompany, newStatus, newDate);
    this.myJobs = this.jobService.getJobs();
  }  
  changeStatus(id: number, newStatus: any) {
    const jobToUpdate= this.myJobs.find(job => job.id === id);
    if (jobToUpdate) {
      jobToUpdate.status = newStatus;
    }
    this.myJobs = [...this.myJobs];
  }
  removeJob(id: number) {
    this.jobService.deleteJob(id);
    this.myJobs = this.jobService.getJobs();
  } 
}
