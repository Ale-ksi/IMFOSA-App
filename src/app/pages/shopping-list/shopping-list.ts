import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ShoppingService } from '../../services/shopping';
import { Ingredient } from '../../models/ingredient';

@Component({
  selector: 'app-shopping-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './shopping-list.html',
  styleUrls: ['./shopping-list.css']
})
export class ShoppingListComponent {

  list: Ingredient[] = [];
  shoppingList = [];
  groupedShopping: { type: string; items: Ingredient[] }[] = [];
  private shoppingKey = 'imfosa-shopping-list';

  constructor(public shopping: ShoppingService) { }

  ngOnInit() {
    this.updateShoppingList();
  }

  updateShoppingList() {
    this.groupedShopping = this.shopping.getShoppingListByType();
  }

  remove(item: Ingredient) {
    this.shopping.shoppingList = this.shopping.shoppingList.filter(i => i !== item);
    this.shopping.saveShopping();
    this.groupedShopping = this.shopping.getShoppingListByType();
  }

  private loadShoppingList() {
    const data = localStorage.getItem(this.shoppingKey);
    if (data) {
      this.shoppingList = JSON.parse(data);
    }
  }

  private saveShoppingList() {
    localStorage.setItem(this.shoppingKey, JSON.stringify(this.shoppingList));
  }
}
