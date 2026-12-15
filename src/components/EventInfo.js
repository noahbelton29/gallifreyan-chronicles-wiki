import React from 'react';

const ROWS = [
  ['fires', 'Fires when'],
  ['you', '"You" is'],
  ['numbers', 'Extra numbers'],
  ['cooldown', 'Cooldown'],
  ['refuse', 'Can refuse?'],
  ['builtin', 'Used by'],
];

export default function EventInfo({name, ...props}) {
  return (
    <aside className="infobox infobox--event">
      <div className="infobox-title">
        <code>{name}</code>
      </div>
      <table>
        <tbody>
          {ROWS.filter(([key]) => props[key] !== undefined).map(([key, label]) => (
            <tr key={key}>
              <th>{label}</th>
              <td>{props[key]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </aside>
  );
}
