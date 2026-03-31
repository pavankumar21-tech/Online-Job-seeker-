package com.jobportal.backend.service;
import com.jobportal.backend.dto.ApplicationRequest;
import com.jobportal.backend.entity.*;
import com.jobportal.backend.enums.ApplicationStatus;
import com.jobportal.backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
@Service
public class ApplicationService {
    @Autowired private ApplicationRepository applicationRepository;
    @Autowired private JobRepository jobRepository;
    @Autowired private UserRepository userRepository;
    @Autowired private NotificationRepository notificationRepository;
    public Application applyJob(ApplicationRequest request, String applicantEmail) {
        User applicant = userRepository.findByEmail(applicantEmail).orElseThrow(() -> new RuntimeException("User not found"));
        Job job = jobRepository.findById(request.getJobId()).orElseThrow(() -> new RuntimeException("Job not found"));
        if (applicationRepository.existsByJobAndApplicant(job, applicant)) throw new RuntimeException("Already applied!");
        Application application = new Application();
        application.setJob(job); application.setApplicant(applicant); application.setCoverLetter(request.getCoverLetter());
        Application saved = applicationRepository.save(application);
        Notification n = new Notification();
        n.setUser(job.getEmployer()); n.setMessage(applicant.getFullName() + " applied for " + job.getTitle()); n.setType("APPLICATION");
        notificationRepository.save(n);
        return saved;
    }
    public List<Application> getMyApplications(String email) {
        User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        return applicationRepository.findByApplicant(user);
    }
    public List<Application> getApplicationsForJob(Long jobId) {
        Job job = jobRepository.findById(jobId).orElseThrow(() -> new RuntimeException("Job not found"));
        return applicationRepository.findByJob(job);
    }
    public Application updateStatus(Long applicationId, String status) {
        Application application = applicationRepository.findById(applicationId).orElseThrow(() -> new RuntimeException("Not found"));
        application.setStatus(ApplicationStatus.valueOf(status));
        Notification n = new Notification();
        n.setUser(application.getApplicant()); n.setMessage("Your application for " + application.getJob().getTitle() + " is now: " + status); n.setType("APPLICATION");
        notificationRepository.save(n);
        return applicationRepository.save(application);
    }
}
