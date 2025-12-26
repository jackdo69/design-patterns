// Command interface - core of the Command pattern
interface Command {
  execute(): void;
  undo(): void;
}

// Receiver - knows how to perform the actual operations
class Light {
  on(): void {
    console.log("Light is ON");
  }

  off(): void {
    console.log("Light is OFF");
  }
}

// Concrete Command - encapsulates a request to turn on the light
class LightOnCommand implements Command {
  constructor(private light: Light) {}

  execute(): void {
    this.light.on();
  }

  undo(): void {
    this.light.off();
  }
}

// Concrete Command - encapsulates a request to turn off the light
class LightOffCommand implements Command {
  constructor(private light: Light) {}

  execute(): void {
    this.light.off();
  }

  undo(): void {
    this.light.on();
  }
}

// Invoker - asks the command to carry out the request
class RemoteControl {
  private history: Command[] = [];

  executeCommand(command: Command): void {
    command.execute();
    this.history.push(command);
  }

  undoLast(): void {
    const command = this.history.pop();
    if (command) {
      command.undo();
    }
  }
}

// Usage example
const light = new Light();
const lightOn = new LightOnCommand(light);
const lightOff = new LightOffCommand(light);

const remote = new RemoteControl();

remote.executeCommand(lightOn);   // Light is ON
remote.executeCommand(lightOff);  // Light is OFF
remote.undoLast();                // Light is ON (undoes the off command)
