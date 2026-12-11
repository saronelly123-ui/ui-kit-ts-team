import { useState } from "react";
import {
  Alert, Button, Card, Checkbox, Input, List, Select, SelectField,
  Tab, TabList, TabPanel, Tabs, Textarea,
} from "./components/ui";

type District = { id: number; name: string; province: string };
type ComponentSection = { id: string; title: string; description: string };

const SECTIONS = [
  { id: "buttons", title: "Buttons", description: "Variants, sizes, native props and loading states." },
  { id: "forms", title: "Form controls", description: "Accessible labels, hints, errors and refs." },
  { id: "composition", title: "Composition", description: "Polymorphic cards, typed Tabs and generic components." },
] as const satisfies readonly ComponentSection[];

const districts: readonly District[] = [
  { id: 1, name: "Gasabo", province: "Kigali" },
  { id: 2, name: "Kicukiro", province: "Kigali" },
  { id: 3, name: "Nyarugenge", province: "Kigali" },
  { id: 4, name: "Musanze", province: "Northern" },
];

const tasks = [
  { id: "a", title: "Type component props", done: true },
  { id: "b", title: "Add type tests", done: true },
  { id: "c", title: "Review accessibility", done: false },
] as const;

export default function App() {
  const [loading, setLoading] = useState(false);
  const [district, setDistrict] = useState<District | null>(districts[0] ?? null);
  const [accepted, setAccepted] = useState(true);
  const [email, setEmail] = useState("");

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-10 flex flex-col gap-4 border-b border-slate-800 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">Advanced Frontend · Week 11</p>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Typed UI Kit</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">A small React component library built with TypeScript strict mode, accessible props and reusable composition patterns.</p>
        </div>
        <span className="w-fit rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">Type-safe components</span>
      </header>

      <nav aria-label="Style guide sections" className="mb-8 flex flex-wrap gap-2">
        {SECTIONS.map((section) => (
          <a key={section.id} href={`#${section.id}`} className="rounded-full border border-slate-700 px-3 py-1.5 text-xs text-slate-300 transition hover:border-cyan-400 hover:text-cyan-300">{section.title}</a>
        ))}
      </nav>

      <div className="space-y-8">
        <section id="buttons" className="space-y-4">
          <div><h2 className="text-xl font-semibold text-white">01 · Buttons</h2><p className="text-sm text-slate-400">{SECTIONS[0].description}</p></div>
          <Card>
            <div className="flex flex-wrap gap-3">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Button size="sm">Small</Button><Button size="md">Medium</Button><Button size="lg">Large</Button>
              <Button loading={loading} onClick={() => { setLoading(true); window.setTimeout(() => setLoading(false), 1000); }}>Loading demo</Button>
              <Button fullWidth={false} leftIcon={<span aria-hidden="true">＋</span>}>With icon</Button>
            </div>
          </Card>
        </section>

        <section className="space-y-4">
          <div><h2 className="text-xl font-semibold text-white">02 · Alerts</h2><p className="text-sm text-slate-400">Discriminated union: retry is available only for error alerts.</p></div>
          <div className="grid gap-3 md:grid-cols-2">
            <Alert type="info" title="Information">Your changes are saved locally in this demo.</Alert>
            <Alert type="success" title="Success">The component library is ready for review.</Alert>
            <Alert type="warning" title="Heads up">Review required fields before submitting.</Alert>
            <Alert type="error" title="Something went wrong" onRetry={() => window.alert("Retry action triggered.")}>The request could not be completed.</Alert>
          </div>
        </section>

        <section id="forms" className="space-y-4">
          <div><h2 className="text-xl font-semibold text-white">03 · Form controls</h2><p className="text-sm text-slate-400">{SECTIONS[1].description}</p></div>
          <Card>
            <div className="grid gap-5 md:grid-cols-2">
              <Input label="Email address" type="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} hint="We will only use this for the demo." />
              <SelectField label="Membership status" defaultValue="active">
                <option value="active">Active</option><option value="pending">Pending</option><option value="paused">Paused</option>
              </SelectField>
              <Textarea label="Notes" rows={3} placeholder="Write a short note…" hint="Optional notes for the component demo." />
              <div className="flex items-center"><Checkbox checked={accepted} onChange={(event) => setAccepted(event.target.checked)} label="I agree to the demo terms" hint="Controlled checkbox with native input props." /></div>
            </div>
            <p className="mt-4 text-xs text-slate-400">Form state: {email || "No email entered"} · {accepted ? "Accepted" : "Not accepted"}</p>
          </Card>
        </section>

        <section id="composition" className="space-y-4">
          <div><h2 className="text-xl font-semibold text-white">04 · Composition patterns</h2><p className="text-sm text-slate-400">{SECTIONS[2].description}</p></div>
          <div className="grid gap-5 lg:grid-cols-2">
            <Card as="article" padding="lg">
              <h3 className="font-semibold text-white">Polymorphic Card</h3>
              <p className="mt-2 text-sm text-slate-400">This Card renders as an article. The selected element controls which native props are accepted.</p>
              <a href="#buttons" className="mt-3 inline-block text-sm font-semibold text-cyan-300 underline">Jump to buttons</a>
            </Card>
            <Card padding="lg">
              <h3 className="mb-3 font-semibold text-white">Generic Select and List</h3>
              <Select<District> label="Choose a district" options={districts} value={district} onChange={setDistrict} getLabel={(item) => `${item.name} · ${item.province}`} getKey={(item) => item.id} />
              <p className="mt-3 text-xs text-slate-400">Selected: {district?.name ?? "None"}</p>
              <div className="mt-4"><List items={tasks} getKey={(task) => task.id} renderItem={(task) => <span className="text-sm text-slate-300">{task.done ? "✓" : "○"} {task.title}</span>} /></div>
            </Card>
          </div>
          <Card>
            <h3 className="mb-3 font-semibold text-white">Compound Tabs</h3>
            <Tabs defaultValue="overview">
              <TabList label="Component details">
                <Tab value="overview">Overview</Tab><Tab value="types">Types</Tab><Tab value="accessibility">Accessibility</Tab>
              </TabList>
              <TabPanel value="overview">The library exposes small components with consistent visual styles and predictable APIs.</TabPanel>
              <TabPanel value="types">Props are exported, variants are literal unions, and lookups use exhaustive Record checks.</TabPanel>
              <TabPanel value="accessibility">Inputs have associated labels, errors and hints; Tabs use tablist, tab and tabpanel roles.</TabPanel>
            </Tabs>
          </Card>
        </section>
      </div>

      <footer className="mt-12 border-t border-slate-800 pt-6 text-xs text-slate-500">Typed UI Kit · React 19 · TypeScript strict · Tailwind CSS v4</footer>
    </main>
  );
}
