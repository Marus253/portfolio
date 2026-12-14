import { profile } from "../data/profile";
import { projects, statusLabel } from "../data/projects";
import { useTitle } from "../lib/scroll";

export default function Index() {
  useTitle(undefined, profile.pitch);
  return (
    <main id="contenu" className="mx-auto max-w-4xl px-6 py-8 sm:py-12">
      <header className="flex items-center justify-between gap-6 border-b border-stroke pb-5">
        <a href="#accueil" className="flex items-center gap-3 font-medium">
          <span className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full bg-[#f5f2e8]">
            <img src={profile.persona} alt="" width={44} height={44} className="h-full w-full object-contain" />
          </span>
          {profile.fullName}
        </a>
        <nav aria-label="Navigation principale" className="flex gap-5 text-sm text-muted">
          <a className="hover:text-text-primary" href="#projets">Projets</a>
          <a className="hover:text-text-primary" href="#contact">Contact</a>
        </nav>
      </header>

      <section id="accueil" className="flex flex-col-reverse items-start gap-8 py-16 sm:flex-row sm:items-center sm:justify-between sm:py-28">
        <div>
          <p className="text-sm text-muted">{profile.title} · {profile.city}</p>
          <h1 className="mt-4 font-display text-4xl leading-tight sm:text-6xl">{profile.headline}</h1>
          <p className="mt-6 max-w-2xl leading-relaxed text-muted">{profile.pitch}</p>
          <a className="mt-7 inline-block rounded-md bg-text-primary px-4 py-2 text-sm font-medium text-bg hover:opacity-85" href={`mailto:${profile.email}`}>
            Me contacter
          </a>
        </div>
        <div className="grid h-40 w-40 shrink-0 place-items-center overflow-hidden rounded-full bg-[#f5f2e8] sm:h-52 sm:w-52">
          <img src={profile.persona} alt={`Illustration de ${profile.fullName}`} width={208} height={208} className="h-full w-full object-contain" />
        </div>
      </section>

      <section id="projets" aria-labelledby="titre-projets">
        <h2 id="titre-projets" className="border-b border-stroke pb-3 font-display text-2xl">Projets</h2>
        <ul className="divide-y divide-stroke">
          {projects.map((project) => (
            <li key={project.slug} className="py-6">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="text-lg font-semibold">{project.title}</h3>
                {project.repositoryUrl && (
                  <a className="text-sm text-muted underline underline-offset-4 hover:text-text-primary" href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">
                    Dépôt GitHub
                  </a>
                )}
              </div>
              <p className="mt-1 text-sm text-muted">{project.tagline}</p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed">{project.business}</p>
              <p className="mt-3 text-xs text-muted">{statusLabel[project.status]} · {project.stack.join(" · ")}</p>
            </li>
          ))}
        </ul>
      </section>

      <footer id="contact" className="mt-10 border-t border-stroke py-8">
        <h2 className="font-display text-2xl">Contact</h2>
        <a className="mt-3 inline-block text-sm underline underline-offset-4" href={`mailto:${profile.email}`}>{profile.email}</a>
        <p className="mt-4 text-xs text-muted">{profile.fullName} · {profile.city}</p>
      </footer>
    </main>
  );
}
