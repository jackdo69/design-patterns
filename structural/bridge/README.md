# Bridge Pattern

## What is this?
The Bridge pattern separates an abstraction from its implementation so that the two can vary independently, connecting them through composition rather than inheritance.

## Problems
When you have multiple dimensions of variation in a class hierarchy, using inheritance to handle all combinations leads to an exponential explosion of subclasses that are difficult to maintain.

## Solution
Split the abstraction and implementation into separate class hierarchies and connect them through composition, allowing them to vary independently.

## When to use
Use this pattern when you want to avoid permanent binding between an abstraction and its implementation, such as supporting multiple platforms or rendering engines, or when both abstractions and implementations should be extensible through subclassing.
