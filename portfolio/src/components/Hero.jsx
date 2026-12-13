import { FiGithub, FiLinkedin, FiDownload } from "react-icons/fi";

export default function Hero({ profile, stats }) {
  return (
    <section id="top" className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1fr_auto] md:py-24">
      <div>
        {profile.status && (
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-600/30 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            {profile.status}
          </p>
        )}
        <p className="mb-3 font-mono text-sm text-accent dark:text-accent-dark">{profile.title}</p>
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">{profile.name}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed">{profile.headline}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="rounded-md bg-accent px-5 py-2.5 font-medium text-white hover:bg-emerald-700 dark:bg-accent-dark dark:text-slate-950 dark:hover:bg-emerald-300">
            View projects
          </a>
          <a href="#contact" className="rounded-md border border-slate-300 px-5 py-2.5 font-medium hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800">
            Get in touch
          </a>
          {profile.resume && (
            <a href={profile.resume} className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-5 py-2.5 font-medium hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800">
              <FiDownload aria-hidden="true" /> Resume
            </a>
          )}
        </div>

        <div className="mt-6 flex gap-4">
          <a href={profile.github} aria-label="GitHub profile" className="hover:text-accent dark:hover:text-accent-dark"><FiGithub size={22} /></a>
          <a href={profile.linkedin} aria-label="LinkedIn profile" className="hover:text-accent dark:hover:text-accent-dark"><FiLinkedin size={22} /></a>
        </div>

        <dl className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-2xl font-bold text-slate-900 dark:text-white">{s.value}</dd>
              <p className="mt-1 text-xs leading-snug">{s.label}</p>
            </div>
          ))}
        </dl>
      </div>

      <img
        src={profile.photo}
        alt={`Portrait of ${profile.name}`}
        width="240"
        height="288"
        className="mx-auto h-72 w-60 rounded-2xl object-cover shadow-lg ring-1 ring-slate-200 md:h-80 md:w-64 dark:ring-slate-800"
      />
    </section>
  );
}
