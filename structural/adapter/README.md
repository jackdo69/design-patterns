# Adapter Pattern

## What is this?
The Adapter pattern converts the interface of a class into another interface that clients expect, allowing classes with incompatible interfaces to work together.

## Problems
When you need to use an existing class but its interface doesn't match the one you need, modifying the existing class may not be possible or may break other code that depends on it.

## Solution
Create an adapter class that wraps the incompatible object and translates its interface into the one expected by the client.

## When to use
Use this pattern when integrating third-party libraries with incompatible interfaces, working with legacy code that can't be modified, or when you want to create reusable classes that cooperate with unrelated classes.
