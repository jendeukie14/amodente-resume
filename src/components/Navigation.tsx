import { NAV_LINKS } from "../constants";

export function Navigation() {
  return (
    <nav>
      <div className="nav-inner">
        <div className="nav-logo">greiniel.dev</div>
        <ul className="nav-links">
          {NAV_LINKS.map((l) => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`}>{l}</a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
