package com.bhabana.jobtracker.controller;

import com.bhabana.jobtracker.model.JobApplication;
import com.bhabana.jobtracker.repository.JobApplicationRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jobs")
public class JobApplicationController {

    private final JobApplicationRepository jobRepository;

    public JobApplicationController(JobApplicationRepository jobRepository) {
        this.jobRepository = jobRepository;
    }

    // GET all jobs
    @GetMapping
    public List<JobApplication> getAllJobs() {
        return jobRepository.findAll();
    }

    // POST add job
    @PostMapping
    public JobApplication addJob(@RequestBody JobApplication job) {
        return jobRepository.save(job);
    }

    // PUT update job
    @PutMapping("/{id}")
    public JobApplication updateJob(@PathVariable int id, @RequestBody JobApplication updatedJob) {

        JobApplication job = jobRepository.findById(id).orElse(null);

        if (job != null) {
            job.setCompanyName(updatedJob.getCompanyName());
            job.setRole(updatedJob.getRole());
            job.setAppliedDate(updatedJob.getAppliedDate());
            job.setStatus(updatedJob.getStatus());
            job.setLocation(updatedJob.getLocation());

            return jobRepository.save(job);
        }

        return null;
    }

    // DELETE job
    @DeleteMapping("/{id}")
    public String deleteJob(@PathVariable int id) {

        if (jobRepository.existsById(id)) {
            jobRepository.deleteById(id);
            return "Job deleted successfully";
        }

        return "Job not found";
    }
}