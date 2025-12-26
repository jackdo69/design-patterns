// Product - the complex object being built
class Pizza {
  constructor(
    public size: string,
    public cheese: boolean = false,
    public pepperoni: boolean = false,
    public mushrooms: boolean = false,
    public olives: boolean = false
  ) {}

  describe(): void {
    const toppings: string[] = [];
    if (this.cheese) toppings.push("cheese");
    if (this.pepperoni) toppings.push("pepperoni");
    if (this.mushrooms) toppings.push("mushrooms");
    if (this.olives) toppings.push("olives");

    console.log(`${this.size} pizza with: ${toppings.join(", ")}`);
  }
}

// Builder - provides fluent interface for constructing the product
class PizzaBuilder {
  private size: string = "medium";
  private cheese: boolean = false;
  private pepperoni: boolean = false;
  private mushrooms: boolean = false;
  private olives: boolean = false;

  // This is the Builder pattern - fluent methods for construction
  setSize(size: string): this {
    this.size = size;
    return this;
  }

  addCheese(): this {
    this.cheese = true;
    return this;
  }

  addPepperoni(): this {
    this.pepperoni = true;
    return this;
  }

  addMushrooms(): this {
    this.mushrooms = true;
    return this;
  }

  addOlives(): this {
    this.olives = true;
    return this;
  }

  build(): Pizza {
    return new Pizza(this.size, this.cheese, this.pepperoni, this.mushrooms, this.olives);
  }
}

// Usage example
const pizza = new PizzaBuilder()
  .setSize("large")
  .addCheese()
  .addPepperoni()
  .addMushrooms()
  .build();

pizza.describe();

const simplePizza = new PizzaBuilder()
  .setSize("small")
  .addCheese()
  .build();

simplePizza.describe();
