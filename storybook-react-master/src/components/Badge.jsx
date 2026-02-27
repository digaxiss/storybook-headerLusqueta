import './Badge.css';

export function Badge({
  children,
  variant = 'primary',
  size = 'md',
  ...props
}) {
  const badgeClass = `badge badge--${variant} badge--${size}`;

  return (
    <span className={badgeClass} {...props}>
      {children}
    </span>
  );
}
