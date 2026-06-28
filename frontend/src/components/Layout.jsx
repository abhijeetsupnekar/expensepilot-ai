import { NavLink } from "react-router-dom";
import CurrencySelector from "./CurrencySelector.jsx";

export default function Layout({ children }) {
  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div>
            <h1 className="logo">ExpensePilot AI</h1>
            <p className="tagline">Track Smart. Spend Smarter.</p>
          </div>
          <div className="header-actions">
            <CurrencySelector />
            <nav className="nav">
            <NavLink to="/" end>
              Dashboard
            </NavLink>
            <NavLink to="/categories">Categories</NavLink>
            <NavLink to="/expenses">Expenses</NavLink>
            <NavLink to="/budgets">Budgets</NavLink>
            </nav>
          </div>
        </div>
      </header>
      <main className="main">{children}</main>
    </div>
  );
}
