# Memento Pattern

## What is this?
The Memento pattern captures and externalizes an object's internal state without violating encapsulation, allowing the object to be restored to this state later.

## Problems
When you need to save and restore an object's state for undo/redo functionality, directly exposing internal state violates encapsulation and creates dependencies on the object's implementation details.

## Solution
Create snapshot objects (mementos) that capture an object's internal state, which can be stored externally and used to restore the object later without exposing its implementation.

## When to use
Use this pattern when you need to implement undo/redo functionality, create snapshots of object state for rollback purposes, or save checkpoints in games or document editors.
