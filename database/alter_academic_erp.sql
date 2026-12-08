-- =====================================================================
-- alter_academic_erp.sql
-- Adds unique keys, CHECK constraints, foreign keys and indexes.
-- Run after create_academic_erp.sql and before insert_academic_erp.sql
-- =====================================================================
USE academic_erp;

-- departments ---------------------------------------------------------
ALTER TABLE departments
    ADD CONSTRAINT uq_departments_name UNIQUE (name),
    ADD CONSTRAINT chk_departments_capacity CHECK (capacity > 0);

-- employees -----------------------------------------------------------
ALTER TABLE employees
    ADD CONSTRAINT uq_employees_email UNIQUE (email),
    ADD CONSTRAINT chk_employees_role CHECK (role IN ('ADMIN', 'NORMAL_USER')),
    ADD CONSTRAINT fk_employees_department FOREIGN KEY (department_id)
        REFERENCES departments (department_id)
        ON UPDATE CASCADE ON DELETE RESTRICT;

-- domains -------------------------------------------------------------
ALTER TABLE domains
    ADD CONSTRAINT uq_domains_program_batch UNIQUE (program, batch),
    ADD CONSTRAINT chk_domains_batch CHECK (batch BETWEEN 2000 AND 2100),
    ADD CONSTRAINT chk_domains_capacity CHECK (capacity > 0 AND capacity <= 5000);

-- students ------------------------------------------------------------
ALTER TABLE students
    ADD CONSTRAINT uq_students_roll_number UNIQUE (roll_number),
    ADD CONSTRAINT uq_students_email UNIQUE (email),
    ADD CONSTRAINT chk_students_cgpa CHECK (cgpa IS NULL OR cgpa BETWEEN 0 AND 10),
    ADD CONSTRAINT chk_students_credits CHECK (total_credits >= 0),
    ADD CONSTRAINT chk_students_grad_year CHECK (graduation_year BETWEEN 2000 AND 2150),
    ADD CONSTRAINT fk_students_domain FOREIGN KEY (domain_id)
        REFERENCES domains (domain_id)
        ON UPDATE CASCADE ON DELETE RESTRICT;   -- a domain with students cannot be deleted

-- InnoDB creates an index for every FK automatically (employees.department_id,
-- students.domain_id). One extra index supports name look-ups.
CREATE INDEX idx_students_name ON students (last_name, first_name);
