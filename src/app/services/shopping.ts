import { Injectable } from '@angular/core';
import { Dish } from '../models/dish';
import { Ingredient } from '../models/ingredient';
import { IngredientService } from './ingredient';

@Injectable({
  providedIn: 'root'
})
export class ShoppingService {

  //Varibales (à auvegarder)
  private storageKey = 'imfosa-dishes';
  private shoppingStorageKey = 'imfosa-shopping-list';

  dishes: Dish[] = [];
  shoppingList: Ingredient[] = [];

  private defaultDishes: Dish[] = [
    new Dish("Pâtes carbonara", [
      new Ingredient({ name: "Pâtes", quantity: 500, unit: "g", type: "Féculents" }),
      new Ingredient({ name: "Lardons", quantity: 200, unit: "g", type: "Viandes" }),
      new Ingredient({ name: "Crème", quantity: 20, unit: "cl", type: "Produit laitier" })
    ]),
    new Dish("Omelette", [
      new Ingredient({ name: "Œufs", quantity: 4, unit: "pièces", type: "Viandes" }),
      new Ingredient({ name: "Beurre", quantity: 20, unit: "g", type: "Produit laitier" })
    ])
  ];

  constructor(private ingredientService: IngredientService) {
    this.loadDishes();
    this.loadShopping();
    this.ensureIngredientsForDishes();
    this.ensureDefaultDishes();
  }

  // Charger les plats depuis le localStorage
  private loadDishes() {
    const data = localStorage.getItem(this.storageKey);
    this.dishes = data ? JSON.parse(data) : [];
  }

  private saveDishes() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.dishes));
  }

  getDishes(): Dish[] {
    // Toujours renvoyer les plats par défaut + les plats créés
    return this.dishes;
  }

  private ensureIngredientsForDishes() {
    for (const dish of this.getDishes()) {
      for (const ing of dish.ingredients) {
        this.ingredientService.addIngredient(ing);
      }
    }
  }

  addDishToList(dish: Dish) {
    for (const ing of dish.ingredients) {
      const existing = this.shoppingList.find(i => i.name === ing.name);
      if (existing) {
        existing.quantity = (existing.quantity || 0) + (ing.quantity || 0);
      } else {
        this.shoppingList.push(new Ingredient({
          name: ing.name,
          quantity: ing.quantity,
          unit: ing.unit,
          type: ing.type
        }));
      }
    }
    this.saveShopping();
  }

  // Charge la liste de courses
  private loadShopping() {
    const data = localStorage.getItem(this.shoppingStorageKey);
    if (data) this.shoppingList = JSON.parse(data);
  }

  public saveShopping() {
    localStorage.setItem(this.shoppingStorageKey, JSON.stringify(this.shoppingList));
  }

  getShoppingList() {
    return this.shoppingList;
  }

  getShoppingListByType(): { type: string; items: Ingredient[] }[] {
    const grouped: { [key: string]: Ingredient[] } = {};

    for (const ing of this.shoppingList) {
      const type = ing.type || 'Autre'; // si type non défini
      if (!grouped[type]) {
        grouped[type] = [];
      }
      grouped[type].push(ing);
    }

    // Convertir en tableau pour faciliter l'affichage
    return Object.keys(grouped).map(type => ({
      type,
      items: grouped[type]
    }));
  }

  addDish(dish: Dish) {
    this.dishes.push(dish);
    this.saveDishes(); // sauvegarde dans le navigateur
  }

  removeDish(name: string) {
    this.dishes = this.dishes.filter(d => d.name !== name);
    this.saveDishes();
  }

  private ensureDefaultDishes() {
    // Réintègre les plats par défaut s’ils ont été supprimés
    for (const defDish of this.defaultDishes) {
      if (!this.dishes.find(d => d.name === defDish.name)) {
        this.dishes.push(defDish);
      }
    }
    this.saveDishes();
  }
}
