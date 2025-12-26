// Subject interface
interface Image {
  display(): void;
}

// Real Subject - the actual object
class RealImage implements Image {
  constructor(private filename: string) {
    this.loadFromDisk();
  }

  private loadFromDisk(): void {
    console.log(`Loading image from disk: ${this.filename}`);
  }

  display(): void {
    console.log(`Displaying image: ${this.filename}`);
  }
}

// Proxy - this is the Proxy pattern, controlling access to the real object
class ImageProxy implements Image {
  private realImage?: RealImage;

  constructor(private filename: string) {}

  display(): void {
    // Lazy initialization - only load when needed
    if (!this.realImage) {
      console.log("Proxy: Loading image on first access");
      this.realImage = new RealImage(this.filename);
    }
    this.realImage.display();
  }
}

// Usage example
console.log("Creating image proxy...");
const image = new ImageProxy("photo.jpg");

console.log("\nFirst display call:");
image.display();

console.log("\nSecond display call:");
image.display();  // Image already loaded, no disk access
