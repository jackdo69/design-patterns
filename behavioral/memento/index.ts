// Memento - stores the state of the Originator
class EditorMemento {
  constructor(private readonly content: string) {}

  getContent(): string {
    return this.content;
  }
}

// Originator - creates and restores from mementos
class TextEditor {
  private content: string = "";

  type(text: string): void {
    this.content += text;
    console.log(`Current content: ${this.content}`);
  }

  getContent(): string {
    return this.content;
  }

  // This is the Memento pattern - saving state
  save(): EditorMemento {
    return new EditorMemento(this.content);
  }

  // This is the Memento pattern - restoring state
  restore(memento: EditorMemento): void {
    this.content = memento.getContent();
    console.log(`Restored content: ${this.content}`);
  }
}

// Caretaker - manages mementos
class History {
  private mementos: EditorMemento[] = [];

  push(memento: EditorMemento): void {
    this.mementos.push(memento);
  }

  pop(): EditorMemento | undefined {
    return this.mementos.pop();
  }
}

// Usage example
const editor = new TextEditor();
const history = new History();

editor.type("Hello ");
history.push(editor.save());

editor.type("World");
history.push(editor.save());

editor.type("!");
console.log(`Final: ${editor.getContent()}`);

const memento = history.pop();
if (memento) {
  editor.restore(memento);  // Undo to "Hello World"
}
