package com.academicerp.service;

import com.academicerp.dto.AuthResponse;
import com.academicerp.dto.UserInfo;
import com.academicerp.entity.Employee;
import com.academicerp.repository.EmployeeRepository;
import com.academicerp.security.GoogleTokenVerifier;
import com.academicerp.security.JwtService;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final GoogleTokenVerifier googleTokenVerifier;
    private final EmployeeRepository employeeRepository;
    private final JwtService jwtService;

    public AuthService(GoogleTokenVerifier googleTokenVerifier, EmployeeRepository employeeRepository,
                       JwtService jwtService) {
        this.googleTokenVerifier = googleTokenVerifier;
        this.employeeRepository = employeeRepository;
        this.jwtService = jwtService;
    }

    /**
     * 1. verify the Google token  2. map the verified e-mail to an employee (and thus a role)
     * 3. issue the application JWT. Unregistered or inactive accounts are refused with 403.
     */
    @Transactional(readOnly = true)
    public AuthResponse loginWithGoogle(String idToken) {
        String email = googleTokenVerifier.verifyAndGetEmail(idToken);
        Employee employee = employeeRepository.findByEmailWithDepartment(email)
                .filter(Employee::isActive)
                .orElseThrow(() -> new AccessDeniedException(
                        "The account " + email + " is not registered for this application."));
        String token = jwtService.generateToken(employee.getEmail(), employee.getRole());
        return new AuthResponse(token, UserInfo.from(employee));
    }

    @Transactional(readOnly = true)
    public UserInfo currentUser(String email) {
        Employee employee = employeeRepository.findByEmailWithDepartment(email)
                .filter(Employee::isActive)
                .orElseThrow(() -> new BadCredentialsException("Account no longer active. Please sign in again."));
        return UserInfo.from(employee);
    }
}
