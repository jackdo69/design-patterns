// Product interface
interface Button {
  render(): void;
  onClick(): void;
}

// Concrete Products
class WindowsButton implements Button {
  render(): void {
    console.log("Rendering Windows button");
  }

  onClick(): void {
    console.log("Windows button clicked");
  }
}

class MacButton implements Button {
  render(): void {
    console.log("Rendering Mac button");
  }

  onClick(): void {
    console.log("Mac button clicked");
  }
}

class LinuxButton implements Button {
  render(): void {
    console.log("Rendering Linux button");
  }

  onClick(): void {
    console.log("Linux button clicked");
  }
}

// Factory - this is the Factory pattern, creating objects based on input
class ButtonFactory {
  static createButton(os: string): Button {
    switch (os) {
      case "windows":
        return new WindowsButton();
      case "mac":
        return new MacButton();
      case "linux":
        return new LinuxButton();
      default:
        throw new Error(`Unknown OS: ${os}`);
    }
  }
}

// Usage example
const os = "mac";
const button = ButtonFactory.createButton(os);
button.render();
button.onClick();

const windowsButton = ButtonFactory.createButton("windows");
windowsButton.render();
windowsButton.onClick();
