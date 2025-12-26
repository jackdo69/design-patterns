# Flyweight Pattern

## What is this?
The Flyweight pattern minimizes memory usage by sharing common data between multiple objects instead of keeping all data in each object.

## Problems
When creating a large number of similar objects, storing all state in each object consumes excessive memory, especially when many objects share common data that could be shared.

## Solution
Extract and share the common intrinsic state among multiple objects while keeping the unique extrinsic state separate, reducing memory consumption.

## When to use
Use this pattern when you need to create a large number of similar objects and memory usage is a concern, such as rendering characters in a text editor, particles in a game, or icons in a file system.
