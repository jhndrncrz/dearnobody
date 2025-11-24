# Project Style Guide Overview

This documentation outlines the coding standards, architectural patterns, and best practices for the **Dear Nobody** project.

## Purpose

The goal of this style guide is to ensure:
- **Consistency:** All code looks like it was written by a single person.
- **Maintainability:** The codebase remains easy to understand and modify as it grows.
- **Scalability:** The architecture supports adding new features without technical debt.
- **Predictability:** Developers know exactly where to look for code and where to place new code.

## Table of Contents

1. [Folder Structure](./01_folder_structure.md) - High-level organization of the project.
2. [Component Architecture](./02_component_architecture.md) - How to build, name, and structure React components.
3. [Models & Data Layer](./03_models_and_data.md) - Handling business logic, types, mappers, and validators.
4. [Styling](./04_styling.md) - CSS Modules, Mantine usage, and theming.
5. [Testing](./05_testing.md) - Unit testing strategies and tools.
6. [Imports & General Rules](./06_imports_and_general.md) - Import aliases, file naming, and general best practices.

## Core Principles

- **Feature-First:** Group code by feature/domain rather than by file type.
- **Separation of Concerns:** Keep UI, Logic, and Data separate.
- **Strict Typing:** Leverage TypeScript to catch errors early.
- **Co-location:** Keep related files (styles, tests, stories) together.
