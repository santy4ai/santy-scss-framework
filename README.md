# Santy SCSS Framework

A modern, modular, BEM-based SCSS framework designed for scalability and ease of use.

## Quick Start

1. **Install dependencies**:
   ```bash
   pnpm install
   ```

2. **Build styles**:
   ```bash
   pnpm run build
   ```

3. **Development mode**:
   ```bash
   pnpm run watch
   ```

## Detailed Documentation

- [**Usage Guide**](./docs/usage.md) - How to use components, utilities, and customize the framework.
- [**Guidelines**](./.agent/guidelines.md) - Coding standards and BEM rules.

## Project Structure

- `scss/abstracts/`: Design tokens (colors, spacing, etc.) and helper functions.
- `scss/base/`: CSS Reset and global typography.
- `scss/components/`: BEM-based UI components.
- `scss/layout/`: Grid and container systems.
- `scss/utilities/`: Helper classes for fast styling.
- `dist/`: Compiled CSS output.

## Git Workflow

- `pnpm run push`: Commit and push changes.
- `pnpm run tag`: Tag a new release version.
