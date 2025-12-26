package com.example.demo.Service;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.example.demo.Entity.Cours;
import com.example.demo.Entity.Module;
import com.example.demo.Repository.RepositoryCours;
import com.example.demo.Repository.RepositoryModule;

@Service
public class CoursService {

    private final RepositoryCours coursRepository;
    private final RepositoryModule moduleRepository;

    // Dossier pour stocker les PDF (à adapter selon ton projet)
    private final String uploadDir = "uploads/pdf/";

    public CoursService(RepositoryCours coursRepository, RepositoryModule moduleRepository) {
        this.coursRepository = coursRepository;
        this.moduleRepository = moduleRepository;

        // Créer le dossier si il n'existe pas
        File dir = new File(uploadDir);
        if (!dir.exists()) {
            dir.mkdirs();
        }
    }

    // ✅ PROF : ajouter un cours avec PDF
    public Cours ajouterCoursAvecPdf(Long moduleId, String name, MultipartFile pdf) {

        Module module = moduleRepository.findById(moduleId)
                .orElseThrow(() -> new RuntimeException("Module non trouvé"));

        Cours cours = new Cours();
        cours.setName(name);
        cours.setModule(module);
        cours.setDatePublication(LocalDate.now());

        // Sauvegarder le PDF sur le serveur
        if (pdf != null && !pdf.isEmpty()) {
            try {
                String fileName = System.currentTimeMillis() + "_" + pdf.getOriginalFilename();
                Path filePath = Paths.get(uploadDir + fileName);
                Files.write(filePath, pdf.getBytes());
                cours.setPdfPath(fileName); // enregistrer le nom du fichier en base
            } catch (IOException e) {
                throw new RuntimeException("Erreur lors de l'enregistrement du PDF", e);
            }
        }

        return coursRepository.save(cours);
    }

    // ✅ PROF : supprimer un cours
    public void supprimerCours(Long coursId) {
        coursRepository.deleteById(coursId);
    }

    // 👀 ETUDIANT : voir les cours d’un module
    public List<Cours> getCoursByModule(Long moduleId) {
        return coursRepository.findByModuleId(moduleId);
    }
}
