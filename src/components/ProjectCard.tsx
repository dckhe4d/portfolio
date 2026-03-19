import { ExternalLink, Github, Code2 } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  problem: string;
  techStack: string[];
  liveLink?: string;
  githubLink?: string;
  status?: "live" | "in-progress";
  isOpenSource?: boolean;
}

const ProjectCard = ({
  title,
  description,
  problem,
  techStack,
  liveLink,
  githubLink,
  status = "live",
  isOpenSource = false,
}: ProjectCardProps) => {
  return (
    <article className="card-base p-6 md:p-8 group hover:border-muted-foreground/30 hover:bg-card-hover transition-all duration-300">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex flex-wrap items-center gap-2 md:gap-3">
          <h3 className="text-xl md:text-2xl font-semibold tracking-tight">
            {title}
          </h3>
          {status === "in-progress" && (
            <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-accent/20 text-accent border border-accent/30">
              In Progress
            </span>
          )}
          {isOpenSource && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium rounded-full bg-green-500/10 text-green-500 border border-green-500/30">
              <Code2 className="w-3 h-3" />
              Open Source
            </span>
          )}
        </div>
        
        <div className="flex items-center gap-2">
          {githubLink && (
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="View on GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
          )}
          {liveLink && (
            <a
              href={liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="View live site"
            >
              <ExternalLink className="w-5 h-5" />
            </a>
          )}
        </div>
      </div>
      
      <p className="text-muted-foreground text-sm mb-3 font-mono">
        Problem → {problem}
      </p>
      
      <p className="text-foreground/90 leading-relaxed mb-4">
        {description}
      </p>
      
      {/* Tech Stack Section */}
      <div className="mb-4">
        <p className="text-xs text-muted-foreground mb-2 font-medium uppercase tracking-wider">
          Tech Stack
        </p>
        <div className="flex flex-wrap gap-2">
          {techStack.map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>
      </div>
      
      {liveLink && (
        <a
          href={liveLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-2 text-sm text-accent hover:text-accent/80 transition-colors link-underline"
        >
          View Live Site
          <ExternalLink className="w-4 h-4" />
        </a>
      )}
    </article>
  );
};

export default ProjectCard;
