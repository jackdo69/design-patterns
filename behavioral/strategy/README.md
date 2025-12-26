# Strategy Pattern

## What is this?
The Strategy pattern defines a family of algorithms, encapsulates each one, and makes them interchangeable, allowing the algorithm to vary independently from clients that use it.

## Problems
When you need to use different variations of an algorithm, using conditional statements or inheritance to handle all variations creates rigid, hard-to-maintain code that violates the Open/Closed Principle.

## Solution
Extract each algorithm into separate classes that implement a common interface, allowing the client to select and switch algorithms at runtime.

## When to use
Use this pattern when you have multiple algorithms for a specific task and want to switch between them at runtime, such as different sorting algorithms, payment methods, compression algorithms, or route calculation strategies.
