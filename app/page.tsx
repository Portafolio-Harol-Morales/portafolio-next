import Image from "next/image";
import { ChevronDown, ChevronRight, Download, FileCode2, Folder, FolderOpen, MapPin } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Proyectos } from "@/components/Proyectos";
import { Skills } from "@/components/Skills";
import { Footer } from "@/components/Footer";
import { Experiencia } from "@/components/Experiencia";
import { Contactame } from "@/components/Contactame";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Navbar />
      <main id="contenido">
        <section className="portfolio-hero container" aria-labelledby="portada-titulo">
          <div className="hero-copy">
            <p className="section-label"><span aria-hidden="true" /> Analista de sistemas y desarrollador de software</p>
            <h1 id="portada-titulo">Harol<br />Morales<span>.</span></h1>
            <p className="hero-description">
              Desarrollo aplicaciones web, sistemas empresariales y aplicaciones móviles híbridas.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full px-6">
                <a href="#proyectos">Ver proyectos</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full px-5">
                <a href="/curriculum-harol-morales.pdf" download>
                  <Download aria-hidden="true" /> Descargar CV
                </a>
              </Button>
            </div>
          </div>
          <figure className="hero-figure">
            <div className="hero-image">
              <Image src="/hero-workstation.webp" alt="Estación de trabajo iluminada en azul" fill sizes="(min-width: 1024px) 400px, (min-width: 768px) 40vw, 80vw" preload />
              <div className="hero-editor" aria-label="Editor de código de ejemplo" role="group">
                <div className="hero-editor-sidebar" aria-hidden="true">
                  <div className="hero-editor-heading">Explorador</div>
                  <div className="hero-editor-entry"><ChevronDown /><FolderOpen /> src</div>
                  <div className="hero-editor-entry hero-editor-entry-nested"><ChevronRight /><Folder /> api</div>
                  <div className="hero-editor-entry hero-editor-entry-nested hero-editor-entry-active"><FileCode2 /> stack.ts</div>
                </div>
                <div className="hero-editor-main">
                  <div className="hero-editor-tabbar">
                    <span className="hero-editor-tab"><FileCode2 aria-hidden="true" /> stack.ts</span>
                  </div>
                  <pre aria-label="Ejemplo de código TypeScript"><code>
                    <span className="hero-editor-line" data-line="1"><span className="hero-code-keyword">export const</span>{" stack = ["}</span>{"\n"}
                    <span className="hero-editor-line" data-line="2">{"  "}<span className="hero-code-string">{"\"Node.js\""}</span>{","}</span>{"\n"}
                    <span className="hero-editor-line" data-line="3">{"  "}<span className="hero-code-string">{"\"NestJS\""}</span>{","}</span>{"\n"}
                    <span className="hero-editor-line" data-line="4">{"  "}<span className="hero-code-string">{"\"PostgreSQL\""}</span>{","}</span>{"\n"}
                    <span className="hero-editor-line" data-line="5">{"];"}</span>
                  </code></pre>
                </div>
              </div>
            </div>
            <figcaption>
              <span><MapPin size={16} aria-hidden="true" /> Tegucigalpa, Honduras</span>
              <a href="#contacto">Contacto</a>
            </figcaption>
          </figure>
        </section>

        <Proyectos />
        <Skills />
        <Experiencia />

        <section id="sobre-mi" className="portfolio-section about-section" aria-labelledby="sobre-mi-titulo">
          <div className="container grid gap-8 lg:grid-cols-[1fr_1.3fr]">
            <h2 id="sobre-mi-titulo" className="section-title">Sobre mí</h2>
            <div className="space-y-6">
              <p className="text-lg leading-relaxed text-muted-foreground">
                Trabajo desde la interfaz hasta los datos. Me interesa que las aplicaciones sean fáciles de usar, que el código se pueda mantener y que las decisiones técnicas respondan a lo que el proyecto necesita.
              </p>
              <dl className="profile-details">
                <div><dt>Formación</dt><dd>CEUTEC · Tecnólogo en Desarrollo de Aplicaciones Web</dd></div>
                <div><dt>Disponibilidad</dt><dd>Freelance o tiempo completo</dd></div>
              </dl>
            </div>
          </div>
        </section>

        <Contactame />
      </main>
      <Footer />
    </>
  );
}
