package com.academicerp.service;

import com.academicerp.dto.DomainRequest;
import com.academicerp.dto.DomainResponse;
import com.academicerp.dto.DomainStudentsResponse;
import com.academicerp.dto.StudentResponse;
import com.academicerp.entity.Domain;
import com.academicerp.exception.BusinessRuleException;
import com.academicerp.exception.ConflictException;
import com.academicerp.exception.ResourceNotFoundException;
import com.academicerp.repository.DomainRepository;
import com.academicerp.repository.StudentRepository;
import com.academicerp.repository.StudentRepository.DomainEnrolment;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** Business logic for Student Domain CRUD and "view students of a domain". */
@Service
public class DomainService {

    private final DomainRepository domainRepository;
    private final StudentRepository studentRepository;

    public DomainService(DomainRepository domainRepository, StudentRepository studentRepository) {
        this.domainRepository = domainRepository;
        this.studentRepository = studentRepository;
    }

    @Transactional(readOnly = true)
    public List<DomainResponse> list(String search) {
        Sort sort = Sort.by(Sort.Order.asc("program"), Sort.Order.desc("batch"));
        List<Domain> domains = (search == null || search.isBlank())
                ? domainRepository.findAll(sort)
                : domainRepository.findByProgramContainingIgnoreCase(search.trim(), sort);
        Map<Long, Long> enrolment = studentRepository.countGroupedByDomain().stream()
                .collect(Collectors.toMap(DomainEnrolment::getDomainId, DomainEnrolment::getTotal));
        return domains.stream()
                .map(d -> DomainResponse.from(d, enrolment.getOrDefault(d.getId(), 0L)))
                .toList();
    }

    @Transactional(readOnly = true)
    public DomainResponse get(Long id) {
        Domain domain = findOrThrow(id);
        return DomainResponse.from(domain, studentRepository.countByDomainId(id));
    }

    @Transactional
    public DomainResponse create(DomainRequest request) {
        String program = request.program().trim();
        if (domainRepository.existsByProgramIgnoreCaseAndBatch(program, request.batch())) {
            throw new ConflictException("The domain '" + program + "' for batch " + request.batch()
                    + " already exists.");
        }
        Domain domain = new Domain();
        apply(domain, request, program);
        return DomainResponse.from(domainRepository.save(domain), 0);
    }

    @Transactional
    public DomainResponse update(Long id, DomainRequest request) {
        Domain domain = findOrThrow(id);
        String program = request.program().trim();
        if (domainRepository.existsByProgramIgnoreCaseAndBatchAndIdNot(program, request.batch(), id)) {
            throw new ConflictException("Another domain '" + program + "' for batch " + request.batch()
                    + " already exists.");
        }
        long enrolled = studentRepository.countByDomainId(id);
        if (request.capacity() < enrolled) {
            throw new BusinessRuleException("Capacity cannot be reduced to " + request.capacity()
                    + " because " + enrolled + " students are already enrolled in this domain.");
        }
        apply(domain, request, program);
        return DomainResponse.from(domainRepository.save(domain), enrolled);
    }

    @Transactional
    public void delete(Long id) {
        Domain domain = findOrThrow(id);
        long enrolled = studentRepository.countByDomainId(id);
        if (enrolled > 0) {
            throw new ConflictException("Domain '" + domain.getProgram() + " (" + domain.getBatch()
                    + ")' cannot be deleted because "
                    + enrolled + " students belong to it.");
        }
        domainRepository.delete(domain);
    }

    @Transactional(readOnly = true)
    public DomainStudentsResponse listStudents(Long id) {
        Domain domain = findOrThrow(id);
        List<StudentResponse> students = studentRepository.findByDomainIdOrderByRollNumberAsc(id).stream()
                .map(StudentResponse::from)
                .toList();
        return new DomainStudentsResponse(DomainResponse.from(domain, students.size()), students);
    }

    private Domain findOrThrow(Long id) {
        return domainRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Domain with id " + id + " was not found."));
    }

    private void apply(Domain domain, DomainRequest request, String trimmedProgram) {
        domain.setProgram(trimmedProgram);
        domain.setBatch(request.batch());
        domain.setCapacity(request.capacity());
        domain.setQualification(request.qualification().trim());
    }
}
