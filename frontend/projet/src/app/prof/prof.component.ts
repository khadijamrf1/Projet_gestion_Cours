import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Module, ModuleService } from '../services/module.service';
import { ProfCoursComponent } from './prof-cours/prof-cours.component'; 

@Component({
  selector: 'app-prof-module',
  standalone: true,  // ✅ Ajoutez ceci
  imports: [CommonModule, FormsModule, ProfCoursComponent],  // ✅ Ajoutez ceci
  templateUrl: './prof.component.html',
  styleUrls: ['./prof.component.css']
  
})
export class ProfComponent implements OnInit {  // ✅ Changez ici
  modules: Module[] = [];
  moduleSelectionne: number | null = null;
  newModule: Module = { name: '', description: '' };
  editModuleId: number | null = null;

  constructor(private moduleService: ModuleService) {}

  ngOnInit(): void {
    this.loadModules();
  }

  loadModules(): void {
    this.moduleService.getMyModules().subscribe(res => this.modules = res);
  }

  addModule(): void {
    if (!this.newModule.name) return;
    this.moduleService.addModule(this.newModule).subscribe(() => {
      this.newModule = { name: '', description: '' };
      this.loadModules();
    });
  }

  editModule(module: Module): void {
    this.editModuleId = module.id!;
    this.newModule = { ...module };
  }

  updateModule(): void {
    if (!this.editModuleId) return;
    this.moduleService.updateModule(this.editModuleId, this.newModule).subscribe(() => {
      this.newModule = { name: '', description: '' };
      this.editModuleId = null;
      this.loadModules();
    });
  }

  cancelEdit(): void {
    this.editModuleId = null;
    this.newModule = { name: '', description: '' };
  }

  deleteModule(id: number): void {
    this.moduleService.deleteModule(id).subscribe(() => this.loadModules());
  }
  // ✅ AJOUTER cette méthode
  afficherCoursModule(moduleId: number): void {
    this.moduleSelectionne = moduleId;
  }

  // ✅ AJOUTER cette méthode pour retourner à la liste
  fermerCours(): void {
    this.moduleSelectionne = null;
  }
}