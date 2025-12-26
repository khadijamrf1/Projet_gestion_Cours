package com.example.demo.Controller;

import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.example.demo.Entity.Cours;
import com.example.demo.Service.CoursService;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
@RequestMapping("/prof/cours")
public class CoursController {

    private final CoursService coursService;

    public CoursController(CoursService coursService) {
        this.coursService = coursService;
    }

    // ---------------------- PROF ----------------------
    @PostMapping(
        value = "/module/{moduleId}",
        consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public Cours ajouterCours(
            @PathVariable Long moduleId,
            @RequestParam("name") String name,
            @RequestParam("pdf") MultipartFile pdf
    ) {
        return coursService.ajouterCoursAvecPdf(moduleId, name, pdf);
    }

    @DeleteMapping("/{coursId}")
    public void supprimerCours(@PathVariable Long coursId) {
        coursService.supprimerCours(coursId);
    }

    // -------------------- ETUDIANT --------------------
    @GetMapping("/etudiant/module/{moduleId}")
    public List<Cours> voirCours(@PathVariable Long moduleId) {
        return coursService.getCoursByModule(moduleId);
    }

    // -------------------- PDF --------------------
    @GetMapping("/pdf/{filename:.+}")
    public ResponseEntity<Resource> telechargerPdf(@PathVariable String filename) {
        try {
            Path filePath = Paths.get("uploads/pdf").resolve(filename).normalize();
            Resource resource = new UrlResource(filePath.toUri());

            if (!resource.exists()) {
                return ResponseEntity.notFound().build();
            }

            return ResponseEntity.ok()
                    .contentType(MediaType.APPLICATION_PDF)
                    .header(HttpHeaders.CONTENT_DISPOSITION,
                            "inline; filename=\"" + resource.getFilename() + "\"")
                    .body(resource);

        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
}
