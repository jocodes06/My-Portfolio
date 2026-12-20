import p1 from "./assets/p1.png";
import p2 from "./assets/p2.png";
import p3 from "./assets/p3.png";

const COLORS = {
  React: "#61A5A0",
  "Next.js": "#344E41",
  TypeScript: "#547C91",
  Tailwind: "#6B9B91",
  "Tailwind CSS": "#6B9B91",
  "HTML & CSS": "#C77D63",
  "Node.js": "#718B62",
  PostgreSQL: "#547C91",
  Supabase: "#719B78",
  PHP: "#8585A6",
  "ASP.NET": "#82769A",
  Java: "#C77D63",
  "PL/SQL": "#B56B65",
  MongoDB: "#719B78",
  Stripe: "#82769A",
  Vercel: "#344E41",
};

const PROJECTS = [
  {
    title: "Where We Park",
    img: p1,
    description:
      "A parking rental platform that connects parking spot owners with drivers looking for convenient parking.",
    tags: [
      "React",
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "Supabase",
      "Vercel",
      "TypeScript",
    ],
    live: "https://where-we-park.vercel.app/",
    repo: "https://github.com/jocodes06/Where-We-Park",
    colors: ["#344E41", "#A3B18A"],
  },
  {
    title: "Women Tech Power",
    img: p3,
    description:
      "A web platform dedicated to supporting and empowering women in technology through educational resources, networking, mentorship, and professional development.",
    tags: ["PHP"],
    live: "https://johannacodes06.freepage.cc/?i=1",
    repo: "https://github.com/jocodes06/Women-Tech-power",
    colors: ["#C77D63", "#E0B9A5"],
  },
  {
    title: "E-Commerce Shoe Shop",
    img: p2,
    description:
      "A modern and responsive fashion e-commerce website built with React, featuring Home, About, Men, and Women sections. Users can browse products, filter items, and view individual product pages.",
    tags: ["React", "Node.js", "PostgreSQL", "Supabase", "Vercel"],
    live: "https://e-commerce-product-page-eight-red.vercel.app/",
    repo: "https://github.com/jocodes06/E-Commerce-Product-Page",
    colors: ["#547C91", "#A3B18A"],
  },
];

const STACK = [
  {
    group: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "HTML & CSS",
    ],
  },
  {
    group: "Backend & Data",
    items: [
      "Node.js",
      "PostgreSQL",
      "PHP",
      "ASP.NET",
      "Java",
      "PL/SQL",
      "MongoDB",
    ],
  },
];

const LINKS = {
  github: "https://github.com/jocodes06",
  linkedin: "https://www.linkedin.com/in/johanna-lang-81aa0a30b/",
  email: "johannalang.14j@gmail.com",
};

function Chip({ name, size = "md" }) {
  const color = COLORS[name] || "#718B62";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full font-medium ${
        size === "sm" ? "px-2.5 py-1 text-xs" : "px-3.5 py-1.5 text-sm"
      }`}
      style={{
        backgroundColor: `${color}18`,
        border: `1px solid ${color}55`,
        color: "#344E41",
      }}
    >
      <span
        className="h-2 w-2 shrink-0 rounded-full"
        style={{ backgroundColor: color }}
      />
      {name}
    </span>
  );
}

function SocialLink({ href, label, icon }) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-full border border-[#344E41]/20 bg-white px-4 py-2 text-sm font-medium text-[#344E41] transition hover:-translate-y-0.5 hover:bg-[#344E41] hover:text-white"
    >
      {icon}
      {label}
    </a>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#344E41]/10 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div
        className="flex h-44 items-center justify-center overflow-hidden sm:h-48"
        style={{
          background: `linear-gradient(135deg, ${project.colors[0]}, ${project.colors[1]})`,
        }}
      >
        <img
          src={project.img}
          alt={project.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <h3 className="text-xl font-bold text-[#292D29]">
          {project.title}
        </h3>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#66736A]">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Chip key={tag} name={tag} size="sm" />
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold text-[#547C63]">
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-[#C77D63]"
          >
            Live Demo ↗
          </a>
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-[#C77D63]"
          >
            Source Code ↗
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Portfolio() {
  const iconClass = "h-5 w-5 shrink-0";

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F7F5F0] font-sans text-[#292D29] antialiased">
  
      <header className="sticky top-0 z-50 border-b border-[#344E41]/10 bg-[#F7F5F0]/95 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl flex-col gap-3 px-3 py-3 min-[380px]:flex-row min-[380px]:items-center min-[380px]:justify-between sm:px-6 sm:py-4">
          <a
            href="#top"
            className="shrink-0 text-lg font-extrabold tracking-tight text-[#344E41] sm:text-xl"
          >
            Johanna<span className="text-[#C77D63]">.</span>
          </a>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-[#66736A] min-[380px]:gap-x-3 sm:gap-8 sm:text-sm">
            <a href="#projects" className="transition hover:text-[#C77D63]">
              Projects
            </a>
            <a href="#stack" className="transition hover:text-[#C77D63]">
              Stack
            </a>
            <a href="#ai-tools" className="transition hover:text-[#C77D63]">
              AI Tools
            </a>
            <a href="#contact" className="transition hover:text-[#C77D63]">
              Contact
            </a>
          </div>
        </nav>
      </header>

      <main
        id="top"
        className="mx-auto w-full max-w-6xl px-3 min-[380px]:px-4 sm:px-6 lg:px-8"
      >
      
        <section className="relative py-16 sm:py-24">
          <div className="pointer-events-none absolute -right-10 -top-10 -z-10 h-72 w-72 rounded-full bg-[#A3B18A]/30 blur-3xl" />
          <div className="pointer-events-none absolute right-40 top-40 -z-10 h-64 w-64 rounded-full bg-[#C77D63]/20 blur-3xl" />

          <p className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-medium text-[#344E41] shadow-sm min-[380px]:px-4 min-[380px]:text-sm">
            <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-[#718B62]" />
            Cluj-Napoca, Romania
          </p>

          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-tight min-[380px]:text-5xl sm:text-7xl">
            Hi, I'm Johanna.
            <br />
            I build{" "}
            <span className="text-[#718B62]">
              thoughtful
            </span>{" "}
            web apps.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#66736A] sm:mt-7 sm:text-lg">
            Final year Business Informatics student, into web development. I'm
            growing from front-end into full-stack with React, Next.js,
            TypeScript, Node.js and PostgreSQL.
          </p>

          <div className="mt-7 flex max-w-xl flex-wrap gap-2">
            {[
              "React",
              "Next.js",
              "TypeScript",
              "Tailwind CSS",
              "Node.js",
              "PostgreSQL",
            ].map((tag) => (
              <Chip key={tag} name={tag} size="sm" />
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3 sm:mt-9">
            <SocialLink
              href={LINKS.github}
              label="GitHub"
              icon={
                <svg
                  className={iconClass}
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.76 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81.18 1.83.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
                </svg>
              }
            />

            <SocialLink
              href={LINKS.linkedin}
              label="LinkedIn"
              icon={
                <svg
                  className={iconClass}
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.84v1.54h.05c.54-1.01 1.84-2.08 3.79-2.08 4.05 0 4.8 2.67 4.8 6.13V21h-4v-4.94c0-1.18-.02-2.7-1.65-2.7-1.65 0-1.9 1.29-1.9 2.62V21h-4V9.75Z" />
                </svg>
              }
            />

            <SocialLink
              href={`mailto:${LINKS.email}`}
              label="Email me"
              icon={
                <svg
                  className={iconClass}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3.5 7 8.5 6 8.5-6" />
                </svg>
              }
            />
          </div>
        </section>


        <section id="projects" className="scroll-mt-24 py-12 sm:py-16">
          <h2 className="text-3xl font-bold underline decoration-[#C77D63] decoration-4 underline-offset-8">
            Projects
          </h2>

          <p className="mt-4 text-sm text-[#66736A] sm:text-base">
            A few things I've built.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 min-[600px]:grid-cols-2 lg:grid-cols-3 sm:mt-9 sm:gap-6">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}

            <a
              href={LINKS.github}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-[180px] items-center justify-center rounded-2xl border-2 border-dashed border-[#344E41]/30 p-5 text-center font-medium text-[#66736A] transition hover:border-[#718B62] hover:text-[#344E41] sm:min-h-[200px] sm:p-6"
            >
              <span>
                <span className="mb-2 block text-3xl">↗</span>
                More projects on GitHub
              </span>
            </a>
          </div>
        </section>

 
        <section id="stack" className="scroll-mt-24 py-12 sm:py-16">
          <h2 className="text-3xl font-bold underline decoration-[#C77D63] decoration-4 underline-offset-8">
            Tech Stack
          </h2>

          <p className="mt-4 max-w-lg text-sm text-[#66736A] sm:text-base">
            Tools I use most, plus what university taught me along the way.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 min-[600px]:grid-cols-2 sm:mt-9 sm:gap-6">
            {STACK.map((stack) => (
              <div
                key={stack.group}
                className="min-w-0 rounded-2xl border border-[#344E41]/10 bg-white p-4 shadow-sm sm:p-7"
              >
                <h3 className="text-xl font-bold text-[#344E41]">
                  {stack.group}
                </h3>

                <div className="mt-5 flex flex-wrap gap-2 sm:gap-3">
                  {stack.items.map((item) => (
                    <Chip key={item} name={item} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>


        <section id="ai-tools" className="scroll-mt-24 py-12 sm:py-16">
          <h2 className="text-3xl font-bold underline decoration-[#C77D63] decoration-4 underline-offset-8">
            AI Tools
          </h2>
          <p className="mt-4 max-w-lg text-sm text-[#66736A] sm:text-base">
            AI-powered tools I use to improve my workflow, explore ideas, and
            build better applications.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-4 min-[600px]:grid-cols-2 sm:mt-9 sm:gap-6">

            <div className="group min-w-0 rounded-2xl border border-[#344E41]/10 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-7">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#C77D63]/15 text-3xl sm:h-14 sm:w-14">
                  ✳
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#344E41]">
                    Claude
                  </h3>
                  <p className="text-sm text-[#C77D63]">AI Assistant</p>
                </div>
              </div>
              <p className="mt-5 leading-relaxed text-[#66736A]">
                I use Claude for brainstorming, understanding complex concepts,
                problem-solving, and exploring different approaches to
                development.
              </p>
              <a
                href="https://claude.ai/"
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex font-semibold text-[#547C63] transition hover:text-[#C77D63]"
              >
                Explore Claude ↗
              </a>
            </div>
          </div>
        </section>


        <section id="contact" className="scroll-mt-24 py-12 sm:py-20">
          <div className="rounded-3xl bg-gradient-to-br from-[#344E41] via-[#718B62] to-[#C77D63] p-5 text-white sm:p-14">
            <h2 className="text-3xl font-bold sm:text-5xl">
              Let's work together.
            </h2>

            <p className="mt-5 max-w-md text-base leading-relaxed text-white/90 sm:text-lg">
              Open to internships and junior roles. The fastest way to reach me
              is email.
            </p>

            <a
              href={`mailto:${LINKS.email}`}
              className="mt-8 inline-flex max-w-full break-all rounded-full bg-[#F7F5F0] px-5 py-3 text-sm font-semibold text-[#344E41] transition hover:bg-[#DCE5D8] sm:px-6 sm:text-base"
            >
              {LINKS.email} ↗
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#344E41]/10 px-3 py-7 text-center text-xs text-[#66736A] sm:text-sm">
        © {new Date().getFullYear()} Johanna. All rights reserved.
      </footer>
    </div>
  );
}