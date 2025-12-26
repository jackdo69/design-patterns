// Strategy interface - defines the algorithm contract
interface PaymentStrategy {
  pay(amount: number): void;
}

// Concrete Strategies - different payment algorithms
class CreditCardPayment implements PaymentStrategy {
  constructor(private cardNumber: string) {}

  pay(amount: number): void {
    console.log(`Paid $${amount} using Credit Card ending in ${this.cardNumber.slice(-4)}`);
  }
}

class PayPalPayment implements PaymentStrategy {
  constructor(private email: string) {}

  pay(amount: number): void {
    console.log(`Paid $${amount} using PayPal account ${this.email}`);
  }
}

class CryptoPayment implements PaymentStrategy {
  constructor(private walletAddress: string) {}

  pay(amount: number): void {
    console.log(`Paid $${amount} using Crypto wallet ${this.walletAddress}`);
  }
}

// Context - uses the Strategy pattern to delegate payment processing
class ShoppingCart {
  private items: string[] = [];
  private paymentStrategy?: PaymentStrategy;

  addItem(item: string): void {
    this.items.push(item);
  }

  // This is the Strategy pattern - setting the algorithm at runtime
  setPaymentStrategy(strategy: PaymentStrategy): void {
    this.paymentStrategy = strategy;
  }

  checkout(amount: number): void {
    if (!this.paymentStrategy) {
      console.log("Please select a payment method");
      return;
    }
    this.paymentStrategy.pay(amount);
  }
}

// Usage example
const cart = new ShoppingCart();
cart.addItem("Laptop");
cart.addItem("Mouse");

// Using different strategies
cart.setPaymentStrategy(new CreditCardPayment("1234-5678-9012-3456"));
cart.checkout(1500);

cart.setPaymentStrategy(new PayPalPayment("user@example.com"));
cart.checkout(1500);

cart.setPaymentStrategy(new CryptoPayment("0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb"));
cart.checkout(1500);
