import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  nom = '';
  password = '';
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    console.log('🔹 LoginComponent initialisé');
  }

  onSubmit() {
    console.log('═══════════════════════════════════════');
    console.log('🔹 DÉBUT onSubmit');
    console.log('🔹 Nom saisi:', this.nom);
    console.log('🔹 Password saisi:', this.password ? '(rempli)' : '(vide)');

    if (!this.nom || !this.password) {
      console.log('❌ Champs vides détectés');
      this.errorMessage = 'Veuillez remplir tous les champs';
      return;
    }

    console.log('🔹 Appel authService.login()...');

    this.authService.login(this.nom, this.password).subscribe({
      next: (response) => {
        console.log('═══════════════════════════════════════');
        console.log('✅ RÉPONSE REÇUE DU BACKEND:');
        console.log('   - Réponse complète:', JSON.stringify(response, null, 2));
        console.log('   - Status:', response.status);
        console.log('   - Role:', response.role);
        console.log('   - Type de role:', typeof response.role);
        console.log('═══════════════════════════════════════');
        
        if (response.status === 'success') {
          console.log('✅ Status = success, vérification du rôle...');
          
          const role = response.role;
          console.log('🔹 Comparaison du rôle:');
          console.log('   - role === "ETUDIANT":', role === 'ETUDIANT');
          console.log('   - role === "ROLE_ETUDIANT":', role === 'ROLE_ETUDIANT');
          console.log('   - role === "PROF":', role === 'PROF');
          console.log('   - role === "ROLE_PROF":', role === 'ROLE_PROF');

          if (role === 'ETUDIANT' || role === 'ROLE_ETUDIANT') {
            console.log('➡️ REDIRECTION vers /etudiant');
            this.router.navigate(['/etudiant']).then(success => {
              console.log('   Navigation réussie?', success);
            });
          } else if (role === 'PROF' || role === 'ROLE_PROF') {
            console.log('➡️ REDIRECTION vers /prof');
            this.router.navigate(['/prof']).then(success => {
              console.log('   Navigation réussie?', success);
            });
          } else {
            console.error('❌ RÔLE NON RECONNU:', role);
            this.errorMessage = 'Rôle utilisateur non reconnu: ' + role;
          }
        } else {
          console.error('❌ Status n\'est pas "success":', response.status);
          this.errorMessage = response.message || 'Erreur de connexion';
        }
        console.log('═══════════════════════════════════════');
      },
      error: (err) => {
        console.log('═══════════════════════════════════════');
        console.error('❌ ERREUR HTTP:');
        console.error('   - Erreur complète:', err);
        console.error('   - Status:', err.status);
        console.error('   - Message:', err.message);
        console.error('   - Body:', err.error);
        console.log('═══════════════════════════════════════');
        this.errorMessage = 'Nom ou mot de passe incorrect';
      }
    });
  }
}