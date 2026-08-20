import { ArrowUpRight, Github } from "lucide-react";
import { Link } from "react-router-dom";
import { Image } from "@/components/ui/image";

export default function ProjectCard({ project, index }) {
  return <article className="project-card reveal"><Link to={`/projects/${project.slug}`} className="project-visual" aria-label={`Read ${project.title} case study`}><Image src={project.image} alt={`Abstract preview for ${project.title}`} className="project-image" /><span className="project-index">0{index + 1}</span><div className="project-overlay"><span>Explore case study</span><ArrowUpRight /></div></Link><div className="project-content">
    <div className="project-meta"><span>{project.category}</span><span>{project.status}</span></div><h3><Link to={`/projects/${project.slug}`}>{project.title}</Link></h3><p>{project.description}</p><div className="tech-row">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div><div className="project-links"><Link to={`/projects/${project.slug}`}>Case Study <ArrowUpRight size={15} /></Link>{project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">Live Demo</a>}{project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer"><Github size={15} /> Source</a>}</div>
  </div></article>;
}