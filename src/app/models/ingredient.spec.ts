import { Ingredient } from './ingredient';

describe('Ingredient', () => {
  it('should create an ingredient', () => {
    const ing = new Ingredient({ name: 'Tomate', type: 'Légume', unit: 'g' });
    expect(ing.name).toBe('Tomate');
    expect(ing.type).toBe('Légume');
    expect(ing.unit).toBe('g');
    expect(ing.quantity).toBeUndefined();
  });
});
