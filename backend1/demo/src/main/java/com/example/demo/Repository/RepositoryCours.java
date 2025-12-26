package com.example.demo.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.Entity.Cours;

public interface  RepositoryCours  extends JpaRepository <Cours , Long >{
      List<Cours> findByModuleId(Long moduleId);
}
