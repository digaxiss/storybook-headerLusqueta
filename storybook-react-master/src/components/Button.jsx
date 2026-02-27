import './Button.css';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  onClick,
  ...props
}) {
  const buttonClass = `button button--${variant} button--${size} ${fullWidth ? 'button--full' : ''} ${disabled ? 'button--disabled' : ''}`;

  return (
    <button
      className={buttonClass}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}
