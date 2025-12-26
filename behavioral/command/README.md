# Command Pattern

## What is this?
The Command pattern encapsulates a request as an object, allowing you to parameterize clients with different requests, queue or log requests, and support undoable operations.

## Problems
When you need to decouple the object that invokes an operation from the object that knows how to perform it, or when you want to queue, log, or support undo/redo operations, direct method calls create tight coupling between sender and receiver.

## Solution
Encapsulate requests as objects with their own execute and undo methods, allowing senders to work with a common interface without knowing the receiver's implementation details.

## When to use
Use this pattern when you need to implement undo/redo functionality, queue operations for later execution, or when you want to decouple the object making a request from the object that receives and executes the request.
