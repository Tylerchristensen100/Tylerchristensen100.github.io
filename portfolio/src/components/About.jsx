export default function About({ profile, experience, education }) {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-16">
      <h2 className="text-3xl font-bold text-slate-900 dark:text-white">About</h2>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed">{profile.summary}</p>

      {experience.length > 0 && (
        <>
          <h3 className="mt-12 text-xl font-semibold text-slate-900 dark:text-white">Experience</h3>
          <ol className="mt-4 space-y-8 border-l border-slate-200 pl-6 dark:border-slate-800">
            {experience.map((e) => (
              <li key={`${e.org}-${e.role}`}>
                <p className="font-semibold text-slate-900 dark:text-white">
                  {e.role} · {e.org}
                </p>
                <p className="font-mono text-xs">{e.dates}</p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {e.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </>
      )}

      <h3 className="mt-12 text-xl font-semibold text-slate-900 dark:text-white">Education</h3>
      <ul className="mt-3">
        {education.map((e) => (
          <li key={e.school}>
            <span className="font-medium text-slate-900 dark:text-white">{e.school}</span>: {e.detail}
          </li>
        ))}
      </ul>
    </section>
  );
}
