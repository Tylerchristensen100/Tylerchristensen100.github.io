import Header from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import About from "./components/About";
import Contact from "./components/Contact";
import { profile, stats, featured, more, skillGroups, experience, education } from "./data";

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-slate-900"
      >
        Skip to content
      </a>
      <Header name={profile.name} />
      <main id="main">
        <Hero profile={profile} stats={stats} />
        <Projects featured={featured} more={more} />
        <Skills groups={skillGroups} />
        <About profile={profile} experience={experience} education={education} />
        <Contact profile={profile} />
      </main>
      <footer className="border-t border-slate-200 py-8 text-center text-sm dark:border-slate-800">
        © {new Date().getFullYear()} {profile.name}. Built with React, Vite and Tailwind CSS.
      </footer>
    </>
  );
}
