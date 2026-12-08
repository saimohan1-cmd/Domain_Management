package com.academicerp.repository;

import com.academicerp.entity.Domain;
import java.util.List;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DomainRepository extends JpaRepository<Domain, Long> {

    boolean existsByProgramIgnoreCaseAndBatch(String program, Integer batch);

    boolean existsByProgramIgnoreCaseAndBatchAndIdNot(String program, Integer batch, Long id);

    List<Domain> findByProgramContainingIgnoreCase(String program, Sort sort);
}
