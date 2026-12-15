import React from 'react';

export function Steps({children}) {
  return <ol className="steps">{children}</ol>;
}

export function Step({title, children, yours}) {
  return (
    <li className={yours ? 'steps__item steps__item--yours' : 'steps__item'}>
      <div className="steps__title">
        {title}
        {yours && <span className="steps__badge">your actions run here</span>}
      </div>
      <div className="steps__body">{children}</div>
    </li>
  );
}
