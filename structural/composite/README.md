# Composite Pattern

## What is this?
The Composite pattern composes objects into tree structures to represent part-whole hierarchies, allowing clients to treat individual objects and compositions uniformly.

## Problems
When working with tree structures of objects, treating individual objects differently from collections creates complex client code with lots of type checking and conditional logic.

## Solution
Define a common interface for both individual objects and compositions, allowing clients to treat single objects and groups uniformly through recursive composition.

## When to use
Use this pattern when you need to represent hierarchical structures like file systems, organizational charts, UI component trees, or graphic shapes where individual elements and groups should be treated uniformly.
