import { Injectable } from '@angular/core';
import { Ingredient } from '../models/ingredient';
import { Dish } from '../models/dish';

@Injectable({
  providedIn: 'root'
})
export class IngredientService {
  private storageKey = 'imfosa-ingredients';
  ingredients: Ingredient[] = [];

  constructor() {
    this.loadIngredients();
  }

  private loadIngredients() {
    const data = localStorage.getItem(this.storageKey);
    if (data) this.ingredients = JSON.parse(data);
    else this.ingredients = [];
  }

  private saveIngredients() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.ingredients));
  }

  getIngredients() {
    return this.ingredients;
  }

  addIngredient(ingredient: Ingredient) {
    const exists = this.ingredients.find(i => i.name === ingredient.name);
    if (!exists) {
      this.ingredients.push(ingredient);
      this.saveIngredients();
    }
  }

  // Vérifie si l'ingrédient est utilisé dans une recette
  removeIngredient(name: string, dishes: Dish[] = []) {
    const used = dishes.some(dish =>
      dish.ingredients.some(ing => ing.name === name)
    );
    if (used) {
      alert(`Impossible de supprimer "${name}" : il est utilisé dans une recette !`);
      return; // ne supprime pas
    }

    this.ingredients = this.ingredients.filter(i => i.name !== name);
    this.saveIngredients();
  }

  // Vérifie si ls ingredients sont bien chargés dans la liste
  ensureIngredientExists(name: string, type: string, unit: string) {
    if (!this.ingredients.find(i => i.name === name)) {
      this.addIngredient(new Ingredient({ name, type, unit }));
    }
  }
}
