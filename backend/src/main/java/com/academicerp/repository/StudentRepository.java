package com.academicerp.repository;

import com.academicerp.entity.Student;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface StudentRepository extends JpaRepository<Student, Long> {

    long countByDomainId(Long domainId);

    List<Student> findByDomainIdOrderByRollNumberAsc(Long domainId);

    /** Enrolment per domain in a single query (avoids N+1 when listing domains). */
    @Query("select s.domain.id as domainId, count(s) as total from Student s group by s.domain.id")
    List<DomainEnrolment> countGroupedByDomain();

    interface DomainEnrolment {
        Long getDomainId();
        Long getTotal();
    }
}
