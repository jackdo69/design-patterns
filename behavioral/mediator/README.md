# Mediator Pattern

## What is this?
The Mediator pattern defines an object that encapsulates how a set of objects interact, promoting loose coupling by keeping objects from referring to each other explicitly.

## Problems
When multiple objects need to communicate with each other, direct references between them create a complex web of dependencies that makes the system difficult to understand, maintain, and modify.

## Solution
Introduce a mediator object that handles all communication between components, so objects only reference the mediator instead of each other.

## When to use
Use this pattern when you have a complex set of objects that need to communicate in well-defined but complex ways, such as dialog boxes with multiple UI components, chat rooms with multiple users, or air traffic control systems coordinating multiple aircraft.
