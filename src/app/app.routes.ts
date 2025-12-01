import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { DishListComponent } from './pages/dish-list/dish-list';
import { ShoppingListComponent } from './pages/shopping-list/shopping-list';
import { IngredientListComponent } from './pages/ingredient-list/ingredient-list';

export const routes: Routes = [
    //{ path: '', component: Home },
    { path: '', redirectTo: 'shopping-list', pathMatch: 'full' },
    { path: 'dishes', component: DishListComponent },
    { path: 'shopping-list', component: ShoppingListComponent },
    { path: 'ingredients', component: IngredientListComponent },
];
