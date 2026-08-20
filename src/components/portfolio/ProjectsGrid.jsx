import { useState } from "react";
import { projects } from "@/data/portfolio";
import ProjectCard from "@/components/portfolio/ProjectCard";

const filters = ["All", "Web Apps", "Tools", "UI/UX", "Experiments", "AI", "Open Source"];
export default function ProjectsGrid({ compact = false }) {
  const [active, setActive] = useState("All");
  const visible = projects.filter((p) => active === "All" || p.category === active).slice(0, compact ? 6 : projects.length);
  return <><div className="filters" aria-label="Project filters">{filters.map((filter) => <button key={filter} onClick={() => setActive(filter)} className={active === filter ? "active" : ""} aria-pressed={active === filter}>{filter}</button>)}</div>{visible.length ? <div className="projects-grid">{visible.map((project, i) => <ProjectCard key={project.id} project={project} index={i} />)}</div> : <div className="empty-state bordered">No projects in this category yet. The architecture is ready for future work.</div>}</>;
}