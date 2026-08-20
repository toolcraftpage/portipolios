import { portfolio } from "@/data/portfolio";
import SectionHeading from "@/components/portfolio/SectionHeading";

export default function SkillsSection() {
  return <section className="section" id="skills"><SectionHeading index="03" eyebrow="Capabilities" title="A practical stack for complete products." body="Tools matter most when they support sound decisions, maintainable systems, and a better experience." /><div className="skill-grid">{portfolio.skillGroups.map((group) => <article key={group.title} className="skill-group reveal"><h3>{group.title}</h3><div>{group.items.map((item) => <span key={item}>{item}</span>)}</div></article>)}</div></section>;
}