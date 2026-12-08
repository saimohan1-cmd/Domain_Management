package com.academicerp.dto;

import com.academicerp.entity.Employee;
import com.academicerp.entity.Role;

public record UserInfo(Long id, String name, String email, String title, Role role, String department) {
    public static UserInfo from(Employee e) {
        return new UserInfo(e.getId(), e.getFullName(), e.getEmail(), e.getTitle(), e.getRole(),
                e.getDepartment().getName());
    }
}
