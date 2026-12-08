-- =====================================================================
-- create_academic_erp.sql
-- Creates the schema: tables, columns, data types and primary keys only.
-- Table / column names follow the Academic-ERP class diagram.
-- Constraints / foreign keys / indexes are added in alter_academic_erp.sql
-- Run order: create_academic_erp.sql -> alter_academic_erp.sql -> insert_academic_erp.sql
-- Target: MySQL 8.0.16+ (CHECK constraints are enforced from this version)
-- =====================================================================
CREATE DATABASE IF NOT EXISTS academic_erp
    CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE academic_erp;

-- Drop in child -> parent order so the script can be re-run in development.
DROP TABLE IF EXISTS students;
DROP TABLE IF EXISTS domains;
DROP TABLE IF EXISTS employees;
DROP TABLE IF EXISTS departments;

CREATE TABLE departments (
    department_id   BIGINT        NOT NULL AUTO_INCREMENT,
    name            VARCHAR(100)  NOT NULL,
    capacity        INT           NOT NULL,
    PRIMARY KEY (department_id)
) ENGINE = InnoDB;

CREATE TABLE employees (
    employee_id     BIGINT        NOT NULL AUTO_INCREMENT,
    first_name      VARCHAR(60)   NOT NULL,
    last_name       VARCHAR(60)   NOT NULL,
    email           VARCHAR(150)  NOT NULL,   -- Google account used for OAuth login
    title           VARCHAR(100)  NULL,
    photograph_path VARCHAR(255)  NULL,
    role            VARCHAR(20)   NOT NULL DEFAULT 'NORMAL_USER',  -- RBAC addition
    active          TINYINT(1)    NOT NULL DEFAULT 1,              -- RBAC addition
    department_id   BIGINT        NOT NULL,
    PRIMARY KEY (employee_id)
) ENGINE = InnoDB;

CREATE TABLE domains (
    domain_id       BIGINT        NOT NULL AUTO_INCREMENT,
    program         VARCHAR(100)  NOT NULL,   -- e.g. 'MTech CSE', 'IMTech ECE'
    batch           SMALLINT      NOT NULL,   -- intake year, e.g. 2025
    capacity        INT           NOT NULL,
    qualification   VARCHAR(255)  NOT NULL,   -- qualification required
    PRIMARY KEY (domain_id)
) ENGINE = InnoDB;

CREATE TABLE students (
    student_id      BIGINT        NOT NULL AUTO_INCREMENT,
    roll_number     VARCHAR(20)   NOT NULL,
    first_name      VARCHAR(60)   NOT NULL,
    last_name       VARCHAR(60)   NOT NULL,
    email           VARCHAR(150)  NOT NULL,
    photograph_path VARCHAR(255)  NULL,
    cgpa            DECIMAL(4,2)  NULL,
    total_credits   INT           NOT NULL DEFAULT 0,
    graduation_year SMALLINT      NOT NULL,
    domain_id       BIGINT        NOT NULL,
    PRIMARY KEY (student_id)
) ENGINE = InnoDB;
