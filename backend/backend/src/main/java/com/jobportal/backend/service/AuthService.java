package com.jobportal.backend.service;
import com.jobportal.backend.dto.*;
import com.jobportal.backend.entity.*;
import com.jobportal.backend.enums.RoleName;
import com.jobportal.backend.repository.*;
import com.jobportal.backend.security.JwtUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
@Service
public class AuthService {
    @Autowired private UserRepository userRepository;
    @Autowired private RoleRepository roleRepository;
    @Autowired private PasswordEncoder passwordEncoder;
    @Autowired private AuthenticationManager authenticationManager;
    @Autowired private JwtUtils jwtUtils;
    public String register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) throw new RuntimeException("Email already exists!");
        User user = new User();
        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setPhone(request.getPhone());
        RoleName roleName = request.getRole() != null ? RoleName.valueOf(request.getRole()) : RoleName.ROLE_JOBSEEKER;
        Role role = roleRepository.findByName(roleName).orElseThrow(() -> new RuntimeException("Role not found"));
        user.getRoles().add(role);
        userRepository.save(user);
        return "User registered successfully!";
    }
    public AuthResponse login(LoginRequest request) {
        authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));
        String token = jwtUtils.generateToken(request.getEmail());
        User user = userRepository.findByEmail(request.getEmail()).get();
        String role = user.getRoles().iterator().next().getName().name();
        return new AuthResponse(token, user.getEmail(), user.getFullName(), role);
    }
}
