import './Card.css';

export function Card({
  title,
  description,
  image,
  badge,
  footer,
  variant = 'default',
  hover = true,
  onClick,
  ...props
}) {
  const cardClass = `card card--${variant} ${hover ? 'card--hover' : ''} ${onClick ? 'card--clickable' : ''}`;

  return (
    <div
      className={cardClass}
      onClick={onClick}
      {...props}
    >
      {image && (
        <div className="card__image">
          <img src={image} alt={title || 'Card image'} />
          {badge && (
            <div className="card__badge">{badge}</div>
          )}
        </div>
      )}
      
      <div className="card__content">
        {title && <h3 className="card__title">{title}</h3>}
        {description && <p className="card__description">{description}</p>}
      </div>

      {footer && (
        <div className="card__footer">
          {footer}
        </div>
      )}
    </div>
  );
}
