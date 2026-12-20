package com.example.jobtracker.controller;
import com.example.jobtracker.model.JobApplication;
import com.example.jobtracker.service.JobApplicationService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/applications")
public class JobApplicationController {
    private final JobApplicationService service;
    public JobApplicationController(JobApplicationService service) {
        this.service = service;
    }
    @GetMapping
    public List<JobApplication> getAll() { return service.getAll(); }
    @GetMapping("/{id}")
    public JobApplication getById(@PathVariable Long id) { return service.getById(id); }
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public JobApplication create(@Valid @RequestBody JobApplication application) {
        return service.create(application);
    }
    @PutMapping("/{id}")
    public JobApplication update(@PathVariable Long id,
            @Valid @RequestBody JobApplication application) {
        return service.update(id, application);
    }
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) { service.delete(id); }
    @GetMapping("/search")
    public List<JobApplication> search(@RequestParam String company) {
        return service.searchByCompany(company);
    }
}
