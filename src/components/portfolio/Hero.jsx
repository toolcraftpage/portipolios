import { ArrowDownRight, ArrowUpRight, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import { Image } from "@/components/ui/image";
import { portfolio } from "@/data/portfolio";

export default function Hero() {
  return <section className="hero blueprint" id="home"><div className="hero-copy reveal">
    <div className="status-badge"><i />{portfolio.profile.status}</div>
    <p className="eyebrow">Product engineer · Independent builder</p>
    <h1>Building digital products that turn <em>ideas into reality.</em></h1>
    <p className="hero-lede">{portfolio.profile.bio}</p>
    <div className="hero-actions"><a className="button" href="#work">View My Work <ArrowDownRight size={17} /></a><Link className="button button-ghost" to="/contact">Let’s Work Together <ArrowUpRight size={17} /></Link><Link className="text-link" to="/resume"><FileText size={16} /> View Resume</Link></div>
  </div><div className="hero-visual reveal"><div className="system-card"><Image src="https://media.base44.com/images/public/6a7bbb49b6d5f2e0d8a815a7/36a2f0b29_generated_1754d524.png" alt="Abstract microchip architecture with amber data pathways" className="system-image" /><div className="system-top"><span>PRODUCT.SYSTEM</span><b>● ONLINE</b></div><div className="code-float"><span>01</span><code>idea → architecture</code><span>02</span><code>design → build</code><span>03</span><code>test → ship</code></div></div></div>
  </section>;
}