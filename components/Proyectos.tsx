"use client";
import { LoaderCircle } from "lucide-react";
import { Badge } from "./ui/badge";
import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { getCollectionData } from "@/services/firebaseServices";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "./ui/dialog";

type Proyecto = {
  id: string;
  title: string;
  info: string;
  imgProjects: string[];
  logos: string[];
  tecnologias: string[];
};

export const Proyectos = () => {
  const [data, setData] = useState<Proyecto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [selectedProject, setSelectedProject] = useState<Proyecto | null>(null);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [isImgLoading, setIsImgLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const dataList = await getCollectionData<Omit<Proyecto, "id">>("InfoProyectos");
        const proyectos: Proyecto[] = dataList.map((item) => ({
          id: item.id,
          title: item.title ?? "",
          info: item.info ?? "",
          imgProjects: item.imgProjects ?? [],
          logos: item.logos ?? [],
          tecnologias: item.tecnologias ?? [],
        }));
        setData(proyectos);
        setLoading(false);
      } catch (error: unknown) {
        setError(error instanceof Error ? error : new Error("Error desconocido"));
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <section id="proyectos" className="portfolio-section container" aria-labelledby="proyectos-titulo">
      <div className="section-heading">
        <h2 id="proyectos-titulo" className="section-title">Proyectos destacados</h2>
        <p>Selección de aplicaciones y productos en los que he trabajado.</p>
      </div>
      {loading && (
        <p role="status" className="flex items-center gap-3 rounded-xl border bg-card p-5 text-muted-foreground">
          <LoaderCircle className="size-5 animate-spin text-primary" aria-hidden="true" />
          Cargando proyectos…
        </p>
      )}
      {!loading && (error || data.length === 0) && (
        <p role="status" className="rounded-xl border bg-card p-5 text-muted-foreground">
          {error ? "No se pudieron cargar los proyectos." : "Aún no hay proyectos publicados."}
        </p>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((project) => (
          <Card key={project.id} className="flex flex-col overflow-hidden rounded-2xl shadow-none">
            <div className="aspect-video bg-muted relative flex items-center justify-center">
              <img
                src={project.imgProjects[3] || project.imgProjects[0] || "/placeholder.svg"}
                alt={project.title}
                className="object-cover w-full h-full"
                loading="lazy"
              />
            </div>
            <CardHeader>
              <CardTitle>{project.title}</CardTitle>
              <CardDescription>
                <p className="line-clamp-4">{project.info.trim()}</p>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tecnologias.map((tecnologia, i) => (
                  <Badge key={i} variant="secondary">
                    {tecnologia}
                  </Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter className="mt-auto flex flex-wrap gap-2">
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  setCarouselIndex(0);
                  setSelectedProject(project);
                }}
              >
                Más información
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Modal usando Dialog de la carpeta ui */}
      <Dialog
        open={!!selectedProject}
        onOpenChange={() => setSelectedProject(null)}
      >
        <DialogContent
          className="max-w-lg max-h-[80vh] lg:h-[80vh] overflow-y-auto"
          style={{
            overflowY: "auto",
          }}
        >
          {selectedProject && (
            <>
              <DialogHeader>
                <DialogTitle className="mb-5">
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription>{selectedProject.info}</DialogDescription>
              </DialogHeader>
              {/* Carrusel de imágenes */}
              {selectedProject.imgProjects.length > 0 && (
                <div className="mb-4">
                  <div className="relative w-full flex items-center justify-center h-72">
                    {/* Botón anterior */}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute left-0 top-1/2 -translate-y-1/2 z-20"
                      onClick={() => {
                        setIsImgLoading(true);
                        setCarouselIndex((prev) =>
                          prev === 0
                            ? selectedProject.imgProjects.length - 1
                            : prev - 1
                        );
                      }}
                      disabled={selectedProject.imgProjects.length < 2}
                    >
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 19l-7-7 7-7"
                        />
                      </svg>
                    </Button>
                    {/* Spinner overlay */}
                    {isImgLoading && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/60 rounded z-10">
                        <LoaderCircle className="h-10 w-10 animate-spin text-primary" />
                      </div>
                    )}
                    {/* Imagen */}
                    <img
                      src={selectedProject.imgProjects[carouselIndex]}
                      alt={`Imagen ${carouselIndex + 1}`}
                      className="w-full h-72 object-contain rounded bg-black"
                      style={{ maxHeight: "18rem" }}
                      onLoad={() => setIsImgLoading(false)}
                      onError={() => setIsImgLoading(false)}
                    />
                    {/* Botón siguiente */}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute right-0 top-1/2 -translate-y-1/2 z-20"
                      onClick={() => {
                        setIsImgLoading(true);
                        setCarouselIndex((prev) =>
                          prev === selectedProject.imgProjects.length - 1
                            ? 0
                            : prev + 1
                        );
                      }}
                      disabled={selectedProject.imgProjects.length < 2}
                    >
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </Button>
                  </div>
                  <div className="text-center text-xs text-gray-500 mt-1">
                    {carouselIndex + 1} / {selectedProject.imgProjects.length}
                  </div>
                </div>
              )}
              <div className="mb-4">
                <strong>Tecnologías:</strong>
                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedProject.tecnologias.map((tec, i) => (
                    <Badge key={i} variant="secondary">
                      {tec}
                    </Badge>
                  ))}
                </div>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button size="sm" variant="outline">Cerrar</Button>
                </DialogClose>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};
