import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// Interfaces
interface Part {
  id: string;
  name: string;
  reference: string;
  price: number;
  inStock: boolean;
  image: string;
  description: string;
  brandId: string;
  categoryId: string;
}

interface Brand {
  id: string;
  name: string;
  logo: string;
  parts: Part[];
}

interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
  brands: Brand[];
}

interface Stat {
  icon: string;
  number: string;
  text: string;
}

@Component({
  selector: 'app-vente-des-pieces',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './vente-des-pieces.html',
  styleUrls: ['./vente-des-pieces.css']
})
export class VenteDesPieces implements OnInit {
  // Propriétés de recherche
  selectedCategory: string = '';
  selectedBrand: string = '';
  searchQuery: string = '';
  customCategory: string = '';
  customBrand: string = '';
  
  // États d'affichage
  showCategoryInput: boolean = false;
  showBrandInput: boolean = false;
  viewMode: 'grid' | 'list' = 'grid';
  activeTab: string = 'electrique';
  mobileMenuOpen: boolean = false;
  
  // Données filtrées
  filteredParts: Part[] = [];
  
  // Statistiques
  stats: Stat[] = [
    { icon: 'fas fa-box-open', number: '15,000+', text: 'Pièces en stock' },
    { icon: 'fas fa-truck', number: '24h-48h', text: 'Délai de livraison' },
    { icon: 'fas fa-hard-hat', number: '50+', text: 'Marques disponibles' },
    { icon: 'fas fa-users', number: '500+', text: 'Clients satisfaits' }
  ];
  
  // Données des catégories
  categories: Category[] = [
    {
      id: 'electrique',
      name: 'Électrique',
      icon: '⚡',
      description: 'Composants électriques et électroniques',
      brands: [
        {
          id: 'volvo-elec',
          name: 'Volvo',
          logo: 'assets/images/brands/volvo.png',
          parts: [
            {
              id: 'v-elec-001',
              name: 'Alternateur 24V',
              reference: 'VOL-ALT-24V-001',
              price: 450,
              inStock: true,
              image: 'assets/images/parts/alternateur-volvo.jpg',
              description: 'Alternateur 24V haute performance pour équipements Volvo',
              brandId: 'volvo-elec',
              categoryId: 'electrique'
            },
            {
              id: 'v-elec-002',
              name: 'Démarreur électrique',
              reference: 'VOL-START-001',
              price: 320,
              inStock: true,
              image: 'assets/images/parts/demarreur-volvo.jpg',
              description: 'Démarreur électrique haute performance',
              brandId: 'volvo-elec',
              categoryId: 'electrique'
            },
            {
              id: 'v-elec-003',
              name: 'Capteur de pression',
              reference: 'VOL-SENS-001',
              price: 180,
              inStock: false,
              image: 'assets/images/parts/capteur-volvo.jpg',
              description: 'Capteur de pression hydraulique',
              brandId: 'volvo-elec',
              categoryId: 'electrique'
            }
          ]
        },
        {
          id: 'komatsu-elec',
          name: 'Komatsu',
          logo: 'assets/images/brands/komatsu.png',
          parts: [
            {
              id: 'k-elec-001',
              name: 'Module de contrôle ECU',
              reference: 'KOM-ECU-001',
              price: 890,
              inStock: false,
              image: 'assets/images/parts/ecu-komatsu.jpg',
              description: 'Module de contrôle électronique Komatsu',
              brandId: 'komatsu-elec',
              categoryId: 'electrique'
            },
            {
              id: 'k-elec-002',
              name: 'Faisceau électrique',
              reference: 'KOM-WIRE-001',
              price: 250,
              inStock: true,
              image: 'assets/images/parts/faisceau-komatsu.jpg',
              description: 'Faisceau électrique principal',
              brandId: 'komatsu-elec',
              categoryId: 'electrique'
            }
          ]
        }
      ]
    },
    {
      id: 'mecanique',
      name: 'Mécanique',
      icon: '⚙️',
      description: 'Pièces mécaniques et transmission',
      brands: [
        {
          id: 'liebherr-mec',
          name: 'Liebherr',
          logo: 'assets/images/brands/liebherr.png',
          parts: [
            {
              id: 'l-mec-001',
              name: 'Roulement à billes',
              reference: 'LIE-BEAR-001',
              price: 125,
              inStock: true,
              image: 'assets/images/parts/roulement-liebherr.jpg',
              description: 'Roulement à billes haute résistance',
              brandId: 'liebherr-mec',
              categoryId: 'mecanique'
            },
            {
              id: 'l-mec-002',
              name: 'Courroie de transmission',
              reference: 'LIE-BELT-001',
              price: 85,
              inStock: true,
              image: 'assets/images/parts/courroie-liebherr.jpg',
              description: 'Courroie de transmission renforcée',
              brandId: 'liebherr-mec',
              categoryId: 'mecanique'
            }
          ]
        },
        {
          id: 'terex-mec',
          name: 'Terex',
          logo: 'assets/images/brands/terex.png',
          parts: [
            {
              id: 't-mec-001',
              name: 'Engrenage principal',
              reference: 'TER-GEAR-001',
              price: 680,
              inStock: true,
              image: 'assets/images/parts/engrenage-terex.jpg',
              description: 'Engrenage principal pour transmission',
              brandId: 'terex-mec',
              categoryId: 'mecanique'
            }
          ]
        }
      ]
    },
    {
      id: 'hydraulique',
      name: 'Hydraulique',
      icon: '🔧',
      description: 'Systèmes hydrauliques et composants',
      brands: [
        {
          id: 'volvo-hyd',
          name: 'Volvo',
          logo: 'assets/images/brands/volvo.png',
          parts: [
            {
              id: 'v-hyd-001',
              name: 'Pompe hydraulique',
              reference: 'VOL-PUMP-001',
              price: 1250,
              inStock: true,
              image: 'assets/images/parts/pompe-volvo.jpg',
              description: 'Pompe hydraulique haute pression',
              brandId: 'volvo-hyd',
              categoryId: 'hydraulique'
            },
            {
              id: 'v-hyd-002',
              name: 'Vérin hydraulique',
              reference: 'VOL-CYL-001',
              price: 420,
              inStock: true,
              image: 'assets/images/parts/verin-volvo.jpg',
              description: 'Vérin hydraulique double effet',
              brandId: 'volvo-hyd',
              categoryId: 'hydraulique'
            }
          ]
        }
      ]
    },
    {
      id: 'pneumatique',
      name: 'Pneumatique',
      icon: '💨',
      description: 'Systèmes pneumatiques et air comprimé',
      brands: [
        {
          id: 'komatsu-pneu',
          name: 'Komatsu',
          logo: 'assets/images/brands/komatsu.png',
          parts: [
            {
              id: 'k-pneu-001',
              name: 'Compresseur d\'air',
              reference: 'KOM-COMP-001',
              price: 780,
              inStock: true,
              image: 'assets/images/parts/compresseur-komatsu.jpg',
              description: 'Compresseur d\'air industriel',
              brandId: 'komatsu-pneu',
              categoryId: 'pneumatique'
            }
          ]
        }
      ]
    }
  ];

  ngOnInit(): void {
    this.filterParts();
  }

  // Gestion des changements de catégorie
  onCategoryChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.selectedCategory = value;
    this.showCategoryInput = value === 'autre';
    this.selectedBrand = ''; // Reset brand when category changes
    this.showBrandInput = false;
    this.filterParts();
  }

  // Gestion des changements de marque
  onBrandChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.selectedBrand = value;
    this.showBrandInput = value === 'autre';
    this.filterParts();
  }

  // Gestion de la recherche
  onSearchChange(): void {
    this.filterParts();
  }

  // Filtrage des pièces
  filterParts(): void {
    let parts: Part[] = [];

    // Récupérer toutes les pièces
    this.categories.forEach(category => {
      category.brands.forEach(brand => {
        parts = parts.concat(brand.parts);
      });
    });

    // Filtrer par catégorie
    if (this.selectedCategory && this.selectedCategory !== 'autre') {
      parts = parts.filter(part => part.categoryId === this.selectedCategory);
    }

    // Filtrer par marque
    if (this.selectedBrand && this.selectedBrand !== 'autre') {
      parts = parts.filter(part => part.brandId === this.selectedBrand);
    }

    // Filtrer par recherche textuelle
    if (this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase().trim();
      parts = parts.filter(part =>
        part.name.toLowerCase().includes(query) ||
        part.reference.toLowerCase().includes(query) ||
        part.description.toLowerCase().includes(query)
      );
    }

    this.filteredParts = parts;
  }

  // Obtenir les marques disponibles pour la catégorie sélectionnée
  getAvailableBrands(): Brand[] {
    if (!this.selectedCategory || this.selectedCategory === 'autre') {
      return [];
    }
    
    const category = this.categories.find(cat => cat.id === this.selectedCategory);
    return category ? category.brands : [];
  }

  // Changer le mode d'affichage
  setViewMode(mode: 'grid' | 'list'): void {
    this.viewMode = mode;
  }

  // Changer l'onglet actif
  setActiveTab(tabId: string): void {
    this.activeTab = tabId;
  }

  // Sélectionner une marque depuis la vue catégorie
  selectBrandFromCategory(categoryId: string, brandId: string): void {
    this.selectedCategory = categoryId;
    this.selectedBrand = brandId;
    this.showCategoryInput = false;
    this.showBrandInput = false;
    this.filterParts();
    
    // Scroll vers la section de résultats
    const resultsSection = document.querySelector('.results-section');
    if (resultsSection) {
      resultsSection.scrollIntoView({ behavior: 'smooth' });
    }
  }

  // Ajouter au panier
  addToCart(part: Part): void {
    console.log('Ajout au panier:', part);
    // Ici vous pouvez implémenter la logique d'ajout au panier
    alert(`${part.name} ajouté au panier !`);
  }

  // Toggle menu mobile
  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  // Réinitialiser les filtres
  resetFilters(): void {
    this.selectedCategory = '';
    this.selectedBrand = '';
    this.searchQuery = '';
    this.customCategory = '';
    this.customBrand = '';
    this.showCategoryInput = false;
    this.showBrandInput = false;
    this.filterParts();
  }
}
