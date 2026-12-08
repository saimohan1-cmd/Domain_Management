package com.academicerp.controller;

import com.academicerp.dto.DomainRequest;
import com.academicerp.dto.DomainResponse;
import com.academicerp.dto.DomainStudentsResponse;
import com.academicerp.service.DomainService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/**
 * REST endpoints for Student Domain CRUD.
 * RBAC: ADMIN may do everything; NORMAL_USER may only read the domain list / details.
 */
@RestController
@RequestMapping("/api/domains")
public class DomainController {

    private final DomainService domainService;

    public DomainController(DomainService domainService) {
        this.domainService = domainService;
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','NORMAL_USER')")
    public List<DomainResponse> list(@RequestParam(required = false) String search) {
        return domainService.list(search);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','NORMAL_USER')")
    public DomainResponse get(@PathVariable Long id) {
        return domainService.get(id);
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<DomainResponse> create(@Valid @RequestBody DomainRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(domainService.create(request));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public DomainResponse update(@PathVariable Long id, @Valid @RequestBody DomainRequest request) {
        return domainService.update(id, request);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        domainService.delete(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}/students")
    @PreAuthorize("hasRole('ADMIN')")
    public DomainStudentsResponse students(@PathVariable Long id) {
        return domainService.listStudents(id);
    }
}
