// Component interface
interface FileSystemItem {
  getName(): string;
  getSize(): number;
  display(indent: string): void;
}

// Leaf - represents individual objects
class File implements FileSystemItem {
  constructor(private name: string, private size: number) {}

  getName(): string {
    return this.name;
  }

  getSize(): number {
    return this.size;
  }

  display(indent: string = ""): void {
    console.log(`${indent}File: ${this.name} (${this.size}KB)`);
  }
}

// Composite - this is the Composite pattern, treating groups like individual items
class Directory implements FileSystemItem {
  private children: FileSystemItem[] = [];

  constructor(private name: string) {}

  add(item: FileSystemItem): void {
    this.children.push(item);
  }

  remove(item: FileSystemItem): void {
    const index = this.children.indexOf(item);
    if (index > -1) {
      this.children.splice(index, 1);
    }
  }

  getName(): string {
    return this.name;
  }

  getSize(): number {
    return this.children.reduce((total, child) => total + child.getSize(), 0);
  }

  display(indent: string = ""): void {
    console.log(`${indent}Directory: ${this.name} (${this.getSize()}KB)`);
    for (const child of this.children) {
      child.display(indent + "  ");
    }
  }
}

// Usage example
const root = new Directory("root");
const documents = new Directory("documents");
const pictures = new Directory("pictures");

documents.add(new File("resume.pdf", 50));
documents.add(new File("report.docx", 30));

pictures.add(new File("photo1.jpg", 200));
pictures.add(new File("photo2.jpg", 150));

root.add(documents);
root.add(pictures);
root.add(new File("readme.txt", 5));

root.display();
