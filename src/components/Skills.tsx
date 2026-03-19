const skillCategories = [
  {
    title: "Frontend",
    skills: ["React", "JavaScript", "TypeScript", "Tailwind CSS", "HTML/CSS", "Responsive Design"],
  },
  {
    title: "Backend / APIs",
    skills: ["Node.js", "REST APIs", "Database Design", "Authentication"],
  },
  {
    title: "Tools & Platforms",
    skills: ["Git", "GitHub", "Netlify", "VS Code", "Figma"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="section-padding section-container">
      <div className="mb-12">
        <p className="text-muted-foreground font-mono text-sm tracking-wide mb-4">
          // skills
        </p>
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
          Tech Stack
        </h2>
        <p className="text-muted-foreground mt-4 max-w-xl">
          Technologies I use to build and ship projects.
        </p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {skillCategories.map((category) => (
          <div key={category.title}>
            <h3 className="text-lg font-semibold mb-4 pb-2 border-b border-border">
              {category.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span key={skill} className="tech-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
