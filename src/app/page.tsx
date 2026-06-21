import ContactForm from "./components/ContactForm";

const pillars = [
  {
    title: "Comfortable",
    description:
      "Daylit floor plans, ergonomic furnishings, and climate control tuned for focus — every space is built around how teams actually work.",
  },
  {
    title: "Stylish",
    description:
      "Considered materials and architecture, not generic cubicles. Each property has its own character while staying unmistakably BK GROUP.",
  },
  {
    title: "Community",
    description:
      "Shared lounges, curated events, and a network of tenants across our properties — your office becomes part of something bigger.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-white font-sans dark:bg-black">
      <header className="border-b border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <span className="text-sm font-semibold tracking-wide text-zinc-900 dark:text-zinc-50">
            BK GROUP
          </span>
          <a
            href="#contact"
            className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
          >
            Request a tour
          </a>
        </div>
      </header>

      <main className="flex-1">
        <section className="mx-auto max-w-5xl px-6 py-24 text-center">
          <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl dark:text-zinc-50">
            Office space designed for how your team actually feels at work
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            BK GROUP builds and operates comfortable, stylish offices —
            and a community of companies that grow alongside them.
          </p>
          <a
            href="#contact"
            className="mt-8 inline-flex items-center justify-center rounded-lg bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            Express interest
          </a>
        </section>

        <section className="border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="mx-auto grid max-w-5xl gap-10 px-6 py-20 sm:grid-cols-3">
            {pillars.map((pillar) => (
              <div key={pillar.title}>
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                  {pillar.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-2xl px-6 py-24">
          <div className="text-center">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              Tell us what you&apos;re looking for
            </h2>
            <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              Share a few details and our leasing team will follow up with
              availability and pricing for your team.
            </p>
          </div>
          <div className="mt-10">
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-200 py-8 dark:border-zinc-800">
        <p className="text-center text-xs text-zinc-500 dark:text-zinc-500">
          © {new Date().getFullYear()} BK GROUP. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
