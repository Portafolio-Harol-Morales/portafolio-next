"use client";

import { useState } from "react";
import { Code2, Database, Layers3, PanelsTopLeft, Server, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const skillCategories: { title: string; icon: LucideIcon; skills: { name: string; level?: number }[] }[] = [
  {
    title: "Frontend",
    icon: PanelsTopLeft,
    skills: [
      { name: "HTML/CSS", level: 90 },
      { name: "React", level: 90 },
      { name: "Next.js", level: 90 },
      { name: "Ionic Framework", level: 85 },
      { name: "Angular", level: 70 },
      { name: "React Native", level: 70 },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    skills: [
      { name: "Express", level: 95 },
      { name: "Firebase", level: 90 },
      { name: "Node.js", level: 80 },
      { name: "NestJS", level: 80 },
      { name: "Supabase", level: 70 },
      { name: "Azure", level: 65 },
      { name: ".NET", level: 50 },
    ],
  },
  {
    title: "Bases de datos",
    icon: Database,
    skills: [
      { name: "PostgreSQL", level: 75 },
      { name: "MySQL", level: 75 },
      { name: "MongoDB", level: 70 },
    ],
  },
  {
    title: "Lenguajes",
    icon: Code2,
    skills: [
      { name: "JavaScript", level: 85 },
      { name: "TypeScript", level: 80 },
      { name: "C#", level: 75 },
      { name: "Visual Basic", level: 75 },
      { name: "Java", level: 65 },
      { name: "C++", level: 50 },
      { name: "PHP", level: 50 },
    ],
  },
  {
    title: "Utilidades",
    icon: Layers3,
    skills: [
      { name: "Bootstrap", level: 95 },
      { name: "Ant Design", level: 90 },
      { name: "Tailwind CSS", level: 85 },
      { name: "DevExpress", level: 40 },
    ],
  },
  {
    title: "Herramientas",
    icon: Wrench,
    skills: [
      { name: "VS Code", level: 90 },
      { name: "Git", level: 85 },
      { name: "Figma", level: 70 },
      { name: "Docker", level: 60 },
      { name: "Claude Code" },
      { name: "Codex" },
    ],
  },
];

export function Skills() {
  const [selected, setSelected] = useState(0);
  const category = skillCategories[selected];

  return (
    <section id="habilidades" className="portfolio-section skills-section" aria-labelledby="habilidades-titulo">
      <div className="container">
        <div className="section-heading">
          <h2 id="habilidades-titulo" className="section-title">Habilidades</h2>
          <p>Explora las tecnologías por área y consulta mi nivel en cada una.</p>
        </div>
        <div className="skills-explorer">
          <div className="skills-categories" role="group" aria-label="Áreas de habilidades">
            {skillCategories.map(({ title, icon: Icon, skills }, index) => (
              <button
                key={title}
                type="button"
                className="skills-category"
                aria-pressed={selected === index}
                aria-controls="habilidades-panel"
                onClick={() => setSelected(index)}
              >
                <Icon size={18} aria-hidden="true" />
                <span>{title}</span>
                <small aria-label={`${skills.length} tecnologías`}>{skills.length}</small>
              </button>
            ))}
          </div>
          <div id="habilidades-panel" className="skills-panel" aria-labelledby="habilidades-area" role="region">
            <div className="skills-panel-heading">
              <h3 id="habilidades-area" aria-live="polite">{category.title}</h3>
              <span>Nivel estimado</span>
            </div>
            <ul className="skill-list" key={category.title}>
              {category.skills.map(({ name, level }) => (
                <li key={name} className="skill-item">
                  <span className="skill-name">{name}</span>
                  {level === undefined ? (
                    <span className="col-span-2 text-right text-sm text-muted-foreground">Sin nivel indicado</span>
                  ) : (
                    <>
                      <meter className="skill-meter" aria-label={`Nivel de ${name}`} min={0} max={100} value={level} />
                      <span className="skill-value" aria-hidden="true">{level}%</span>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
