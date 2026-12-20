package com.example.jobtracker.service;
import com.example.jobtracker.model.JobApplication;
import com.example.jobtracker.repository.JobApplicationRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@Service
public class JobApplicationService {
    private final JobApplicationRepository repository;
    public JobApplicationService(JobApplicationRepository repository) {
        this.repository = repository;
    }
    public List<JobApplication> getAll() { return repository.findAll(); }
    public JobApplication getById(Long id) {
        return repository.findById(id).orElseThrow(() ->
            new ResponseStatusException(HttpStatus.NOT_FOUND, "Application not found"));
    }
    public JobApplication create(JobApplication application) {
        application.setId(null);
        return repository.save(application);
    }
    public JobApplication update(Long id, JobApplication updated) {
        JobApplication existing = getById(id);
        existing.setCompanyName(updated.getCompanyName());
        existing.setJobRole(updated.getJobRole());
        existing.setJobLocation(updated.getJobLocation());
        existing.setAppliedDate(updated.getAppliedDate());
        existing.setStatus(updated.getStatus());
        existing.setJobLink(updated.getJobLink());
        existing.setNotes(updated.getNotes());
        return repository.save(existing);
    }
    public void delete(Long id) {
        repository.delete(getById(id));
    }
    public List<JobApplication> searchByCompany(String company) {
        return repository.findByCompanyNameContainingIgnoreCase(company);
    }
}
