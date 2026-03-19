import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "Amayra Dental Clinic",
    problem: "Clinic needed a trustworthy online presence",
    description:
      "Professional dentist clinic website with a clean UI focused on trust and clarity. Fully responsive design optimized for patient conversions.",
    techStack: ["React", "Tailwind CSS", "Vite", "Responsive Design"],
    liveLink: "https://695f65214baaf47edf118ed4--delicate-taiyaki-c7d333.netlify.app/",
    status: "live" as const,
  },
  {
    title: "BEL POSTO – The Cafe",
    problem: "Cafe needed a digital presence matching their aesthetic",
    description:
      "A cafe website showcasing menu, ambience, and brand identity with a clean, aesthetic, and responsive design.",
    techStack: ["React", "Tailwind CSS", "Vite", "CSS Animations"],
    liveLink: "https://69661301f534fd799dad171c--keen-hummingbird-f269c8.netlify.app/",
    status: "live" as const,
  },
  {
    title: "CinemaKosh",
    problem: "Users needed easy access to movie information",
    description:
      "Movie information website similar to IMDb. Shows detailed movie-related information with a clean, intuitive browsing experience.",
    techStack: ["React", "TMDB API", "CSS", "REST API"],
    liveLink: "https://695fa52cf76af14522be7b3f--deft-halva-d31f70.netlify.app/",
    status: "live" as const,
  },
  {
    title: "NoteHive",
    problem: "Students struggle to find quality study notes",
    description:
      "Community-driven notes sharing platform where users can upload and download study notes. Open-source project built for students, by students.",
    techStack: ["React", "Node.js", "Express", "MongoDB", "REST API"],
    liveLink: "https://notehive-nine.vercel.app",
    status: "live" as const,
    isOpenSource: true,
  },
];

const Projects = () => {
  return (
    <section id="projects" className="section-padding section-container">
      <div className="mb-12">
        <p className="text-muted-foreground font-mono text-sm tracking-wide mb-4">
          // projects
        </p>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
          Shipped & Building
        </h2>
        <p className="text-muted-foreground mt-4 max-w-xl">
          Real projects, real users. Every project here is either deployed or in active development.
        </p>
      </div>
      
      <div className="grid gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
