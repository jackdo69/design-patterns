// Mediator interface - defines communication between components
interface Mediator {
  notify(sender: Component, event: string): void;
}

// Base component class
abstract class Component {
  constructor(protected mediator: Mediator) {}
}

// Concrete components
class Button extends Component {
  click(): void {
    console.log("Button clicked");
    this.mediator.notify(this, "click");
  }
}

class TextBox extends Component {
  private text: string = "";

  setText(text: string): void {
    this.text = text;
    this.mediator.notify(this, "textChanged");
  }

  getText(): string {
    return this.text;
  }
}

class Checkbox extends Component {
  private checked: boolean = false;

  toggle(): void {
    this.checked = !this.checked;
    console.log(`Checkbox ${this.checked ? "checked" : "unchecked"}`);
    this.mediator.notify(this, "toggle");
  }

  isChecked(): boolean {
    return this.checked;
  }
}

// Concrete Mediator - this is where the Mediator pattern centralizes communication
class FormMediator implements Mediator {
  private button!: Button;
  private textBox!: TextBox;
  private checkbox!: Checkbox;

  setComponents(button: Button, textBox: TextBox, checkbox: Checkbox): void {
    this.button = button;
    this.textBox = textBox;
    this.checkbox = checkbox;
  }

  notify(sender: Component, event: string): void {
    if (event === "click") {
      console.log(`Form submitted with: ${this.textBox.getText()}`);
    }
    if (event === "textChanged") {
      console.log("Text changed, form is now dirty");
    }
    if (event === "toggle") {
      console.log(`Accept terms: ${this.checkbox.isChecked()}`);
    }
  }
}

// Usage example
const mediator = new FormMediator();

const button = new Button(mediator);
const textBox = new TextBox(mediator);
const checkbox = new Checkbox(mediator);

mediator.setComponents(button, textBox, checkbox);

textBox.setText("Hello");
checkbox.toggle();
button.click();
