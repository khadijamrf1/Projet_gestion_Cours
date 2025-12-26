package com.example.demo.Controller;

import com.example.demo.Entity.users;
import com.example.demo.Repository.RepositoryUser;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.*;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:4200", allowCredentials = "true")
public class AuthController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private RepositoryUser userRepository;

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody Map<String, String> credentials, HttpServletRequest request) {
        Map<String, Object> response = new HashMap<>();

        try {
            // ✅ 1. Authentifier l'utilisateur
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            credentials.get("nom"),
                            credentials.get("password")
                    )
            );

            // ✅ 2. SAUVEGARDER dans le SecurityContext
            SecurityContextHolder.getContext().setAuthentication(authentication);
            
            // ✅ 3. SAUVEGARDER la session HTTP
            HttpSession session = request.getSession(true);
            session.setAttribute(
                HttpSessionSecurityContextRepository.SPRING_SECURITY_CONTEXT_KEY,
                SecurityContextHolder.getContext()
            );

            // ✅ 4. Récupérer les infos utilisateur
            users user = userRepository.findByNom(credentials.get("nom"))
                    .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));

            System.out.println("✅ Login réussi pour: " + user.getNom() + " - Session ID: " + session.getId());

            response.put("status", "success");
            response.put("nom", user.getNom());
            response.put("email", user.getEmail());
            response.put("role", user.getRole().getNom());
            response.put("message", "Connexion réussie");

        } catch (AuthenticationException e) {
            System.out.println("❌ Échec authentification: " + e.getMessage());
            response.put("status", "error");
            response.put("message", "Nom d'utilisateur ou mot de passe incorrect");
        }

        return response;
    }
}