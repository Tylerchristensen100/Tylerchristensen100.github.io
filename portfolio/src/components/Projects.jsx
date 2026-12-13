import { FiExternalLink, FiGithub, FiLayers } from "react-icons/fi";

function ProjectLinks({ links }) {
  const cls = "inline-flex items-center gap-1.5 text-sm font-medium hover:text-accent dark:hover:text-accent-dark";
  return (
    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
      {links.live && (
        <a className={cls} href={links.live} target="_blank" rel="noreferrer">
          <FiExternalLink aria-hidden="true" /> Live
        </a>
      )}
      {links.code && (
        <a className={cls} href={links.code} target="_blank" rel="noreferrer">
          <FiGithub aria-hidden="true" /> Code
        </a>
      )}
      {links.architecture && (
        <a className={cls} href={links.architecture} target="_blank" rel="noreferrer">
          <FiLayers aria-hidden="true" /> Architecture
        </a>
      )}
    </div>
  );
}

function Tags({ tags }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {tags.map((t) => (
        <li key={t} className="rounded-full bg-slate-100 px-2.5 py-1 font-mono text-xs dark:bg-slate-800">
          {t}
        </li>
      ))}
    </ul>
  );
}

export default function Projects({ featured, more }) {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-16">
      <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Projects</h2>
      <p className="mt-2 max-w-2xl">Each one links to its code and an architecture write-up covering components, data flow and design decisions.</p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {featured.map((p) => (
          <article key={p.title} className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
            {p.image && (
              <img src={p.image} alt={`Screenshot of ${p.title}`} loading="lazy" className="h-44 w-full border-b border-slate-200 object-cover object-top dark:border-slate-800" />
            )}
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{p.title}</h3>
              <p className="mt-2 flex-1 leading-relaxed">{p.blurb}</p>
              <Tags tags={p.tags} />
              <ProjectLinks links={p.links} />
              {p.note && <p className="mt-4 text-sm italic">{p.note}</p>}
            </div>
          </article>
        ))}
      </div>

      <h3 className="mt-16 text-xl font-semibold text-slate-900 dark:text-white">More work</h3>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {more.map((p) => (
          <article key={p.title} className="rounded-lg border border-slate-200 p-5 dark:border-slate-800">
            <h4 className="font-semibold text-slate-900 dark:text-white">{p.title}</h4>
            <p className="mt-1 text-sm leading-relaxed">{p.blurb}</p>
            <Tags tags={p.tags} />
            <ProjectLinks links={p.links} />
          </article>
        ))}
      </div>
    </section>
  );
}
