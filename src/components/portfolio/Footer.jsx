import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, MapPin, Github, Linkedin, Send } from "lucide-react";
import { portfolio } from "@/data/portfolio";
const links = [["Work", "/projects"], ["About", "/about"], ["Services", "/services"], ["Resume", "/resume"], ["Contact", "/contact"]];

export default function Footer() {
	return <footer className="footer">
		<div className="footer-top">
			<div className="footer-intro">
				<Link className="brand" to="/"><span>{portfolio.profile.initials}</span>{portfolio.profile.name}</Link>
				<p>Building complete digital products with curiosity, code & AI.</p>
				<a className="availability footer-status" href={`mailto:${portfolio.profile.email}`}><i /> Available for opportunities <ArrowUpRight size={14} /></a>
			</div>
			<div className="footer-column">
				<span className="footer-label">Explore</span>
				<nav aria-label="Footer navigation">{links.map(([label, to]) => <Link key={label} to={to}>{label}<ArrowUpRight size={14} /></Link>)}</nav>
			</div>
			<div className="footer-column">
				<span className="footer-label">Connect</span>
				<div className="footer-social">
					<a href={portfolio.social.github} target="_blank" rel="noreferrer"><Github size={15} /> GitHub <ArrowUpRight size={14} /></a>
					<a href={portfolio.social.linkedin} target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn <ArrowUpRight size={14} /></a>
					<a href={`mailto:${portfolio.profile.email}`}><Mail size={15} /> Email <ArrowUpRight size={14} /></a>
				</div>
			</div>
		</div>
		<div className="footer-contact-row">
			<a href={`mailto:${portfolio.profile.email}`}><Mail size={15} /> {portfolio.profile.email}</a>
			<a href="https://www.google.com/maps/search/?api=1&query=Remote%20Global" target="_blank" rel="noreferrer"><MapPin size={15} /> {portfolio.profile.location}</a>
			<Link to="/contact"><Send size={15} /> Start a conversation <ArrowUpRight size={14} /></Link>
		</div>
		<div className="footer-bottom"><span>© {new Date().getFullYear()} {portfolio.profile.name}</span><span>Designed & built with intent.</span></div>
	</footer>;
}