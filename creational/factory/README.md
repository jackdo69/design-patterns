# Factory Pattern

## What is this?
The Factory pattern defines an interface for creating objects but lets subclasses decide which class to instantiate, deferring instantiation to subclasses.

## Problems
When creating objects directly using the new operator creates dependencies on specific classes, making the code less flexible and harder to extend with new types without modifying existing code.

## Solution
Delegate object creation to a factory method or class that decides which concrete class to instantiate based on input parameters, centralizing creation logic and reducing coupling.

## When to use
Use this pattern when you don't know in advance the exact types and dependencies of objects your code should work with, such as creating different types of documents, UI elements based on platform, or database connections based on configuration.
