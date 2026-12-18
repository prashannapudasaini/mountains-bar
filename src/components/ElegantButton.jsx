import { Link } from 'react-router-dom';

export default function ElegantButton({
  children,
  to,
  href,
  onClick,
  type = 'button',
  variant = 'gold',
  className = '',
  disabled = false,
}) {
  const baseClass = variant === 'outline' ? 'btn-elegant-outline' : 'btn-elegant';
  const combined = `${baseClass} ${disabled ? 'opacity-60 pointer-events-none' : ''} ${className}`;

  const inner = (
    <span className="btn-wrap">
      <span className="text-one">{children}</span>
      <span className="text-two" aria-hidden="true">
        {children}
      </span>
    </span>
  );

  if (to) {
    return (
      <Link to={to} className={combined} onClick={onClick}>
        {inner}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={combined} onClick={onClick}>
        {inner}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={combined}>
      {inner}
    </button>
  );
}
