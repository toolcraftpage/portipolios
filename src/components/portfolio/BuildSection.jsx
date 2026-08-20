import { buildPrinciples } from "@/data/portfolio";
import SectionHeading from "@/components/portfolio/SectionHeading";

export default function BuildSection() {
  return <section className="section build-section" id="process"><SectionHeading index="02" eyebrow="The logic engine" title="How I build." body="A product-minded process that keeps technical decisions connected to the problem they are meant to solve." /><div className="principles">{buildPrinciples.map((item, i) => <div className="principle reveal" key={item}><span>{String(i + 1).padStart(2, "0")}</span><h3>{item}</h3></div>)}</div></section>;
}