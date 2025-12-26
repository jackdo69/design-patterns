// Prototype interface - defines the clone method
interface Prototype {
  clone(): Prototype;
}

// Concrete Prototype
class Enemy implements Prototype {
  constructor(
    public name: string,
    public health: number,
    public position: { x: number; y: number }
  ) {}

  // This is the Prototype pattern - cloning objects
  clone(): Enemy {
    return new Enemy(
      this.name,
      this.health,
      { ...this.position }
    );
  }

  describe(): void {
    console.log(`${this.name}: HP=${this.health}, Position=(${this.position.x}, ${this.position.y})`);
  }
}

// Usage example
const zombiePrototype = new Enemy("Zombie", 100, { x: 0, y: 0 });

// Clone the prototype to create similar enemies
const zombie1 = zombiePrototype.clone();
zombie1.position = { x: 10, y: 20 };

const zombie2 = zombiePrototype.clone();
zombie2.position = { x: 30, y: 40 };
zombie2.health = 80;

zombiePrototype.describe();
zombie1.describe();
zombie2.describe();
