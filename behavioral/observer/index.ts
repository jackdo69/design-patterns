// Observer interface - all observers must implement this
interface Observer {
  update(temperature: number): void;
}

// Subject interface - the object being observed
interface Subject {
  attach(observer: Observer): void;
  detach(observer: Observer): void;
  notify(): void;
}

// Concrete Subject - maintains state and notifies observers of changes
class WeatherStation implements Subject {
  private observers: Observer[] = [];
  private temperature: number = 0;

  attach(observer: Observer): void {
    this.observers.push(observer);
  }

  detach(observer: Observer): void {
    const index = this.observers.indexOf(observer);
    if (index > -1) {
      this.observers.splice(index, 1);
    }
  }

  // This is where the Observer pattern works - notifying all observers
  notify(): void {
    for (const observer of this.observers) {
      observer.update(this.temperature);
    }
  }

  setTemperature(temp: number): void {
    this.temperature = temp;
    this.notify();
  }
}

// Concrete Observers - react to changes in the subject
class PhoneDisplay implements Observer {
  update(temperature: number): void {
    console.log(`Phone Display: Temperature is ${temperature}°C`);
  }
}

class WindowDisplay implements Observer {
  update(temperature: number): void {
    console.log(`Window Display: Temperature is ${temperature}°C`);
  }
}

// Usage example
const station = new WeatherStation();

const phone = new PhoneDisplay();
const windowDisplay = new WindowDisplay();

station.attach(phone);
station.attach(windowDisplay);

station.setTemperature(25);  // Both displays are notified
station.setTemperature(30);  // Both displays are notified again

station.detach(phone);
station.setTemperature(35);  // Only window display is notified
