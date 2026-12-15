import React from 'react';

export default function Meter({max = 100, zones = [], markers = [], caption}) {
  const pct = (value) => `${(Math.min(Math.max(value, 0), max) / max) * 100}%`;

  return (
    <figure className="meter">
      <div className="meter__track">
        {zones.map((zone) => (
          <div
            key={zone.label}
            className={`meter__zone meter__zone--${zone.tone || 'calm'}`}
            style={{left: pct(zone.from), width: `calc(${pct(zone.to)} - ${pct(zone.from)})`}}
            title={`${zone.label}: ${zone.from} to ${zone.to}`}>
            <span>{zone.label}</span>
          </div>
        ))}
        {markers.map((marker) => (
          <div key={marker.label} className="meter__marker" style={{left: pct(marker.at)}}>
            <span className="meter__marker-label">
              {marker.label} <b>{marker.at}</b>
            </span>
          </div>
        ))}
      </div>
      <div className="meter__scale">
        <span>0</span>
        <span>{max}</span>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
