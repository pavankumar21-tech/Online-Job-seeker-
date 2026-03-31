package com.jobportal.backend.controller;
import com.jobportal.backend.dto.ApplicationRequest;
import com.jobportal.backend.entity.Application;
import com.jobportal.backend.service.ApplicationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/applications") @CrossOrigin(origins = "http://localhost:5173")
public class ApplicationController {
    @Autowired private ApplicationService applicationService;
    @PostMapping("/apply")
    public ResponseEntity<?> applyJob(@RequestBody ApplicationRequest request, @AuthenticationPrincipal UserDetails u) {
        try { return ResponseEntity.ok(applicationService.applyJob(request, u.getUsername())); }
        catch (Exception e) { return ResponseEntity.badRequest().body(e.getMessage()); }
    }
    @GetMapping("/my-applications") public ResponseEntity<List<Application>> getMyApplications(@AuthenticationPrincipal UserDetails u) { return ResponseEntity.ok(applicationService.getMyApplications(u.getUsername())); }
    @GetMapping("/job/{jobId}") public ResponseEntity<List<Application>> getApplicationsForJob(@PathVariable Long jobId) { return ResponseEntity.ok(applicationService.getApplicationsForJob(jobId)); }
    @PutMapping("/{id}/status") public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestParam String status) {
        try { return ResponseEntity.ok(applicationService.updateStatus(id, status)); }
        catch (Exception e) { return ResponseEntity.badRequest().body(e.getMessage()); }
    }
}
