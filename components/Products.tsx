export function Products() {
  return (
    <section id="products" aria-labelledby="products-heading" className="scroll-mt-32 pt-20">
      <p className="section-kicker">Our Product Segment</p>
      <h3 id="products-heading" className="gradient-heading mt-6 text-4xl font-semibold leading-[1.06] tracking-[-0.045em] sm:text-5xl">
        Products to connect with customers and organise your work.
      </h3>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <article className="lift flex flex-col rounded-2xl border border-line bg-white p-7 sm:p-9">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-green">WapNotifier</p>
          <h4 className="mt-5 text-2xl font-semibold">
            <a href="https://www.wapnotifier.com" target="_blank" rel="noopener noreferrer" className="rounded-sm transition hover:text-green focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green">
              WhatsApp API Service <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </h4>
          <p className="mt-4 text-sm leading-7 text-muted">
            Send bulk WhatsApp messages to your customers through our WhatsApp API service.
          </p>
          <a href="https://www.wapnotifier.com" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex w-fit items-center gap-3 rounded-lg bg-green px-6 py-3.5 text-sm font-bold text-white transition hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green">
            Explore WapNotifier <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </article>

        <article className="lift flex flex-col rounded-2xl border border-line bg-white p-7 sm:p-9">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-green">Try the demo</p>
          <h4 className="mt-5 text-2xl font-semibold">
            <a href="https://task.cunnectit.com" target="_blank" rel="noopener noreferrer" className="rounded-sm transition hover:text-green focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green">
              Task Manager App <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </h4>
          <p className="mt-4 text-sm leading-7 text-muted">
            Explore our Task Manager App. Sign in with the test credentials below to try it.
          </p>
          <dl className="mt-6 space-y-3 rounded-xl border border-line bg-cream p-5 text-sm">
            <div className="flex flex-wrap gap-x-3 gap-y-1">
              <dt className="font-semibold">User ID</dt>
              <dd className="break-all font-mono text-muted">test@cunnectit.com</dd>
            </div>
            <div className="flex flex-wrap gap-x-3 gap-y-1">
              <dt className="font-semibold">Password</dt>
              <dd className="font-mono text-muted">Test@123</dd>
            </div>
          </dl>
          <a href="https://task.cunnectit.com" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex w-fit items-center gap-3 rounded-lg bg-green px-6 py-3.5 text-sm font-bold text-white transition hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green">
            Open Task Manager <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </article>
      </div>
    </section>
  );
}
