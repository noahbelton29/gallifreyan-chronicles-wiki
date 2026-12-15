import React, {useEffect, useState} from 'react';
import '@fontsource/opendyslexic/400.css';
import '@fontsource/opendyslexic/700.css';

const KEY = 'gc-dyslexic';

export default function DyslexicToggle({mobile}) {
  const [on, setOn] = useState(false);

  useEffect(() => {
    setOn(document.documentElement.getAttribute('data-dyslexic') === '1');
  }, []);

  const toggle = () => {
    const next = !on;
    setOn(next);
    if (next) {
      document.documentElement.setAttribute('data-dyslexic', '1');
    } else {
      document.documentElement.removeAttribute('data-dyslexic');
    }

    try {
      localStorage.setItem(KEY, next ? '1' : '0');
    } catch (e) {}
  };

  return (
    <button
      type="button"
      className={mobile ? 'menu__link dyslexic-toggle' : 'navbar__item navbar__link dyslexic-toggle'}
      onClick={toggle}
      aria-pressed={on}
      title="Easier to read font and spacing">
      Dyslexic mode: <span className="dyslexic-on">on</span><span className="dyslexic-off">off</span>
    </button>
  );
}
