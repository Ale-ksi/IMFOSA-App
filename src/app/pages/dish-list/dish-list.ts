import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ShoppingService } from '../../services/shopping';
import { Dish } from '../../models/dish';
import { Ingredient } from '../../models/ingredient';
import { IngredientService } from '../../services/ingredient';

@Component({
  selector: 'app-dish-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dish-list.html',
  styleUrls: ['./dish-list.css']
})
export class DishListComponent {

  // --- Données existantes ---
  dishes: Dish[] = [];

  // --- Création de plat ---
  dishName = '';
  Ingredients: Ingredient[] = [];

  selectedIngredient = '';
  quantity = 0;

  ingredientsForDish: Ingredient[] = [];

  constructor(
    private shopping: ShoppingService,
    private ingredientService: IngredientService
  ) {
    this.dishes = this.shopping.getDishes();
    this.Ingredients = this.ingredientService.getIngredients();
  }

  addIngredientToDish() {
    if (!this.selectedIngredient || this.quantity <= 0) return;

    const ing = this.Ingredients.find(i => i.name === this.selectedIngredient);
    if (!ing) return;

    const ingredientForDish = new Ingredient({
      name: ing.name,
      type: ing.type,
      unit: ing.unit,
      quantity: this.quantity
    });

    this.ingredientsForDish.push(ingredientForDish);

    // reset sélection
    this.selectedIngredient = '';
    this.quantity = 0;
  }

  removeIngredient(index: number) {
    this.ingredientsForDish.splice(index, 1);
  }

  createDish() {
    if (!this.dishName || this.ingredientsForDish.length === 0) return;

    const newDish = new Dish(this.dishName, [...this.ingredientsForDish]);
    this.shopping.addDish(newDish);

    this.dishes = this.shopping.getDishes();

    // reset
    this.dishName = '';
    this.ingredientsForDish = [];
  }

  removeDish(name: string) {
    this.shopping.removeDish(name); // supprime localement
    this.dishes = this.shopping.getDishes();
  }

  addToShopping(dish: Dish) {
    this.shopping.addDishToList(dish);
  }
}
