import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-utilisateur',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './utilisateur.html',
  styleUrls: ['./utilisateur.css'] 
})
export class Utilisateur {
  searchTerm: string = ''; 

  utilisateurs = [
    { id: 1, nom: 'Ahmed', email: 'ahmed@test.com', role: 'Admin' },
    { id: 2, nom: 'Sara', email: 'sara@test.com', role: 'Client' },
    { id: 3, nom: 'Yassine', email: 'yassine@test.com', role: 'Client' }
  ];
    newUser = {
    nom: '',
    email: '',
    role: ''
  };

  supprimerUtilisateur(id: number) {
    this.utilisateurs = this.utilisateurs.filter(user => user.id !== id);
  }

  get utilisateursFiltres() {
    return this.utilisateurs.filter(user =>
      user.nom.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }
}
