# Repository Structure Guide

This repository follows a consistent structure for organizing design patterns.

## Directory Organization

```
design-patterns/
├── behavioral/
│   ├── pattern-name/
│   │   ├── README.md
│   │   └── index.ts
├── creational/
│   ├── pattern-name/
│   │   ├── README.md
│   │   └── index.ts
└── structural/
    ├── pattern-name/
    │   ├── README.md
    │   └── index.ts
```

## Pattern Categories

### Behavioral
Patterns focusing on communication and interaction between objects:
- command
- mediator
- memento
- observer
- strategy

### Creational
Patterns dealing with object creation mechanisms:
- builder
- factory
- prototype
- singleton

### Structural
Patterns concerning class and object composition:
- adapter
- bridge
- composite
- decorator
- facade
- flyweight
- proxy

## File Requirements

Each design pattern directory **must** contain exactly 2 files:

### 1. README.md
**Purpose:** Explains the design pattern conceptually

**IMPORTANT:** Keep the theory simple, clear, and precise. Each README.md must follow this exact structure:

**Required Sections:**

#### What is this?
- Exactly 1 sentence description about the pattern
- Should be concise and capture the essence of the pattern

#### Problems
- 1-2 sentences explaining what problem this pattern is trying to solve
- Focus on the core issue that necessitates this pattern

#### Solution
- Exactly 1 sentence that addresses how this pattern solves the problem
- Should directly answer the Problems section with a concise solution approach

#### When to use
- 1-2 sentences describing when to use this pattern in real world
- Provide practical scenarios where this pattern is applicable

### 2. index.ts
**Purpose:** Provides working TypeScript implementation

**IMPORTANT:** Keep the code as simple as possible while demonstrating the pattern clearly.

**Requirements:**
- Clear, simple, valid TypeScript code
- Minimal but practical example
- **Comments should ONLY explain where exactly the pattern is implemented in the code**
- Do NOT add general code explanations or obvious comments
- Focus comments on highlighting the pattern-specific parts (e.g., "// This is the Command interface - core of the pattern")
- Include a basic usage example at the end

## Guidelines for New Patterns

When adding a new design pattern:
1. Create a directory under the appropriate category (behavioral/creational/structural)
2. Use kebab-case for directory names
3. Always include both README.md and index.ts files
4. Ensure code examples are practical and demonstrate real-world usage
5. Keep explanations clear and concise
