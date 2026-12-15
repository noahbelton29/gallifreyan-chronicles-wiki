import React from 'react';
import Link from '@docusaurus/Link';

export function Cards({children}) {
  return <div className="cards">{children}</div>;
}

export function Card({to, title, icon, children}) {
  return (
    <Link className="card-link" to={to}>
      {icon && <span className="card-link__icon">{icon}</span>}
      <span className="card-link__title">{title}</span>
      <span className="card-link__body">{children}</span>
    </Link>
  );
}
