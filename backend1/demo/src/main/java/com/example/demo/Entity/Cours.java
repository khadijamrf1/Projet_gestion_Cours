package com.example.demo.Entity;

import java.time.LocalDate;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
public class Cours {
  
@Id
@GeneratedValue(strategy = GenerationType.IDENTITY)

private Long id;
private String name;
private String pdfPath;
private LocalDate datePublication;

@ManyToOne 
 @JoinColumn(name = "module_id")
    private Module module;

}
