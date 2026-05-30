import './SectionHeader.css';

export default function SectionHeader({ label, title, subtitle, labelColor, className = '' }) {
  return (
    <div className={`section-header ${className}`.trim()}>
      {label && (
        <p className="section-label" style={labelColor ? { color: labelColor } : {}}>
          {label}
        </p>
      )}
      <div className="divider-gold" />
      {title && <h2 className="section-title">{title}</h2>}
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}
