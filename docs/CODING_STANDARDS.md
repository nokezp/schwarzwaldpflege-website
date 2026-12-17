# Coding standards

Adapted from Pflege Planner's AGENTS.md, EditorConfig, Prettier and ESLint configuration.

## Formatting

Two spaces, LF, UTF-8, final newline, single quotes in JS/TS, semicolons, 100-character print width, trailing commas where supported.

Leave exactly one blank line between adjacent functions and class methods. Separate declarations, validation, transformations and return statements into logical blocks where useful. Prettier handles formatting; ESLint enforces supported spacing rules. Review logical block spacing manually.

## Components

A simple component is a single PascalCase .astro file with scoped styles if small. A component with separate styles, logic or tests uses a folder:

```text
components/ui/
  Button/
    Button.astro
    Button.css
    Button.test.ts
    Button.types.ts
```

Only create companion files when needed. No empty component stubs, unnecessary index barrels or unrelated components in the same file. Import component CSS from its Astro component and scope selectors to avoid leaking styles. Page-only sections live under sections/<page>/; reusable sections stay shared.

Use kebab-case route names, PascalCase components, camelCase functions and variables. Keep code identifiers and comments English; website copy German.

## TypeScript

Strict mode, noUncheckedIndexedAccess, noUnusedLocals and noUnusedParameters. Prefer type-only imports, explicit module boundaries, descriptive names, unknown with guards, early returns and pure functions. No any or unjustified suppressions.

## Quality gates

Run yarn lint, yarn format:check, yarn typecheck and yarn build. Add focused colocated tests for new logic and browser/accessibility tests for cross-page behavior when implementation begins. Never weaken a quality gate to hide failures.

## Control flow

All control statements require braces and multiline bodies, including single-statement early returns and loops. Never write `if (a === 0) return;` or `for (const item of items) process(item);`.

```ts
if (a === 0) {
  return;
}

for (const item of items) {
  process(item);
}
```

ESLint `curly: ['error', 'all']` enforces braces; Prettier handles multiline formatting.
