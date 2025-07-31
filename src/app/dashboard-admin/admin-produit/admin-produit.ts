import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-produit',
  imports: [],
  templateUrl: './admin-produit.html',
  styleUrl: './admin-produit.css'
})
export class AdminProduit {
    produits = [
    { id: 101, nom: 'Machine A', prix: 1200, stock: 10 },
    { id: 102, nom: 'Pièce B', prix: 300, stock: 25 },
    { id: 103, nom: 'Machine C', prix: 2200, stock: 5 }
  ];
}
