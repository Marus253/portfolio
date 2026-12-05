import { Link } from "react-router-dom";
import CreateTogether from "../components/CreateTogether";
import PageHeader, { Container } from "../components/PageHeader";
import PageTransition from "../components/PageTransition";
import SectionHeader, { Em } from "../components/SectionHeader";
import { education, experience, intro, profile, skills } from "../data/profile";
import { projects, statusLabel } from "../data/projects";
import { useTitle } from "../lib/scroll";

export default function About() {
  useTitle("À propos", "Parcours, méthode de travail et compétences de Warren Musau, développeur backend à Kinshasa.");
  return (
    <PageTransition>
      <main id="contenu">
        <PageHeader title="À propos" sub={`${profile.title} · ${profile.city}`} />
        <section className="pb-20 md:pb-28">
          <Container>
            <h2 className="font-display text-balance text-4xl sm:text-6xl">{profile.firstName} pense qu'un logiciel <Em>doit d'abord servir un vrai besoin.</Em></h2>
            <div className="mt-8 grid max-w-4xl gap-5 text-base leading-relaxed text-text-primary/80 md:grid-cols-2">{intro.map((text) => <p key={text}>{text}</p>)}</div>
          </Container>
        </section>
        <section className="border-t border-stroke py-16 md:py-24">
          <Container>
            <SectionHeader eyebrow="Compétences" title={<>Ce que je maîtrise, <Em>ce que j'explore</Em></>} />
            <div className="grid gap-3 md:grid-cols-3">{skills.map((group) => <div key={group.domain} className="rounded-2xl border border-stroke p-6"><h3 className="text-xs font-medium uppercase tracking-wide text-muted">{group.domain}</h3><ul className="mt-4 space-y-2.5">{group.items.map((skill) => <li key={skill.name} className="text-sm text-text-primary/85">{skill.name}</li>)}</ul></div>)}</div>
          </Container>
        </section>
        <section className="py-16 md:py-24">
          <Container className="grid gap-12 md:grid-cols-2">
            <div><SectionHeader eyebrow="Parcours" title={<>Expérience <Em>& formation</Em></>} /><ul className="border-t border-stroke">{experience.map((item) => <li key={item.org} className="border-b border-stroke py-6"><p className="font-display text-2xl">{item.role}</p><p className="mt-1 text-sm text-muted">{item.org} · {item.period}</p><ul className="mt-4 space-y-2 text-sm text-muted">{item.points.map((point) => <li key={point}>— {point}</li>)}</ul></li>)}</ul><ul className="mt-8 border-t border-stroke">{education.map((item) => <li key={item.title} className="border-b border-stroke py-5"><p className="text-sm font-medium">{item.title}</p><p className="mt-1 text-sm text-muted">{item.place} · {item.period}</p></li>)}</ul></div>
            <div><SectionHeader eyebrow="Projets" title={<>Réalisations <Em>sélectionnées</Em></>} /><ul className="border-t border-stroke">{projects.map((project) => <li key={project.slug} className="border-b border-stroke"><Link to={`/projets/${project.slug}`} className="flex items-center justify-between gap-4 py-5 text-sm"><span><span className="font-medium">{project.title}</span><span className="block text-muted">{project.tagline}</span></span><span className="shrink-0 text-xs text-muted">{statusLabel[project.status]}</span></Link></li>)}</ul></div>
          </Container>
        </section>
        <CreateTogether />
      </main>
    </PageTransition>
  );
}
