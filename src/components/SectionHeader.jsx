export default function SectionHeader({ eyebrow, title, copy, align = 'center' }) {
  return (
    <div className={`section-header ${align}`} data-reveal>
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}
