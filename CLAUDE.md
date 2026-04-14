# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 🚀 Quick Start & Development Commands

Since there is no existing `README.md` or visible source structure, the following commands are highly recommended for general development workflow. Please update this file as the project grows.

### 🔨 Build and Linting
*   **Build**: Build the entire application for production use.
    ```bash
    # Placeholder command: Replace with actual build script
    npm run build
    ```
*   **Lint**: Check the code for stylistic errors and potential issues.
    ```bash
    # Placeholder command: Replace with actual linting command
    npm run lint
    ```

### 🧪 Testing
*   **Run All Tests**: Execute the entire suite of unit and integration tests.
    ```bash
    # Placeholder command: Replace with actual test runner command
    npm run test
    ```
*   **Run Single Test**: To test a specific component or file.
    ```bash
    # Placeholder command: Example for Jest or similar runner
    npm run test -- path/to/specific/file.test.ts
    ```

## 🧱 Architecture Overview

**Current State:** The repository structure is currently minimal, containing only `.git` files. As new code is added, the architecture documentation must be updated here.

**Expected Architecture:**
The project is intended to be a TypeScript application (`basics-typescript`). Future implementations should generally follow a modular structure, separating concerns like data access, business logic, and presentation layers.

1.  **Core Logic:** Business logic should reside in files within `src/` (or similar).
2.  **Data Handling:** Database interactions or API client calls should be abstracted into dedicated modules (e.g., `src/data/` or `src/services/`).
3.  **Components/UI:** Any view-related code should be grouped logically (e.g., `src/components/`).

**Rule of Thumb:** Before adding complex logic, identify the core service layer, keep it stateless, and inject dependencies where possible to maintain testability and separation of concerns.

***
*Note: This guide is a starting point. Please update it with specific details, library usage patterns, and domain knowledge as the codebase evolves.*