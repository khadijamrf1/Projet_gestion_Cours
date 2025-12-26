import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Module, ModuleService } from '../services/module.service';
import { EtudiantCoursComponent } from './etudiant-cours/etudiant-cours.component';

@Component({
  selector: 'app-etudiant',
  standalone: true,
  imports: [CommonModule , EtudiantCoursComponent],
  templateUrl: './etudiant.component.html',
  styleUrls: ['./etudiant.component.css']
})
export class EtudiantComponent implements OnInit {
  modules: Module[] = [];
  moduleSelectionne: number | null = null; 
  loading = true;
  error = '';

  constructor(private moduleService: ModuleService) {}

  ngOnInit(): void {
    this.loadModules();
  }

  loadModules(): void {
    this.loading = true;
    this.error = '';

    this.moduleService.getAllModules().subscribe({
      next: (data) => {
        console.log('✅ Modules chargés:', data);
        this.modules = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('❌ Erreur chargement modules:', err);
        this.error = 'Erreur lors du chargement des modules';
        this.loading = false;
      }
    });
  }
   afficherCoursModule(moduleId: number): void {
    this.moduleSelectionne = moduleId;
  }

  // ✅ AJOUTER
  fermerCours(): void {
    this.moduleSelectionne = null;
  }
}
