import { Mail } from "lucide-react";
import Link from "next/link";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/brand-icons";
import { Button } from "./ui/button";

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container flex flex-wrap items-center justify-between gap-5 py-7">
        <Link className="brand" href="/">
          <span className="brand-mark" aria-hidden="true">HM</span>
          <span>Harol Morales</span>
        </Link>
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="icon" className="rounded-full">
            <a href="https://github.com/HaroruDa3" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GitHubIcon /></a>
          </Button>
          <Button asChild variant="ghost" size="icon" className="rounded-full">
            <a href="https://www.linkedin.com/in/harol-morales-762b17114" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
          </Button>
          <Button asChild variant="ghost" size="icon" className="rounded-full">
            <a href="mailto:harol.kock34@gmail.com" aria-label="Correo electrónico"><Mail /></a>
          </Button>
        </div>
      </div>
    </footer>
  );
}
