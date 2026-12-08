package com.academicerp.repository;

import com.academicerp.entity.Employee;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    /** Loads the employee together with the department so no lazy-loading is needed later. */
    @Query("select e from Employee e join fetch e.department where lower(e.email) = lower(:email)")
    Optional<Employee> findByEmailWithDepartment(@Param("email") String email);
}
