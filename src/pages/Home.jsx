import { Link } from "react-router-dom";
import { ArrowUpRight, Copy, Github } from "lucide-react";
import Hero from "@/components/portfolio/Hero";
import ProjectsGrid from "@/components/portfolio/ProjectsGrid";
import SectionHeading from "@/components/portfolio/SectionHeading";
import BuildSection from "@/components/portfolio/BuildSection";
import SkillsSection from "@/components/portfolio/SkillsSection";
import AISection from "@/components/portfolio/AISection";
import ServicesSection from "@/components/portfolio/ServicesSection";
import GithubActivity from "@/components/portfolio/GithubActivity";
import Footer from "@/components/portfolio/Footer";
import Marquee from "@/components/portfolio/Marquee";
import { portfolio } from "@/data/portfolio";

if (typeof document !== "undefined") {
	document.addEventListener("click", (event) => {
		const button = event.target instanceof Element ? event.target.closest(".big-cta button.text-link") : null;
		if (!button) return;
		const label = button.lastChild;
		if (label?.nodeType === Node.TEXT_NODE) label.textContent = " Email copied";
		window.setTimeout(() => {
			if (label?.nodeType === Node.TEXT_NODE) label.textContent = " Copy email";
		}, 2000);
	});
}

export default function Home() { const copyEmail = () => navigator.clipboard.writeText(portfolio.profile.email); return <><Hero /><Marquee words={["Build", "Design", "Ship", "Iterate", "Performance", "AI-Assisted", "Accessibility", "TypeScript", "React", "Node.js", "Product Engineering"]} /><section className="trust-strip"><p>Developer <i /> Product Builder <i /> Problem Solver</p><div>{portfolio.trustSkills.map((skill) => <span key={skill}>{skill}</span>)}</div></section><section className="section" id="work"><SectionHeading index="01" eyebrow="Selected work" title="Things I’ve built, designed, and shipped." body="Product concepts and in-progress tools presented honestly—focused on the problem, decisions, and systems behind each build." /><ProjectsGrid compact /><div className="section-action"><Link className="text-link" to="/projects">View all projects <ArrowUpRight size={16} /></Link></div></section><BuildSection /><SkillsSection /><AISection /><ServicesSection /><section className="section code-section"><div><span className="eyebrow">Code & open source</span><h2>Work in public.<br />Learn in public.</h2><p>A live feed of repositories and recent commits, pulled directly from the connected GitHub account—no invented stars or metrics.</p><a className="button button-ghost" href={portfolio.social.github} target="_blank" rel="noreferrer"><Github size={17} /> View GitHub</a></div><GithubActivity /></section><section className="big-cta"><p className="eyebrow">Have an idea worth building?</p><h2>Let’s build something useful.</h2><p>Have a product idea, website, tool, or technical challenge? I’m always interested in interesting problems.</p><Marquee words={["Let's build something useful", "Ship fast", "Accessible by default", "Designed with intent", "AI-assisted", "Real products", "From idea to launch"]} speed={38} /><div><Link className="button" to="/contact">Start a Project <ArrowUpRight size={17} /></Link><a className="button button-ghost" href="#work">View My Work</a><button onClick={copyEmail} className="text-link"><Copy size={16} /> Copy email</button></div></section><Footer /></>; }