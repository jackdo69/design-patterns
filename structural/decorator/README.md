# Decorator Pattern

## What is this?
The Decorator pattern attaches additional responsibilities to an object dynamically, providing a flexible alternative to subclassing for extending functionality.

## Problems
When you need to add behaviors to individual objects without affecting other objects of the same class, using inheritance creates a rigid class hierarchy and requires creating many subclasses for different combinations.

## Solution
Wrap objects in decorator objects that add new behaviors while maintaining the same interface, allowing behaviors to be stacked dynamically at runtime.

## When to use
Use this pattern when you need to add responsibilities to objects dynamically and transparently, such as adding features to UI components, wrapping streams with additional functionality, or extending object behavior without modifying existing code.
