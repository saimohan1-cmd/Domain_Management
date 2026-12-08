-- =====================================================================
-- insert_academic_erp.sql
-- Seed / demo data.
-- !! Before running, replace the two placeholder e-mails below with REAL
-- !! Google accounts: one for the Admin and a DIFFERENT one for the Normal User.
-- !! (Editing this file later does NOT change rows already in the database.)
-- =====================================================================
USE academic_erp;

INSERT INTO departments (name, capacity) VALUES
    ('Administration', 20),
    ('Academics',      50),
    ('Library',        15);

INSERT INTO employees (first_name, last_name, email, title, role, active, department_id) VALUES
    ('Sai', 'Mohan',   'REPLACE_WITH_ADMIN_GMAIL@gmail.com', 'Administrative Officer', 'ADMIN', 1,
        (SELECT department_id FROM departments WHERE name = 'Administration')),
    ('Test', 'User', 'REPLACE_WITH_USER_GMAIL@gmail.com',  'Programme Coordinator', 'NORMAL_USER', 1,
        (SELECT department_id FROM departments WHERE name = 'Academics'));

INSERT INTO domains (program, batch, capacity, qualification) VALUES
    ('MTech CSE',  2025, 60, 'B.E./B.Tech in CSE/IT/ECE or equivalent with a valid GATE score'),
    ('IMTech CSE', 2025, 40, 'Class XII with Physics, Chemistry, Mathematics; qualified in JEE Main'),
    ('IMTech ECE', 2025, 40, 'Class XII with Physics, Chemistry, Mathematics; qualified in JEE Main'),
    ('MTech ECE',  2025, 50, 'B.E./B.Tech in ECE/EEE/Instrumentation or equivalent with a valid GATE score'),
    ('MTech DSAI', 2025, 45, 'B.E./B.Tech in any branch with strong mathematics and a valid GATE score'),
    ('MTech VLSI', 2025, 30, 'B.E./B.Tech in ECE/EEE with a valid GATE score'),    -- empty: delete demo
    ('MTech CSE',  2026, 60, 'B.E./B.Tech in CSE/IT/ECE or equivalent with a valid GATE score');

INSERT INTO students (roll_number, first_name, last_name, email, cgpa, total_credits,
                      graduation_year, domain_id) VALUES
    ('MT2025001', 'Aarav', 'Sharma', 'aarav.sharma@example.edu', 8.45, 24, 2027,
        (SELECT domain_id FROM domains WHERE program = 'MTech CSE' AND batch = 2025)),
    ('MT2025002', 'Diya', 'Menon', 'diya.menon@example.edu', 9.10, 26, 2027,
        (SELECT domain_id FROM domains WHERE program = 'MTech CSE' AND batch = 2025)),
    ('MT2025003', 'Kabir', 'Iyer', 'kabir.iyer@example.edu', 7.82, 22, 2027,
        (SELECT domain_id FROM domains WHERE program = 'MTech CSE' AND batch = 2025)),
    ('MT2025004', 'Meera', 'Nair', 'meera.nair@example.edu', 8.90, 24, 2027,
        (SELECT domain_id FROM domains WHERE program = 'MTech CSE' AND batch = 2025)),
    ('MT2025005', 'Rohan', 'Gupta', 'rohan.gupta@example.edu', NULL, 0, 2027,
        (SELECT domain_id FROM domains WHERE program = 'MTech CSE' AND batch = 2025)),
    ('IMT2025001', 'Ishaan', 'Reddy', 'ishaan.reddy@example.edu', 8.20, 20, 2030,
        (SELECT domain_id FROM domains WHERE program = 'IMTech CSE' AND batch = 2025)),
    ('IMT2025002', 'Sanya', 'Kapoor', 'sanya.kapoor@example.edu', 8.75, 22, 2030,
        (SELECT domain_id FROM domains WHERE program = 'IMTech CSE' AND batch = 2025)),
    ('IMT2025003', 'Vihaan', 'Joshi', 'vihaan.joshi@example.edu', 7.95, 20, 2030,
        (SELECT domain_id FROM domains WHERE program = 'IMTech CSE' AND batch = 2025)),
    ('IMT2025101', 'Ananya', 'Pillai', 'ananya.pillai@example.edu', 9.25, 22, 2030,
        (SELECT domain_id FROM domains WHERE program = 'IMTech ECE' AND batch = 2025)),
    ('IMT2025102', 'Arjun', 'Bhat', 'arjun.bhat@example.edu', 8.05, 20, 2030,
        (SELECT domain_id FROM domains WHERE program = 'IMTech ECE' AND batch = 2025)),
    ('MT2025201', 'Neha', 'Desai', 'neha.desai@example.edu', 8.60, 24, 2027,
        (SELECT domain_id FROM domains WHERE program = 'MTech ECE' AND batch = 2025)),
    ('MT2025202', 'Pranav', 'Kulkarni', 'pranav.kulkarni@example.edu', 7.70, 22, 2027,
        (SELECT domain_id FROM domains WHERE program = 'MTech ECE' AND batch = 2025)),
    ('MT2025301', 'Tara', 'Singh', 'tara.singh@example.edu', 9.40, 26, 2027,
        (SELECT domain_id FROM domains WHERE program = 'MTech DSAI' AND batch = 2025)),
    ('MT2025302', 'Yash', 'Patel', 'yash.patel@example.edu', 8.30, 24, 2027,
        (SELECT domain_id FROM domains WHERE program = 'MTech DSAI' AND batch = 2025)),
    ('MT2025303', 'Zoya', 'Khan', 'zoya.khan@example.edu', 8.85, 24, 2027,
        (SELECT domain_id FROM domains WHERE program = 'MTech DSAI' AND batch = 2025));
