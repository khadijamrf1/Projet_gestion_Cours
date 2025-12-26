package com.example.demo.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.demo.Entity.Module;
import com.example.demo.Entity.users;
public interface RepositoryModule extends JpaRepository <Module, Long>{
      List<Module> findByProfesseur(users professeur);
}
