// src/app/prof/prof-cours/prof-cours.component.ts

import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CoursService } from '../../services/cours.service';
import { Cours } from '../../models/cours.model';

@Component({
  selector: 'app-prof-cours',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './prof-cours.component.html',
  styleUrls: ['./prof-cours.component.css']
})
export class ProfCoursComponent implements OnInit {
  @Input() moduleId!: number; // ✅ Reçoit le moduleId du parent

  cours: Cours[] = [];
  nouveauCours: Cours = {
    name: '',
    
  };
  
  fichierPDF: File | null = null; // ✅ Fichier PDF sélectionné
  nomFichier: string = ''; // Pour afficher le nom du fichier
  
  afficherFormulaire = false;
  messageSucces = '';
  messageErreur = '';
  envoiEnCours = false; // Pour désactiver le bouton pendant l'envoi

  constructor(private coursService: CoursService) {}

  ngOnInit(): void {
    if (this.moduleId) {
      this.chargerCours();
    }
  }

  /**
   * Charge tous les cours du module
   */
  chargerCours(): void {
    this.coursService.getCoursParModule(this.moduleId).subscribe({
      next: (data) => {
        this.cours = data;
      },
      error: (err) => {
        console.error('Erreur chargement cours:', err);
        this.afficherErreur('Impossible de charger les cours');
      }
    });
  }

  /**
   * Gère la sélection d'un fichier PDF
   */
  onFileSelected(event: any): void {
    const file = event.target.files[0];
    
    if (file) {
      // Vérifier que c'est bien un PDF
      if (file.type !== 'application/pdf') {
        this.afficherErreur('Veuillez sélectionner un fichier PDF');
        return;
      }
      
      // Vérifier la taille (max 10MB par exemple)
      const maxSize = 10 * 1024 * 1024; // 10MB
      if (file.size > maxSize) {
        this.afficherErreur('Le fichier est trop volumineux (max 10MB)');
        return;
      }
      
      this.fichierPDF = file;
      this.nomFichier = file.name;
    }
  }

  /**
   * Ajoute un nouveau cours avec PDF
   */
  ajouterCours(): void {
    // Validation
    if (!this.nouveauCours.name.trim()) {
      this.afficherErreur('Le titre est obligatoire');
      return;
    }
    
    if (!this.fichierPDF) {
      this.afficherErreur('Veuillez sélectionner un fichier PDF');
      return;
    }

    this.envoiEnCours = true;

    this.coursService.ajouterCoursAvecPDF(this.moduleId, this.nouveauCours, this.fichierPDF)
      .subscribe({
        next: (cours) => {
          this.cours.push(cours);
          this.afficherSucces('Cours ajouté avec succès !');
          this.resetFormulaire();
          this.envoiEnCours = false;
        },
        error: (err) => {
          console.error('Erreur ajout cours:', err);
          this.afficherErreur('Erreur lors de l\'ajout du cours');
          this.envoiEnCours = false;
        }
      });
  }

  /**
   * Supprime un cours
   */
  supprimerCours(coursId: number): void {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce cours ?')) {
      return;
    }

    this.coursService.supprimerCours(coursId).subscribe({
      next: () => {
        this.cours = this.cours.filter(c => c.id !== coursId);
        this.afficherSucces('Cours supprimé avec succès !');
      },
      error: (err) => {
        console.error('Erreur suppression:', err);
        this.afficherErreur('Erreur lors de la suppression');
      }
    });
  }

  /**
   * Obtenir l'URL du PDF pour téléchargement
   */
  getPdfUrl(cours: Cours): string {
    return cours.pdfPath ? this.coursService.getPdfUrl(cours.pdfPath) : '';
  }

  /**
   * Toggle l'affichage du formulaire
   */
  toggleFormulaire(): void {
    this.afficherFormulaire = !this.afficherFormulaire;
    if (!this.afficherFormulaire) {
      this.resetFormulaire();
    }
  }

  /**
   * Réinitialise le formulaire
   */
  resetFormulaire(): void {
    this.nouveauCours = {
      name: '',
     
    };
    this.fichierPDF = null;
    this.nomFichier = '';
    this.afficherFormulaire = false;
    
    // Reset de l'input file
    const fileInput = document.getElementById('pdfFile') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  }

  /**
   * Affiche un message de succès temporaire
   */
  afficherSucces(message: string): void {
    this.messageSucces = message;
    this.messageErreur = '';
    setTimeout(() => this.messageSucces = '', 3000);
  }

  /**
   * Affiche un message d'erreur temporaire
   */
  afficherErreur(message: string): void {
    this.messageErreur = message;
    this.messageSucces = '';
    setTimeout(() => this.messageErreur = '', 3000);
  }
}