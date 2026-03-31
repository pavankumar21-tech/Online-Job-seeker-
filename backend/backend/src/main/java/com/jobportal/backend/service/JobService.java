package com.jobportal.backend.service;
import com.jobportal.backend.dto.JobRequest;
import com.jobportal.backend.entity.*;
import com.jobportal.backend.enums.JobType;
import com.jobportal.backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
@Service
public class JobService {
    @Autowired private JobRepository jobRepository;
    @Autowired private UserRepository userRepository;
    public Job postJob(JobRequest request, String employerEmail) {
        User employer = userRepository.findByEmail(employerEmail).orElseThrow(() -> new RuntimeException("User not found"));
        Job job = new Job();
        job.setTitle(request.getTitle()); job.setDescription(request.getDescription());
        job.setCompanyName(request.getCompanyName()); job.setLocation(request.getLocation());
        job.setJobType(JobType.valueOf(request.getJobType()));
        job.setSalaryMin(request.getSalaryMin()); job.setSalaryMax(request.getSalaryMax());
        job.setExperienceRequired(request.getExperienceRequired());
        job.setSkillsRequired(request.getSkillsRequired()); job.setOpenings(request.getOpenings());
        job.setEmployer(employer);
        return jobRepository.save(job);
    }
    public List<Job> getAllJobs() { return jobRepository.findByIsActiveTrue(); }
    public List<Job> searchJobs(String keyword) { return jobRepository.searchJobs(keyword); }
    public List<Job> getMyJobs(String employerEmail) {
        User employer = userRepository.findByEmail(employerEmail).orElseThrow(() -> new RuntimeException("User not found"));
        return jobRepository.findByEmployer(employer);
    }
    public Job getJobById(Long id) { return jobRepository.findById(id).orElseThrow(() -> new RuntimeException("Job not found")); }
    public void deleteJob(Long id) { jobRepository.deleteById(id); }
}
