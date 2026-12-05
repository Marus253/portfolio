import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import CreateTogether from "../components/CreateTogether";
import Faq from "../components/Faq";
import Button from "../components/GradientButton";
import { Container } from "../components/PageHeader";
import PageTransition from "../components/PageTransition";
import ProjectCard from "../components/ProjectCard";
import SectionHeader, { Em } from "../components/SectionHeader";
import { profile } from "../data/profile";
import { featuredProjects, projects } from "../data/projects";
import { useTitle } from "../lib/scroll";

export default function Index() {
  useTitle(undefined, profile.pitch);
  return (
    <PageTransition>
      <main id="contenu">
        <section className="px-3 pt-16 md:px-4">
          <div className="relative min-h-[calc(100svh-5rem)] overflow-hidden rounded-3xl bg-accent text-bg md:min-h-[44rem]">
            <div className="pointer-events-none absolute bottom-0 left-1/2 h-[66%] -translate-x-1/2 md:left-[58%] md:h-[94%]">
              <motion.img initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, ease: "easeOut" }} src={profile.cutout} alt={`Portrait de ${profile.fullName}`} width={771} height={1201} className="h-full w-auto max-w-none select-none object-contain object-bottom" />
            </div>
            <div className="relative z-10 flex min-h-[inherit] flex-col justify-between px-5 pb-5 pt-10 md:px-10 md:pb-8 md:pt-12">
              <div className="max-w-[22rem]">
                <p className="text-sm font-semibold leading-snug">{profile.headline}</p>
                <p className="mt-3 text-sm leading-snug text-bg/70">{profile.title} · {profile.city}, sur place ou à distance.</p>
                <Link to="/contact" className="mt-6 inline-flex rounded-full bg-bg px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:bg-bg/85">Discuter d'un projet</Link>
              </div>
              <h1 className="font-display text-giant leading-[0.78] tracking-[-0.06em]"><span className="sr-only">{profile.fullName} — </span>{profile.firstName}</h1>
            </div>
          </div>
        </section>
        <section className="py-16 md:py-24">
          <Container>
            <SectionHeader eyebrow="Projets" title={<>Des problèmes réels, <Em>des choix assumés</Em></>} sub="Découvrez les projets, leurs choix techniques et leur état réel." />
            <div className="grid gap-x-6 gap-y-14 md:grid-cols-2">
              {featuredProjects.map((project, index) => <ProjectCard key={project.slug} p={project} className={index === 0 && featuredProjects.length % 2 === 1 ? "md:col-span-2" : ""} />)}
            </div>
            <div className="mt-12"><Button variant="outline" to="/projets" icon="arrow-right">Voir tous les projets ({projects.length})</Button></div>
          </Container>
        </section>
        <section className="border-t border-stroke py-16 md:py-24">
          <Container className="grid gap-8 md:grid-cols-2 md:items-end">
            <div><p className="eyebrow">À propos</p><h2 className="font-display mt-4 text-4xl md:text-6xl">Construire des outils utiles, <Em>avec soin.</Em></h2></div>
            <div><p className="max-w-xl text-sm leading-relaxed text-muted">{profile.pitch}</p><Link to="/a-propos" className="mt-6 inline-flex text-sm font-medium underline underline-offset-4">Mon parcours et mes compétences</Link></div>
          </Container>
        </section>
        <Faq />
        <CreateTogether />
      </main>
    </PageTransition>
  );
}
