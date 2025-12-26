// src/app/services/cours.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cours } from '../models/cours.model';

@Injectable({
  providedIn: 'root'
})
export class CoursService {
  // Ajustez si votre backend ne tourne pas sur 8080
  private baseUrl = 'http://localhost:8080'; 

  constructor(private http: HttpClient) {}

  // ---------------------- PROF ----------------------
  
  /**
   * Ajoute un cours avec un fichier PDF
   * @param moduleId - ID du module
   * @param cours - Données du cours (doit contenir le champ 'name')
   * @param pdfFile - Fichier PDF à uploader
   */
  ajouterCoursAvecPDF(moduleId: number, cours: Cours, pdfFile: File): Observable<Cours> {
    
    // 1. Créer un FormData pour envoyer le fichier + les données
    const formData = new FormData();
    
    // 2. Envoyer le nom du cours sous la clé 'name' pour correspondre à @RequestParam("name")
    formData.append('name', cours.name);
    
    // 3. Ajouter le fichier PDF
    formData.append('pdf', pdfFile, pdfFile.name); 

    return this.http.post<Cours>(
      `${this.baseUrl}/prof/cours/module/${moduleId}`, 
      formData
    );
  }

  /**
   * Supprime un cours
   */
  supprimerCours(coursId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/prof/cours/${coursId}`);
  }

  // -------------------- ETUDIANT --------------------
  
  /**
   * Récupère tous les cours d'un module (ETUDIANT)
   * ✅ OPTION 1 : Si vous gardez l'ancien contrôleur
   * return this.http.get<Cours[]>(`${this.baseUrl}/prof/cours/etudiant/module/${moduleId}`);
   * 
   * ✅ OPTION 2 : Si vous utilisez le nouveau contrôleur amélioré (RECOMMANDÉ)
   */
 getCoursParModule(moduleId: number): Observable<Cours[]> {
  return this.http.get<Cours[]>(
    `${this.baseUrl}/prof/cours/etudiant/module/${moduleId}`
  );
}

  /**
   * Construit l'URL complète pour télécharger un PDF
   */
  getPdfUrl(pdfPath: string): string {
  return `http://localhost:8080/prof/cours/pdf/${pdfPath}`;
}

}