import { useI18n } from "../i18n";
import React from "react";
import { FiArrowUpRight, FiDownload, FiCpu, FiDatabase, FiCloud, FiCode, FiLayers } from "react-icons/fi";
import ProjectExplorer from "../components/Projects/ProjectExplorer";
import Orbital from "../components/Orbital";
import { experiences, skills } from "../data/Profile";
import Certification from "../components/Certification/Certification";

const sections = [
  ["accueil", "Accueil"], ["experience", "Expérience"], ["projects", "Projets"],
  ["competences", "Compétences"], ["certification", "Certificats"], ["contact", "Contact"]
];

function Badges({ items }) {
  const { tr } = useI18n();
  return <ul className="badges">{items.map(item => <li key={item}>{tr(item)}</li>)}</ul>;
}

export default function Home() {
  const { tr, lang, toggle } = useI18n();
  return <>
    <a className="skip" href="#accueil">{tr("Aller au contenu")}</a>
    <header className="mast"><div className="bar wrap">
      <a className="brand" href="#accueil" aria-label={tr("Retour à l’accueil")}>az<span>.</span></a>
      <nav aria-label={tr("Navigation principale")}>{sections.map(([id, title]) =>
        <a key={id} href={'#' + id}>{tr(title)}</a>
      )}</nav>
      <button type="button" className="lang-switch" onClick={toggle} lang={lang === "fr" ? "en" : "fr"} aria-label={lang === "fr" ? "Switch to English" : "Afficher en français"}>{lang === "fr" ? "EN" : "FR"}</button>
    </div></header>
    <main>
      <section id="accueil" className="intro wrap">
        <div className="copy">
          <p className="role"><i/> {tr("Ingénieur d'État · Développeur Full Stack")}</p>
          <h1><small>ZAKI EL IDRISSI</small>Abdallah<span>.</span></h1>
          <p className="lead">{tr("Ingénieur en informatique et réseaux, option MIAGE à l’EMSI Marrakech (promotion 2026), je suis spécialisé en Java/Spring Boot, .NET, React/Next.js et Angular. Mon parcours associe architecture SaaS et IA générative.")}</p>
          <p>{tr("Je recherche mon premier poste de développeur Full Stack.")}</p>
          <div className="actions"><a className="primary" download href="/CV_Zaki_El_Idrissi_Abdallah_Developpeur_Full_Stack.pdf">{tr("Télécharger mon CV")} <FiDownload/></a><a href="#contact">{tr("Me contacter")} <FiArrowUpRight/></a></div>
        </div>
        <div className="orbit-stage"><Orbital/><div className="identity"><img src="/images/zak.png" alt={tr("Portrait d’Abdallah")}/><span>EMSI Marrakech<br/><small>{tr("Promotion 2026")}</small></span></div></div>
      </section>
      <section id="experience" className="wrap block">
        <h2>{tr("Expérience")}</h2>
        <div className="career-grid">{experiences.map(job =>
          <article className="career-card" key={job.company}>
            <header className="career-header">
              <span className="career-year">{job.year}</span>
              <img src={job.logo} alt="" loading="lazy"/>
            </header>
            <div className="career-story">
              <p className="career-role">{tr(job.role)}</p>
              <h3>{job.company}</h3>
              <p className="career-summary">{tr(job.summary)}</p>
              <Badges items={job.stack}/>
            </div>
            <ul className="career-tasks">{job.tasks.map(task => <li key={task}>{tr(task)}</li>)}</ul>
          </article>
        )}</div>
      </section>
      <ProjectExplorer/>
      <section id="competences" className="wrap block"><h2>{tr("Compétences")}</h2><div className="skill-board">{Object.entries(skills).map(([group, items]) => {
        const Icon = { Backend: FiLayers, Frontend: FiCode, "Bases de données": FiDatabase, "Cloud & DevOps": FiCloud, IA: FiCpu }[group];
        return <article className="skill-tile" key={group}><Icon aria-hidden="true"/><h3>{tr(group)}</h3><Badges items={items}/></article>;
      })}</div></section>
      <Certification/>
    </main>
    <footer id="contact"><div className="wrap"><h2>{tr("Travaillons")}<br/><em>{tr("ensemble.")}</em></h2><p className="lead">{tr("Je recherche un poste de Développeur Full Stack (Java/Spring, .NET, React/Next.js, Angular).")}</p><div className="actions">
      <a className="primary" href="mailto:zakielidrissiabdallah@gmail.com">{tr("M’écrire")} <FiArrowUpRight/></a>
      <a href="https://github.com/Elidrissi12">GitHub ↗</a><a href="https://www.linkedin.com/in/abdallah-zaki-el-idrissi-23484121b/">LinkedIn ↗</a>
    </div></div></footer>
  </>;
}
