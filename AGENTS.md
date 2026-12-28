# Lokeon Portfolio — Engineering Guidelines

## Privacy and external data access

- Work only within this repository by default.
- Never access connected personal applications or unrelated files without explicit user authorization.
- Ask the user for missing information instead of retrieving personal data from external sources.

## Architecture

- Follow separation of concerns and DRY principles.
- Keep components small and focused.
- Separate presentation, styling, behavior and data.
- Prefer composition over inheritance.
- Avoid unnecessary abstractions and dependencies.

## TypeScript

- Enable strict mode.
- Avoid implicit and explicit any.
- Use well-defined types and interfaces.
- Extract reusable logic into dedicated modules.
- Prefer pure functions where possible.

## CSS

- Use native CSS and design tokens.
- Avoid inline styles.
- Avoid duplicated style declarations.
- Keep component styles properly scoped.
- Follow responsive and accessible design principles.
- Respect prefers-reduced-motion.

## Design System

- Primary typography: Satoshi.
- Monochromatic grayscale palette.
- Minimalist, asymmetric editorial composition.
- Subtle blurred backgrounds.
- Smooth and purposeful animations.

## Security

- Never commit secrets or credentials.
- Follow least-privilege principles.
- Minimize third-party dependencies.

## Quality

- Run linting, type checking and build validation.
- Document relevant architectural decisions.
- Keep commits small and meaningful.
- Do not introduce unrelated changes.

## Engineering philosophy

Security by design.
Automation by default.