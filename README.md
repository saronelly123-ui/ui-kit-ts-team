# Typed UI Kit — Week 11 Workshop 2

A small, reusable React component library built with **React 19**, **Vite**, **TypeScript strict mode**, **Tailwind CSS v4**, and **clsx**.

## Getting started

```bash
npm install
npm run dev
```

Verify the project:

```bash
npm run typecheck
npm run build
```

## Component catalogue

| Component | Exported props type | Key API |
|---|---|---|
| `Button` | `ButtonProps` | `ButtonVariant`, `ButtonSize`, loading, icon, fullWidth |
| `Alert` | `AlertProps` | Discriminated `type`; retry only for error |
| `Input` | `InputProps` | Required label, hint, error, native input props |
| `SelectField` | `SelectFieldProps` | Accessible native select wrapper |
| `Textarea` | `TextareaProps` | Required label, hint, error, native textarea props |
| `Checkbox` | `CheckboxProps` | Required label and native checkbox props |
| `Card` | `CardProps<E>` | Polymorphic `as` prop and element-specific props |
| `Tabs` | `TabsProps` | Typed compound component using context |
| `TabList` | `TabListProps` | Accessible tab list |
| `Tab` | `TabProps` | Selects a tab by string value |
| `TabPanel` | `TabPanelProps` | Content panel linked to its tab |
| `Select<T>` | `SelectProps<T>` | Generic select with inferred option and callback types |
| `List<T>` | `ListProps<T>` | Generic typed collection renderer |
| `Spinner` | `SpinnerProps` | Accessible loading indicator |

## Important TypeScript patterns

### Variants and exhaustive lookups

`ButtonVariant` and `ButtonSize` are literal unions. The `VARIANTS` and `SIZES` objects use `satisfies Record<Union, string>`, so TypeScript reports a compile error if a required key is missing or misspelled.

### Discriminated Alert props

`AlertProps` is a union keyed by `type`. The `onRetry` callback is only available when `type="error"`. Other alert variants reject it at compile time.

### Native props and refs

Native controls extend the relevant React native prop types. Button, Input, SelectField, Textarea and Checkbox use `forwardRef`; their components also preserve native attributes and event handlers. `className` is merged with the component styles and remaining native props are spread onto the element.

### Polymorphic Card

`Card` accepts an `as` prop, defaulting to `div`. Its generic type uses `ComponentPropsWithRef<E>` so the selected element determines which native props are accepted. For example, `Card as="a"` accepts `href`, while `Card as="section"` does not. React 19 supports `ref` as a regular prop.

### Compound Tabs

`Tabs`, `TabList`, `Tab` and `TabPanel` share a typed context. The custom `useTabs` hook throws a clear error if a compound child is used outside its parent.

### Generic Select and List

`Select<T>` infers the option type from `options` and passes that exact type to `onChange`, `getLabel` and `getKey`. `List<T>` similarly infers the item type for its key and render callbacks.

## Type tests

`src/type-tests.tsx` is included in the TypeScript project but is not rendered by the app. It contains eight compile-time checks using `@ts-expect-error`:

1. Reject an unsupported Button variant.
2. Reject an unsupported Button size.
3. Reject `onRetry` on an informational Alert.
4. Require an Input label.
5. Require a Textarea label.
6. Reject `href` on a Card rendered as a section.
7. Enforce the generic Select callback type.
8. Confirm invalid component APIs remain compile-time failures.

If a line marked `@ts-expect-error` stops producing an error, TypeScript reports an unused directive and the build fails.

## Style guide

The app in `src/App.tsx` demonstrates every Button variant and size, Alert variants, form controls, polymorphic Card, generic Select and List, and compound Tabs. The sidebar links are generated from a typed `SECTIONS` array.

## Workshop checklist

- [x] Exported component props types
- [x] Literal unions and exhaustive `Record` lookups
- [x] Native props and forwarded refs on form/button controls
- [x] Polymorphic `Card as` API
- [x] Typed compound Tabs context
- [x] Generic `Select<T>` and `List<T>`
- [x] At least six `@ts-expect-error` type tests
- [x] Strict TypeScript configuration
- [ ] Run `npm install`, `npm run typecheck` and `npm run build` locally before submission
- [ ] Add team member names and PR links if this is a team submission

## Team contribution

Add your team members, the components each person implemented, and pull-request links here before submitting.
