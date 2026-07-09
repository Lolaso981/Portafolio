import Image from "next/image";
import ScrollReveal from "../components/scroll-reveal";
import ThemeToggle from "../components/theme-toggle";

export default function Home() {
  const projects = [
    {
      label: "Proyecto principal",
      title: "Learning Swap",
      description:
        "Aplicacion web para intercambio de aprendizaje. Es mi proyecto principal activo y el que mejor representa mi perfil como Full Stack Developer.",
      outcome: "Repositorio activo en GitHub",
      tags: ["Full Stack", "Web App", "Product Thinking"],
      liveUrl: "https://learning-swap-front-end-seven.vercel.app/#home",
      repoUrl: "https://github.com/MigueRestreG/Learning_Swap_FrontEnd.git",
    },
  ];

  const services = [
    "Mantengo aplicaciones web con foco en estabilidad y orden.",
    "Mejoro productos existentes para que se sientan mas claros y modernos.",
    "Construyo interfaces y flujos end-to-end con mentalidad de producto.",
  ];

  const processSteps = [
    "Entiendo el problema y priorizo lo que realmente aporta valor.",
    "Ordeno la experiencia para que sea clara, usable y escalable.",
    "Itero con precision hasta que el producto se sienta solido.",
  ];

  return (
    <main className="portfolio-grid flex-1 overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <header className="glass-panel sticky top-4 z-20 flex items-center justify-between gap-4 rounded-full px-4 py-3 sm:px-5">
          <a href="#top" className="flex items-center gap-3">
            <span className="relative h-10 w-10 overflow-hidden rounded-full border border-border bg-surface-strong">
              <Image
                src="/miguelito.jpeg"
                alt="Foto de Miguelangel Restrepo Grisales"
                fill
                sizes="40px"
                className="object-cover object-center"
                priority
              />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-sm font-semibold tracking-[0.18em] uppercase">
                Miguelangel Restrepo Grisales
              </span>
              <span className="text-xs text-muted">Full Stack Developer</span>
            </span>
          </a>

          <nav className="hidden items-center gap-6 text-sm text-muted md:flex">
            <a href="#work" className="transition-colors hover:text-foreground">
              Trabajo
            </a>
            <a href="#services" className="transition-colors hover:text-foreground">
              Servicios
            </a>
            <a href="#process" className="transition-colors hover:text-foreground">
              Proceso
            </a>
            <a href="#contact" className="transition-colors hover:text-foreground">
              Contacto
            </a>
          </nav>

          <ThemeToggle />

          <a
            href="mailto:migue200707@gmail.com"
            className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
          >
            Hablemos de tu proyecto
          </a>
        </header>

        <section id="top" className="relative px-1 pb-10 pt-10 sm:pb-16 sm:pt-16 lg:pb-20 lg:pt-24">
          <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 mx-auto h-[18rem] max-w-3xl rounded-full bg-accent-soft/20" />
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
            <ScrollReveal distance={34} scale={0.965}>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-muted">
                Full Stack Developer
              </p>
              <h1 className="display-font reveal-child max-w-4xl text-5xl leading-[0.92] tracking-[-0.05em] text-foreground sm:text-6xl lg:text-[5.5rem]">
                Miguelangel Restrepo Grisales.
              </h1>
              <p className="reveal-child mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg" style={{ transitionDelay: "120ms" }}>
                Soy Product Builder y Frontend Lead. Me enfoco en crear experiencias digitales claras,
                modernas y escalables. Combino arquitectura frontend, UX contemporanea y pensamiento
                de producto para construir soluciones completas end-to-end.
              </p>

              <div className="reveal-child mt-8 flex flex-col gap-3 sm:flex-row" style={{ transitionDelay: "220ms" }}>
                <a
                  href="#work"
                  className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
                >
                  Ver proyectos
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-border bg-surface px-6 py-3 text-sm font-medium text-foreground transition-transform hover:-translate-y-0.5"
                >
                  Contacto directo
                </a>
              </div>

              <div className="reveal-child mt-10 flex flex-wrap gap-3 text-sm text-muted" style={{ transitionDelay: "300ms" }}>
                {[
                  "Frontend Lead",
                  "Product Builder",
                  "UX + arquitectura web",
                ].map((item) => (
                  <span key={item} className="rounded-full border border-border bg-surface-strong px-4 py-2">
                    {item}
                  </span>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={140} distance={40} scale={0.95} className="lg:ml-auto lg:max-w-lg">
              <div className="glass-panel portfolio-card relative overflow-hidden rounded-[2rem] p-5 sm:p-6">
              <div className="relative mb-5 overflow-hidden rounded-[1.5rem] border border-border bg-surface-strong">
                <Image
                  src="/miguelito.jpeg"
                  alt="Foto de Miguelangel Restrepo Grisales"
                  width={900}
                  height={1200}
                  className="h-64 w-full object-cover object-center"
                  priority
                />
              </div>
              <div className="relative flex items-start justify-between gap-6 border-b border-border pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
                    Resumen
                  </p>
                  <h2 className="mt-3 display-font text-3xl leading-none tracking-[-0.04em] text-foreground">
                    Asi trabajo
                  </h2>
                </div>
                <span className="rounded-full border border-border bg-surface-strong px-3 py-1 text-xs font-medium text-foreground">
                  Open for work
                </span>
              </div>

              <p className="relative mt-5 text-sm leading-7 text-muted">
                Me enfoco en la precision, el liderazgo tecnico y la comunicacion clara.
                Cree este portfolio para mostrar mi perfil sin ruido visual.
              </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section id="work" className="pb-10 sm:pb-16 lg:pb-20">
          <ScrollReveal className="mb-6 flex items-end justify-between gap-4" distance={24} scale={0.985}>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-muted">Trabajo</p>
              <h2 className="mt-2 display-font text-3xl tracking-[-0.04em] text-foreground sm:text-4xl">
                Proyecto actual
              </h2>
            </div>
            <p className="hidden max-w-md text-sm leading-6 text-muted md:block">
              Hoy muestro un proyecto principal, con espacio para sumar mas casos a medida que avance.
            </p>
          </ScrollReveal>

          <div className="grid gap-5 lg:grid-cols-3">
            {projects.map((project) => (
              <ScrollReveal key={project.title} className="lg:col-span-2" distance={36} scale={0.96}>
                <div className="glass-panel portfolio-card rounded-[2rem] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted">
                  {project.label}
                </p>
                <h3 className="mt-4 display-font text-3xl leading-tight tracking-[-0.04em] text-foreground">
                  {project.title}
                </h3>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border bg-surface-strong px-3 py-1 text-xs font-medium text-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex items-center justify-between gap-4 border-t border-border pt-5">
                  <span className="text-sm text-muted">Impacto</span>
                  <span className="text-sm font-semibold text-foreground">{project.outcome}</span>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
                  >
                    Ver proyecto
                  </a>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-border bg-surface-strong px-4 py-2 text-sm font-medium text-foreground transition-transform hover:-translate-y-0.5"
                  >
                    Repositorio
                  </a>
                </div>
                </div>
              </ScrollReveal>
            ))}

            <ScrollReveal delay={100} className="lg:col-span-1" distance={28} scale={0.97}>
              <div className="glass-panel portfolio-card rounded-[2rem] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-muted">Estado</p>
              <h3 className="mt-4 display-font text-2xl tracking-[-0.04em] text-foreground">Aplicaciones web y mejora continua</h3>
              <p className="mt-4 text-sm leading-7 text-muted">
                Me enfoco en mantener, mejorar y ordenar productos web para que se sientan mas solidos,
                mas claros y mas faciles de escalar.
              </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section id="services" className="grid gap-5 pb-10 sm:pb-16 lg:grid-cols-[0.8fr_1.2fr] lg:pb-20">
          <ScrollReveal distance={28} scale={0.975}>
            <div className="glass-panel portfolio-card rounded-[2rem] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-muted">Servicios</p>
            <h2 className="mt-3 display-font text-3xl tracking-[-0.04em] text-foreground">
              Como puedo ayudarte
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted">
              Aqui te muestro como puedo colaborar contigo en proyectos reales.
            </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={110} distance={28} scale={0.975}>
            <div className="glass-panel portfolio-card rounded-[2rem] p-6">
            <div className="grid gap-4">
              {services.map((service, index) => (
                <div key={service} className="portfolio-card reveal-child flex gap-4 rounded-[1.25rem] border border-border bg-surface-strong px-4 py-4" style={{ transitionDelay: `${index * 90}ms` }}>
                  <span className="text-xs font-semibold uppercase tracking-[0.24em] text-muted">0{index + 1}</span>
                  <p className="text-sm leading-7 text-foreground">{service}</p>
                </div>
              ))}
            </div>
            </div>
          </ScrollReveal>
        </section>

        <section id="process" className="pb-10 sm:pb-16 lg:pb-20">
          <ScrollReveal distance={28} scale={0.975}>
            <div className="glass-panel portfolio-card rounded-[2rem] p-6 sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-muted">Proceso</p>
                <h2 className="mt-3 display-font text-3xl tracking-[-0.04em] text-foreground sm:text-4xl">
                  Mi forma de trabajar
                </h2>
                <p className="mt-4 max-w-md text-sm leading-7 text-muted">
                  Comparto mi proceso para que sepas como llevo una idea hasta un producto solido.
                </p>
              </div>

              <div className="grid gap-4">
                {processSteps.map((step, index) => (
                  <div key={step} className="portfolio-card reveal-child rounded-[1.5rem] border border-border bg-surface-strong p-5" style={{ transitionDelay: `${index * 100 + 100}ms` }}>
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted">
                      0{index + 1}
                    </p>
                    <p className="mt-3 text-sm leading-7 text-foreground sm:text-base">{step}</p>
                  </div>
                ))}
              </div>
            </div>
            </div>
          </ScrollReveal>
        </section>

        <section id="contact" className="pb-8 sm:pb-14">
          <ScrollReveal distance={28} scale={0.975}>
            <div className="glass-panel portfolio-card rounded-[2rem] p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-muted">Contacto</p>
                <h2 className="mt-3 display-font text-3xl tracking-[-0.04em] text-foreground sm:text-4xl">
                  Contacto directo
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
                  Si quieres mejorar una aplicacion existente o construir una nueva desde cero,
                  estos son mis canales principales.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="mailto:migue200707@gmail.com"
                  className="contact-email rounded-full px-6 py-3 text-sm font-medium hover:-translate-y-0.5"
                >
                  migue200707@gmail.com
                </a>
                <a
                  href="https://www.linkedin.com/in/miguelangel-restrepo-grisales-2a814228b/"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-border bg-surface-strong px-6 py-3 text-sm font-medium text-foreground transition-transform hover:-translate-y-0.5"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/MigueRestreG"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-border bg-surface-strong px-6 py-3 text-sm font-medium text-foreground transition-transform hover:-translate-y-0.5"
                >
                  GitHub
                </a>
              </div>
            </div>
            </div>
          </ScrollReveal>
        </section>

        <footer className="flex flex-col gap-3 border-t border-border py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>Miguelangel Restrepo Grisales.</p>
          <p>Trabajo con claridad, estabilidad y escalabilidad.</p>
        </footer>
      </div>
    </main>
  );
}
