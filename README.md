# UI Kit TS Team

A reusable, type-safe React component library built with **React 19, TypeScript, Vite, and Tailwind CSS v4**.

The project demonstrates how to build reusable UI components with strongly typed props, polymorphic components, generic components, compound components, and accessibility best practices.

## Live Demo

- **Live Website:** https://ui-kit-ts-team.vercel.app
- **GitHub Repository:** https://github.com/saronelly123-ui/ui-kit-ts-team

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS v4
- clsx
- Lucide React (if used in the project)

## Features

### 1. Button Component
- Multiple variants: Primary, Secondary, Outline, Ghost, and Danger.
- Three sizes: Small, Medium, and Large.
- Loading state.
- Optional left icon.
- Full-width option.
- Supports native HTML button attributes.

### 2. Alert Component
- Supports success, info, warning, and error variants.
- Uses a discriminated union for type-safe props.
- Error alerts support an optional retry action.
- Accessible status and alert roles.

### 3. Input Component
- Required accessible label.
- Optional hint and error messages.
- Support for visually hidden labels.
- Uses `useId` for accessible input descriptions.

### 4. Form Components
- SelectField
- Textarea
- Checkbox
- Typed form props and native HTML attributes.

### 5. Polymorphic Card
- Supports different HTML elements through the `as` prop.
- Uses TypeScript generics to infer native element props.
- Ensures the selected element controls which props are accepted.

### 6. Compound Tabs
- Tabs
- TabList
- Tab
- TabPanel
- Uses React Context to share typed tab state.
- Supports accessible tab roles.

### 7. Generic Components
- Generic Select component using `<T>`.
- Generic List component using `<T>`.
- Type-safe options, values, labels, and keys.

## Project Structure

```text
ui-kit-ts-team/
├── src/
│   ├── components/
│   │   └── ui/
│   │       ├── Alert.tsx
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       ├── Checkbox.tsx
│   │       ├── Input.tsx
│   │       ├── List.tsx
│   │       ├── Select.tsx
│   │       ├── SelectField.tsx
│   │       ├── Spinner.tsx
│   │       ├── Tabs.tsx
│   │       ├── Textarea.tsx
│   │       └── index.ts
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── type-tests.tsx
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── vite.config.ts
```

## Installation

Clone the repository:

```bash
git clone https://github.com/saronelly123-ui/ui-kit-ts-team.git
```

Navigate into the project:

```bash
cd ui-kit-ts-team
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local development URL provided by Vite.

## Type Checking and Production Build

Run TypeScript checks:

```bash
npm run typecheck
```

Create a production build:

```bash
npm run build
```

## TypeScript Concepts Demonstrated

### Literal Union Types

Component variants and sizes use literal unions to restrict accepted values.

### Exhaustive Variant Mapping

Variant styles use typed lookup objects with TypeScript's `satisfies` operator to ensure all variants are covered.

### Native HTML Props

Components extend appropriate native HTML prop types to support standard HTML attributes and event handlers.

### Polymorphic Components

The Card component uses a generic `as` prop to render different HTML elements while preserving the correct native props for each selected element.

### Generic Components

Select and List use generic type parameters so they can work with different data types without losing type safety.

### Compound Components

Tabs use React Context to share state between their child components while maintaining a typed component API.

### Type Tests

The project includes `src/type-tests.tsx` with `@ts-expect-error` checks to verify that invalid component props are rejected by TypeScript.

## Accessibility

Accessibility considerations include:

- Associated labels for form inputs.
- Accessible hint and error descriptions.
- Appropriate ARIA attributes.
- Correct tablist, tab, and tabpanel roles.
- Alert and status roles for notifications.
- Keyboard interaction checks.

## Verification

The following commands were successfully executed:

| Check | Result |
|---|---|
| `npm install` | Passed |
| `npm run typecheck` | Passed |
| `npm run build` | Passed |
| Browser interaction checks | Passed |

## Deployment

The project is deployed using Vercel.

**Live URL:** https://ui-kit-ts-team.vercel.app

## Author

**Developer:** Saron Nelly

**GitHub:** https://github.com/saronelly123-ui

## Learning Outcomes

Through this project, I practiced:

- Building reusable React components with TypeScript.
- Designing strongly typed component APIs.
- Using generic and polymorphic component patterns.
- Implementing compound components with React Context.
- Writing TypeScript type tests.
- Improving accessibility in reusable UI components.
- Building and deploying a React application.

---

**Built with React, TypeScript, and Tailwind CSS.**