// Implementation interface
interface Device {
  isEnabled(): boolean;
  enable(): void;
  disable(): void;
  getVolume(): number;
  setVolume(percent: number): void;
}

// Concrete Implementations
class TV implements Device {
  private on: boolean = false;
  private volume: number = 50;

  isEnabled(): boolean {
    return this.on;
  }

  enable(): void {
    this.on = true;
    console.log("TV is now ON");
  }

  disable(): void {
    this.on = false;
    console.log("TV is now OFF");
  }

  getVolume(): number {
    return this.volume;
  }

  setVolume(percent: number): void {
    this.volume = percent;
    console.log(`TV volume set to ${percent}%`);
  }
}

class Radio implements Device {
  private on: boolean = false;
  private volume: number = 30;

  isEnabled(): boolean {
    return this.on;
  }

  enable(): void {
    this.on = true;
    console.log("Radio is now ON");
  }

  disable(): void {
    this.on = false;
    console.log("Radio is now OFF");
  }

  getVolume(): number {
    return this.volume;
  }

  setVolume(percent: number): void {
    this.volume = percent;
    console.log(`Radio volume set to ${percent}%`);
  }
}

// Abstraction - this is the Bridge pattern, separating abstraction from implementation
class RemoteControl {
  constructor(protected device: Device) {}

  togglePower(): void {
    if (this.device.isEnabled()) {
      this.device.disable();
    } else {
      this.device.enable();
    }
  }

  volumeUp(): void {
    this.device.setVolume(this.device.getVolume() + 10);
  }

  volumeDown(): void {
    this.device.setVolume(this.device.getVolume() - 10);
  }
}

// Extended abstraction
class AdvancedRemoteControl extends RemoteControl {
  mute(): void {
    this.device.setVolume(0);
    console.log("Muted");
  }
}

// Usage example
const tv = new TV();
const remote = new RemoteControl(tv);
remote.togglePower();
remote.volumeUp();

const radio = new Radio();
const advancedRemote = new AdvancedRemoteControl(radio);
advancedRemote.togglePower();
advancedRemote.volumeUp();
advancedRemote.mute();
