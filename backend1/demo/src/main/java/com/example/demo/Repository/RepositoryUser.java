package com.example.demo.Repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.Entity.users;

public interface RepositoryUser extends JpaRepository<users , Long> {

    Optional<users> findByNom(String nom);
} 
