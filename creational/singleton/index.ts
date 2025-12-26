// Singleton - this is the Singleton pattern, ensuring only one instance exists
class Database {
  private static instance: Database;
  private connections: number = 0;

  // Private constructor prevents direct instantiation
  private constructor() {
    console.log("Database instance created");
  }

  // This is the Singleton pattern - controlling instance creation
  static getInstance(): Database {
    if (!Database.instance) {
      Database.instance = new Database();
    }
    return Database.instance;
  }

  connect(): void {
    this.connections++;
    console.log(`Connected to database. Active connections: ${this.connections}`);
  }

  disconnect(): void {
    this.connections--;
    console.log(`Disconnected from database. Active connections: ${this.connections}`);
  }

  getConnectionCount(): number {
    return this.connections;
  }
}

// Usage example
const db1 = Database.getInstance();
db1.connect();

const db2 = Database.getInstance();
db2.connect();

// db1 and db2 are the same instance
console.log(`Are they the same instance? ${db1 === db2}`);
console.log(`Total connections: ${db1.getConnectionCount()}`);

db1.disconnect();
console.log(`Total connections: ${db2.getConnectionCount()}`);
