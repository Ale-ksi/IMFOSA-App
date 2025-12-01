// models/ingredient.ts
export class Ingredient {
    name: string;
    type?: string; // légumes, fruit, viande, etc.
    unit?: string; // g, ml, etc.
    quantity?: number; // facultatif, seulement quand il fait partie d'une recette

    constructor(data: { name: string; type?: string; unit?: string; quantity?: number }) {
        this.name = data.name;
        this.type = data.type;
        this.unit = data.unit;
        this.quantity = data.quantity;
    }

    // Méthode pour savoir si c'est un ingrédient "nu"
    isRaw(): boolean {
        return this.quantity === undefined;
    }
}