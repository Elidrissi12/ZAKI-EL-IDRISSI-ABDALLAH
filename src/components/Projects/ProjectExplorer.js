import { useI18n } from "../../i18n";
import React, { useState } from "react";
import { FiArrowUpRight, FiGithub, FiLayers } from "react-icons/fi";
import { ProjectList } from "../../data/ProjectData";

export default function ProjectExplorer() {
  const { tr } = useI18n();
  const [index, setIndex] = useState(0);
  const p = ProjectList[index];
  return <section id="projects" className="wrap block"><h2>{tr("Projets sélectionnés")}</h2>
    <div className="explorer"><div className="project-list" aria-label={tr("Choisir un projet")}>{ProjectList.map((item,i)=>
      <button type="button" key={item.title} aria-pressed={index===i} aria-controls="project-preview" onClick={()=>setIndex(i)}>{tr(item.title)}<span aria-hidden="true">↗</span></button>
    )}</div>
    <article id="project-preview" className="preview" aria-live="polite">
      {p.img ? <div className="project-screen"><img src={p.img} alt={tr("Interface de ")+tr(p.title)}/></div> :
        <div className="architecture"><FiLayers aria-hidden="true"/><div>{p.tech_stack.map(t=><span key={t}>{t}</span>)}</div></div>}
      <div className="preview-copy"><small>{tr(p.category || p.tech_stack.join(" · "))}</small><h3>{tr(p.title)}</h3><p>{tr(p.description)}</p>
      <div className="actions">{p.demo_url && <a href={p.demo_url}>{tr("Voir la démo")} <FiArrowUpRight/></a>}<a href={p.github_url}><FiGithub/>{tr(p.source_label || "Code source")}</a>{p.related_sources?.map(s=><a key={s.url} href={s.url}>{tr(s.label)} ↗</a>)}</div></div>
    </article></div></section>;
}
