import logoVizinhoVirtual from '../assets/logo_vizinhovirtual.svg';
import './Header.css';

export function Header({
  title = 'VizinhoVirtual',
  color = 'olive',
  sticky = false,
  hasMenu = true,
  hasIcons = true,
  hasButton = true,
  buttonText = 'Entrar'
}) {
  const headerClass = `header header--${color} ${sticky ? 'header--sticky' : ''}`;

  return (
    <header className={headerClass}>
      <div className="header__container">
        {/* Logo */}
        <div className="header__logo">
          <img
            className="header__logo-img"
            src={logoVizinhoVirtual}
            alt=""
            aria-hidden="true"
          />
          <span className="header__logo-text">{title}</span>
        </div>

        {/* Menu */}
        {hasMenu && (
          <nav className="header__nav">
            <a href="#" className="header__nav-link">Navegar</a>
            <a href="#" className="header__nav-link">Anunciar Item</a>
            <a href="#" className="header__nav-link">Como Funciona</a>
          </nav>
        )}

        {/* Ícones e Botão */}
        <div className="header__actions">
          {hasIcons && (
            <div className="header__icons">
              <button className="header__icon-btn" aria-label="Buscar">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M15.5 14h-.79l-.28-.27A6 6 0 1 0 14 15.5l.27.28v.79l5 5L20.5 19zM10 15a5 5 0 1 1 0-10 5 5 0 0 1 0 10z" />
                </svg>
              </button>
              <button className="header__icon-btn" aria-label="Favoritos">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 21s-6.7-4.35-9.2-8.1C1.1 9.7 2 6.5 5.3 5.7A5 5 0 0 1 12 8a5 5 0 0 1 6.7-2.3c3.3.8 4.2 4 2.5 7.2C18.7 16.65 12 21 12 21z" />
                </svg>
              </button>
            </div>
          )}

          {hasButton && (
            <button className="header__button">{buttonText}</button>
          )}
        </div>
      </div>
    </header>
  );
}
