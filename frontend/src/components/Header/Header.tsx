
import './Header.css';

function Header() {
  return (
    <header className="app-header">
      <div className="header-brand">
        <div className="brand-icon">
          <span>R</span>
        </div>

        <span className="brand-name">RAG Assistant</span>

        <span className="header-divider" />

        <span className="header-subtitle">
          Single Document RAG Assistant
        </span>
      </div>

      <span className="header-badge">Single Document Mode</span>
    </header>
  );
}

export default Header;
