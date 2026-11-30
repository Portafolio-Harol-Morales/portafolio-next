"use client";

import { useState } from "react";
import Link from "next/link";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "./ui/button";

const navItems = [
  { href: "#proyectos", label: "Proyectos" },
  { href: "#habilidades", label: "Habilidades" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#contacto", label: "Contacto" },
];

export function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <header className="site-header">
      <div className="container flex min-h-18 items-center justify-between gap-3">
        <Link href="/" className="brand" aria-label="Harol Morales, inicio" onClick={() => setOpenMenu(false)}>
          <span className="brand-mark" aria-hidden="true">HM</span>
          <span className="hidden sm:inline">Harol Morales</span>
        </Link>
        <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-6">
          {navItems.map(({ href, label }) => <a className="nav-link" key={href} href={href}>{label}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="rounded-full" aria-label="Cambiar tema"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
            <Sun className="hidden dark:block" />
            <Moon className="dark:hidden" />
          </Button>
          <Button asChild variant="outline" className="rounded-full">
            <a href="/curriculum-harol-morales.pdf" download aria-label="Descargar CV"><Download /> CV</a>
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full lg:hidden"
            aria-label={openMenu ? "Cerrar menú" : "Abrir menú"} aria-expanded={openMenu}
            aria-controls="menu-movil" onClick={() => setOpenMenu(!openMenu)}>
            {openMenu ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      <nav id="menu-movil" aria-label="Navegación móvil" hidden={!openMenu} className="border-t lg:hidden">
        <div className="container grid py-3">
          {navItems.map(({ href, label }) => (
            <a key={href} href={href} className="nav-link py-3" onClick={() => setOpenMenu(false)}>{label}</a>
          ))}
        </div>
      </nav>
    </header>
  );
}
