import { Component, Input, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CoursService } from '../../services/cours.service';
import { Cours } from '../../models/cours.model';

@Component({
  selector: 'app-etudiant-cours',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './etudiant-cours.component.html',
  styleUrls: ['./etudiant-cours.component.css']
})
export class EtudiantCoursComponent implements OnInit, OnChanges {

  @Input() moduleId!: number;

  cours: Cours[] = [];
  coursSelectionne: Cours | null = null;
  chargement = false;
  messageErreur = '';

  constructor(private coursService: CoursService) {}

  ngOnInit(): void {
    // ❌ on ne charge RIEN ici
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['moduleId'] && this.moduleId) {
      console.log('📌 Module reçu:', this.moduleId);
      this.chargerCours();
    }
  }

  chargerCours(): void {
    this.chargement = true;
    this.messageErreur = '';
    this.cours = [];

    this.coursService.getCoursParModule(this.moduleId).subscribe({
      next: (data) => {
        console.log('📚 Cours reçus:', data);
        this.cours = data;
        this.chargement = false;
      },
      error: (err) => {
        console.error('❌ Erreur chargement cours:', err);
        this.messageErreur = 'Impossible de charger les cours';
        this.chargement = false;
      }
    });
  }

  afficherCours(cours: Cours): void {
    this.coursSelectionne = cours;
  }

  fermerDetails(): void {
    this.coursSelectionne = null;
  }

  getPdfUrl(cours: Cours): string {
    return cours.pdfPath ? this.coursService.getPdfUrl(cours.pdfPath) : '';
  }

  telechargerPdf(cours: Cours): void {
    if (cours.pdfPath) {
      window.open(this.getPdfUrl(cours), '_blank');
    }
  }
}
