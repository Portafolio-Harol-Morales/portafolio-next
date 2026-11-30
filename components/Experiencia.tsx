const experiences = [
  {
    role: "Ejecutivo Analista Programador",
    company: "Televicentro",
    period: "2025 - Presente",
    type: "Tiempo Completo",
    description:
      "Administración de bases de datos SQL Server, mantenimiento y mejoras a APIs desarrolladas en C# y Visual Basic, así como soporte y actualización de aplicaciones web para asegurar el correcto funcionamiento de los sistemas internos.",
    tags: ["SQL Server", "C#", "Visual Basic", "APIs"],
  },
  {
    role: "Practicante Profesional",
    company: "Ideaworks International",
    period: "2024",
    type: "Práctica",
    description:
      "Desarrollé un sistema de gestión de registros para USAID utilizando React, TypeScript y Firebase. Además, diseñé e implementé la plataforma web corporativa de la empresa utilizando WordPress.",
    tags: ["React", "TypeScript", "Firebase", "WordPress"],
  },
  {
    role: "Operador de Máster",
    company: "CORPOCENTRO",
    period: "2021 - 2025",
    type: "Tiempo Completo",
    description:
      "Encargado de la supervisión y emisión de contenido televisivo. Manejo de equipos técnicos, monitoreo de señales y coordinación de transmisiones en vivo, garantizando la continuidad de la programación.",
    tags: ["Broadcasting", "Transmisión en Vivo", "Equipos Técnicos"],
  },
  {
    role: "Desarrollador Freelance",
    company: "Proyectos Independientes",
    period: "2022 - Presente",
    type: "Freelance",
    description:
      "Creación de landing pages, paneles administrativos y sistemas interactivos usando tecnologías como React, Node.js, Firebase, Tailwind CSS. Trabajo directo con clientes desde la planificación hasta la entrega del proyecto.",
    tags: ["React", "Node.js", "Firebase", "Tailwind CSS"],
  },
];

export function Experiencia() {
  return (
    <section id="experiencia" className="portfolio-section" aria-labelledby="experiencia-titulo">
      <div className="container">
        <div className="section-heading">
          <h2 id="experiencia-titulo" className="section-title">Experiencia</h2>
          <p>Mi trayectoria en desarrollo de software y medios.</p>
        </div>
        <ol className="divide-y border-y">
          {experiences.map(({ role, company, period, type, description, tags }) => (
            <li key={company} className="grid gap-4 py-7 md:grid-cols-[13rem_1fr] md:gap-8">
              <div className="space-y-1">
                <p className="font-mono text-sm text-primary">{period}</p>
                <p className="text-sm text-muted-foreground">{type}</p>
              </div>
              <div className="space-y-3">
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight">{role}</h3>
                  <p className="font-medium text-muted-foreground">{company}</p>
                </div>
                <p className="max-w-3xl leading-relaxed text-muted-foreground">{description}</p>
                <ul className="flex flex-wrap gap-2" aria-label="Tecnologías y áreas">
                  {tags.map((tag) => (
                    <li key={tag} className="rounded-full border px-3 py-1 text-sm">{tag}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
