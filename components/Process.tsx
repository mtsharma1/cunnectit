import Image from "next/image";

const steps = [
  {
    number: "01",
    title: "Discover",
    text: "Map the process, people, information, bottlenecks, priorities, and measurable outcomes.",
    output: "Requirements map · Success measures",
  },
  {
    number: "02",
    title: "Design",
    text: "Shape the user journey, data model, architecture, and practical delivery roadmap.",
    output: "Solution design · Delivery plan",
  },
  {
    number: "03",
    title: "Build",
    text: "Deliver focused working releases so real progress can be reviewed and guided early.",
    output: "Working software · Quality checks",
  },
  {
    number: "04",
    title: "Improve",
    text: "Support launch, learn from usage, and evolve the system with the changing operation.",
    output: "Adoption · Continuous improvement",
  },
];

export function Process() {
  return (
    <section id="approach" className="bg-night py-16 text-white sm:py-20">
      <div className="container-shell">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="section-kicker !text-lime">Delivery approach</p>
            <h2 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-[3.5rem]">
              Clear steps.
              <span className="block text-white/75">Visible progress.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-7 text-white/70 sm:text-lg">
              From understanding your workflow to launch and ongoing improvement,
              every stage has a clear purpose and a practical outcome.
            </p>
          </div>
          <div className="relative aspect-[3/2] w-full max-w-[520px] overflow-hidden rounded-[24px] border border-white/10 lg:justify-self-end">
            <Image
              src="/images/application-team.webp"
              alt="A man and woman planning a software application together"
              fill
              sizes="(min-width: 1024px) 520px, (min-width: 640px) 520px, calc(100vw - 28px)"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-10 border-t border-white/15">
          {steps.map((step) => (
            <article
              key={step.number}
              className="group grid gap-5 border-b border-white/15 py-8 sm:grid-cols-[80px_0.6fr_1.1fr_0.7fr] sm:items-center"
            >
              <span className="font-mono text-xs text-lime">{step.number}</span>
              <h3 className="text-3xl font-semibold transition group-hover:text-lime">
                {step.title}
              </h3>
              <p className="max-w-xl text-sm leading-6 text-white/55">{step.text}</p>
              <p className="text-xs leading-5 text-white/60 sm:text-right">
                {step.output}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
