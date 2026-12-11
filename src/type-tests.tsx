import type { ComponentProps } from "react";
import { Alert, Button, Card, Checkbox, Input, Select, Textarea } from "./components/ui";

type District = { id: number; name: string };
const districts: readonly District[] = [{ id: 1, name: "Gasabo" }];
const validButton: ComponentProps<typeof Button> = { variant: "primary", size: "md" };
void validButton;

// @ts-expect-error invalid button variant must be rejected
const invalidButton: ComponentProps<typeof Button> = { variant: "succes" };
void invalidButton;

// @ts-expect-error invalid size must be rejected
const invalidSize: ComponentProps<typeof Button> = { size: "xl" };
void invalidSize;

// @ts-expect-error retry is only valid for error alerts
const invalidAlert = <Alert type="info" onRetry={() => undefined}>Info</Alert>;
void invalidAlert;

// @ts-expect-error every Input requires an accessible label
const missingInputLabel = <Input name="email" />;
void missingInputLabel;

// @ts-expect-error every Textarea requires an accessible label
const missingTextareaLabel = <Textarea rows={3} />;
void missingTextareaLabel;

// @ts-expect-error href is not a valid native prop for a section element
const invalidCard = <Card as="section" href="/not-valid">Content</Card>;
void invalidCard;

// @ts-expect-error generic Select callback must receive a District, not a string
const invalidSelect = <Select options={districts} value={districts[0] ?? null} label="District" getLabel={(item) => item.name} getKey={(item) => item.id} onChange={(value: string) => console.log(value)} />;
void invalidSelect;

// @ts-expect-error every Checkbox requires an accessible label
const missingCheckboxLabel = <Checkbox checked />;
void missingCheckboxLabel;
