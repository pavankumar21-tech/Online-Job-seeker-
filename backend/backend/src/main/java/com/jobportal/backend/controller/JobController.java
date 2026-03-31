package com.jobportal.backend.controller;
import com.jobportal.backend.dto.JobRequest;
import com.jobportal.backend.entity.Job;
import com.jobportal.backend.service.JobService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/jobs") @CrossOrigin(origins = "http://localhost:5173")
public class JobController {
    @Autowired private JobService jobService;
    @PostMapping("/post")
    public ResponseEntity<?> postJob(@RequestBody JobRequest request, @AuthenticationPrincipal UserDetails userDetails) {
        try { return ResponseEntity.ok(jobService.postJob(request, userDetails.getUsername())); }
        catch (Exception e) { return ResponseEntity.badRequest().body(e.getMessage()); }
    }
    @GetMapping("/all") public ResponseEntity<List<Job>> getAllJobs() { return ResponseEntity.ok(jobService.getAllJobs()); }
    @GetMapping("/search") public ResponseEntity<List<Job>> searchJobs(@RequestParam String keyword) { return ResponseEntity.ok(jobService.searchJobs(keyword)); }
    @GetMapping("/my-jobs") public ResponseEntity<List<Job>> getMyJobs(@AuthenticationPrincipal UserDetails u) { return ResponseEntity.ok(jobService.getMyJobs(u.getUsername())); }
    @GetMapping("/{id}") public ResponseEntity<?> getJobById(@PathVariable Long id) {
        try { return ResponseEntity.ok(jobService.getJobById(id)); }
        catch (Exception e) { return ResponseEntity.badRequest().body(e.getMessage()); }
    }
    @DeleteMapping("/{id}") public ResponseEntity<?> deleteJob(@PathVariable Long id) { jobService.deleteJob(id); return ResponseEntity.ok("Deleted"); }
}
