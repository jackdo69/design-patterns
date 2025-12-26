// Flyweight - contains shared state (intrinsic)
class TreeType {
  constructor(
    private name: string,
    private color: string,
    private texture: string
  ) {
    console.log(`Creating tree type: ${name}`);
  }

  render(x: number, y: number): void {
    console.log(`Rendering ${this.name} tree at (${x}, ${y})`);
  }
}

// Flyweight Factory - this is the Flyweight pattern, managing shared objects
class TreeFactory {
  private static treeTypes: Map<string, TreeType> = new Map();

  static getTreeType(name: string, color: string, texture: string): TreeType {
    const key = `${name}-${color}-${texture}`;

    if (!TreeFactory.treeTypes.has(key)) {
      TreeFactory.treeTypes.set(key, new TreeType(name, color, texture));
    }

    return TreeFactory.treeTypes.get(key)!;
  }

  static getTypeCount(): number {
    return TreeFactory.treeTypes.size;
  }
}

// Context - contains unique state (extrinsic)
class Tree {
  constructor(
    private x: number,
    private y: number,
    private treeType: TreeType
  ) {}

  render(): void {
    this.treeType.render(this.x, this.y);
  }
}

// Forest - uses flyweight pattern to save memory
class Forest {
  private trees: Tree[] = [];

  plantTree(x: number, y: number, name: string, color: string, texture: string): void {
    const type = TreeFactory.getTreeType(name, color, texture);
    const tree = new Tree(x, y, type);
    this.trees.push(tree);
  }

  render(): void {
    for (const tree of this.trees) {
      tree.render();
    }
  }
}

// Usage example
const forest = new Forest();

forest.plantTree(10, 20, "Oak", "Green", "Oak texture");
forest.plantTree(30, 40, "Oak", "Green", "Oak texture");
forest.plantTree(50, 60, "Pine", "Dark Green", "Pine texture");
forest.plantTree(70, 80, "Oak", "Green", "Oak texture");

console.log(`Total tree types created: ${TreeFactory.getTypeCount()}`);
forest.render();
