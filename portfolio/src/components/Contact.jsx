import { FiMail, FiGithub, FiLinkedin, FiMapPin } from "react-icons/fi";

export default function Contact({ profile }) {
  const row = "flex items-center gap-3 hover:text-accent dark:hover:text-accent-dark";
  return (
    <section id="contact" className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40">
      <div className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Contact</h2>
        <p className="mt-2 max-w-xl">Interested in working together or want to talk about any of these projects? Email is the fastest way to reach me.</p>
        <ul className="mt-8 space-y-3 text-lg">
          <li>
            <a className={row} href={`mailto:${profile.email}`}>
              <FiMail aria-hidden="true" /> {profile.email}
            </a>
          </li>
          <li>
            <a className={row} href={profile.linkedin} target="_blank" rel="noreferrer">
              <FiLinkedin aria-hidden="true" /> LinkedIn
            </a>
          </li>
          <li>
            <a className={row} href={profile.github} target="_blank" rel="noreferrer">
              <FiGithub aria-hidden="true" /> GitHub
            </a>
          </li>
          <li className="flex items-center gap-3">
            <FiMapPin aria-hidden="true" /> {profile.location}
          </li>
        </ul>
      </div>
    </section>
  );
}
