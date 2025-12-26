package com.example.demo.Config;



import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.example.demo.Entity.Role;
import com.example.demo.Entity.users;
import com.example.demo.Repository.RepositoryRole;
import com.example.demo.Repository.RepositoryUser;

//@Configuration
public class DataInit {

    @Bean
    CommandLineRunner init(RepositoryRole roleRepo, RepositoryUser userRepo, PasswordEncoder encoder) {
        return args -> {

            // ---- Création des rôles ----
            Role etudiantRole = new Role();
            etudiantRole.setNom("ETUDIANT1");

            Role profRole = new Role();
            profRole.setNom("PROF1");

            roleRepo.save(etudiantRole);
            roleRepo.save(profRole);

            // ---- Création des utilisateurs ----
            users etudiant = new users();
            etudiant.setNom("meryem");
            etudiant.setPassword(encoder.encode("meryem1"));
            etudiant.setRole(etudiantRole);

            users prof = new users();
            prof.setNom("khrissi");
            prof.setPassword(encoder.encode("khrissi1"));
            prof.setRole(profRole); 

            userRepo.save(etudiant);
            userRepo.save(prof);
        };
    }
}
