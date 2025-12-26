# Proxy Pattern

## What is this?
The Proxy pattern provides a surrogate or placeholder object that controls access to another object, allowing you to perform something either before or after the request reaches the original object.

## Problems
When you need to add extra functionality when accessing an object, such as lazy initialization, access control, logging, or caching, directly modifying the object violates the Single Responsibility Principle.

## Solution
Create a proxy class with the same interface as the real object that controls access and can add additional behavior before or after delegating to the real object.

## When to use
Use this pattern when you need lazy initialization of expensive objects, access control and permissions, logging and monitoring, caching results, or managing remote object access.
