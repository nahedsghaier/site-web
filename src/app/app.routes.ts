import { Routes } from '@angular/router';
import { Login } from './login/login';
import { InscriptionComponent } from './inscription/inscription';
import { Home } from './home/home';
import { Maintenance } from './maintenance/maintenance';
import { VenteDesPieces } from './vente-des-pieces/vente-des-pieces';
import { Conception } from './conception/conception';
import { Vente } from './vente/vente';
import { Produits } from './produits/produits';
import { Produit } from './vente-des-pieces/produit/produit';
import { DashboardClient } from './dashboard-client/dashboard-client';
import { DashboardAdmin } from './dashboard-admin/dashboard-admin';
import { Utilisateur } from './dashboard-admin/utilisateur/utilisateur';
import { AdminProduit } from './dashboard-admin/admin-produit/admin-produit';
export const routes: Routes = [
  { path: '' , component: Home },
  { path: 'login', component: Login },
  { path: 'inscription', component: InscriptionComponent },
  { path: 'maintenance', component: Maintenance },
  { path: 'vente-des-pieces', component: VenteDesPieces},
  { path: 'conception', component: Conception},
  { path: 'vente', component: Vente},
  { path: 'produits', component: Produits},
  { path: 'produit', component: Produit},
  { path: 'dashboard-client', component: DashboardClient},
  { path: 'dashboard-admin', component: DashboardAdmin},
  { path: 'admin/utilisateur', component: Utilisateur},
  { path: 'admin/produits', component: AdminProduit},
];
