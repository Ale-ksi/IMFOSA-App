import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IngredientService } from '../../services/ingredient';
import { Ingredient } from '../../models/ingredient';
import { ShoppingService } from '../../services/shopping';

@Component({
  selector: 'app-ingredient-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ingredient-list.html',
  styleUrls: ['./ingredient-list.css']
})
export class IngredientListComponent {
  name = '';
  type = '';
  unit = '';

  ingredients: Ingredient[] = [];

  constructor(
    private service: IngredientService,
    private shopping: ShoppingService
  ) {
    this.ingredients = this.service.getIngredients();
  }

  addIngredient() {
    if (!this.name || !this.unit || !this.type) return;

    // Créer un nouvel ingrédient brut (quantité non définie)
    const ing = new Ingredient({ name: this.name, unit: this.unit, type: this.type });

    // Ajouter à IngredientService
    this.service.addIngredient(ing);

    // Mettre à jour la liste locale pour l'affichage
    this.ingredients = this.service.getIngredients();

    // Réinitialiser les champs
    this.name = '';
    this.type = '';
    this.unit = '';
  }

  removeIngredient(name: string) {
    this.service.removeIngredient(name, this.shopping.getDishes());
    this.ingredients = this.service.getIngredients();
  }
}
