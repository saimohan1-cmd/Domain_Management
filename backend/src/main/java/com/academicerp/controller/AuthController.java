package com.academicerp.controller;

import com.academicerp.dto.AuthResponse;
import com.academicerp.dto.GoogleLoginRequest;
import com.academicerp.dto.UserInfo;
import com.academicerp.service.AuthService;
import jakarta.validation.Valid;
import java.security.Principal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    /** Exchange a Google ID token for the application JWT. */
    @PostMapping("/google")
    public AuthResponse googleLogin(@Valid @RequestBody GoogleLoginRequest request) {
        return authService.loginWithGoogle(request.idToken());
    }

    /** Returns the signed-in user (used by the front-end on page reload). */
    @GetMapping("/me")
    public UserInfo me(Principal principal) {
        return authService.currentUser(principal.getName());
    }
}
