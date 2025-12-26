package com.example.demo.Service;

import java.util.List;

import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.example.demo.Entity.users;
import com.example.demo.Repository.RepositoryUser;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    private final RepositoryUser userRepository;
    
    public CustomUserDetailsService(RepositoryUser userRepository) {
        this.userRepository = userRepository;
    }
    
    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        users user = userRepository.findByNom(username)
                .orElseThrow(() -> new UsernameNotFoundException("Utilisateur non trouvé: " + username));
        
        // ✅ Log pour debug
        String roleName = user.getRole().getNom();
        System.out.println("🔹 Chargement utilisateur: " + user.getNom() + " - Rôle: " + roleName);
        
        // ✅ Retourner l'authority SANS le préfixe ROLE_
        return new org.springframework.security.core.userdetails.User(
                user.getNom(), 
                user.getPassword(), 
                true,  // enabled
                true,  // accountNonExpired
                true,  // credentialsNonExpired
                true,  // accountNonLocked
                List.of(new SimpleGrantedAuthority(roleName)) // ✅ Sans "ROLE_"
        );
    }
}