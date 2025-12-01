import { Ingredient } from './ingredient';

export class Dish {
    constructor(
        public name: string,
        public ingredients: Ingredient[]
    ) { }
}