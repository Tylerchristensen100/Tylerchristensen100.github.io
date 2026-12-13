export default function Skills({ groups }) {
  return (
    <section id="skills" className="border-y border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40">
      <div className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Skills</h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((g) => (
            <div key={g.name}>
              <h3 className="font-mono text-sm uppercase tracking-wider text-accent dark:text-accent-dark">{g.name}</h3>
              <ul className="mt-3 space-y-1.5">
                {g.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
