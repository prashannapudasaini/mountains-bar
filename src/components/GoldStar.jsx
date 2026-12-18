export function GoldStar({ className = 'w-3 h-3', color = '#DBA543' }) {
  return (
    <svg
      viewBox="0 0 134.6 134.6"
      className={className}
      aria-hidden="true"
    >
      <path
        fill={color}
        d="M67.3,134.6C60.2,96.8,38.1,74.5,0,67.4C37.9,60.4,60.3,38,67.3,0c7,38.1,29.4,60.3,67.3,67.3C96.6,74.3,74.3,96.6,67.3,134.6z"
      />
    </svg>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  align = 'center',
  className = '',
  titleClassName = '',
}) {
  const alignClasses =
    align === 'center'
      ? 'text-center items-center'
      : align === 'right'
        ? 'text-right items-end'
        : 'text-left items-start';

  return (
    <div className={`flex flex-col ${alignClasses} ${className}`}>
      {eyebrow && (
        <div className="inline-flex items-center gap-2.5 text-[#DBA543] text-[13px] md:text-[14px] font-bold uppercase tracking-[0.2em] leading-[1.2] mb-3">
          <GoldStar className="w-3 h-3 shrink-0" />
          <span>{eyebrow}</span>
          <GoldStar className="w-3 h-3 shrink-0" />
        </div>
      )}
      {title && (
        <h2 className={`font-serif font-light text-white ${titleClassName}`}>
          {title}
        </h2>
      )}
    </div>
  );
}
