export default function SectionHeading({ index, eyebrow, title, body }) {
  return <header className="section-heading reveal"><div><span>{index}</span><p>{eyebrow}</p></div><h2>{title}</h2>{body && <p className="section-intro">{body}</p>}</header>;
}