import { NavLink } from 'react-router-dom';

const items = [
  { to: '/', label: 'Главная', end: true },
  { to: '/drift', label: 'Дрифт-такси', end: false },
  { to: '/timeattack', label: 'Time Attack', end: false },
  { to: '/forza', label: 'Forza Karting', end: false },
];

export default function Menu() {
  return (
    <nav className="menu">
      {items.map(({ to, label, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `menu__item${isActive ? ' menu__item-active' : ''}`
          }
        >
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
