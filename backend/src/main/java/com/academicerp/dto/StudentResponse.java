package com.academicerp.dto;

import com.academicerp.entity.Student;
import java.math.BigDecimal;

public record StudentResponse(
        Long id,
        String rollNumber,
        String firstName,
        String lastName,
        String email,
        String photographPath,
        BigDecimal cgpa,
        Integer totalCredits,
        Integer graduationYear
) {
    public static StudentResponse from(Student s) {
        return new StudentResponse(s.getId(), s.getRollNumber(), s.getFirstName(), s.getLastName(),
                s.getEmail(), s.getPhotographPath(), s.getCgpa(), s.getTotalCredits(), s.getGraduationYear());
    }
}
