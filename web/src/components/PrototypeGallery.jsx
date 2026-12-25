import { useState } from 'react';
import { prototypes } from '../data/content.js';
import Icon from './Icon.jsx';

export default function PrototypeGallery() {
  const [activeId, setActiveId] = useState(prototypes[0].id);
  const activePrototype = prototypes.find((prototype) => prototype.id === activeId) ?? prototypes[0];

  return (
    <section className="prototype-section section-pad" id="simulator">
      <div className="page-wrap">
        <div className="prototype-heading">
          <div>
            <div className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> TRIKALA APP / ORIGINAL SCREEN GALLERY</div>
            <h2>Explore the app.<br /><span>Screen by screen.</span></h2>
          </div>
          <p>Browse the original TRIKALA mobile screens—from the safety-network introduction to live traffic and crossing alerts.</p>
        </div>
        <div className="prototype-layout">
          <div className="prototype-list">
            <div className="prototype-list-intro"><span>{String(prototypes.length).padStart(2, '0')} ORIGINAL SCREENS</span><p>Select a screen to view it at full size.</p></div>
            <div className="prototype-options">
              {prototypes.map((prototype) => (
                <button
                  className={`prototype-link${activeId === prototype.id ? ' prototype-link-active' : ''}`}
                  type="button"
                  key={prototype.id}
                  aria-pressed={activeId === prototype.id}
                  onClick={() => setActiveId(prototype.id)}
                >
                  <span className="prototype-link-number">{prototype.number}</span>
                  <span className="prototype-link-icon"><Icon name={prototype.icon} size={17} /></span>
                  <span className="prototype-link-copy"><b>{prototype.title}</b><small>{prototype.detail}</small></span>
                  <Icon className="prototype-link-arrow" name="arrowUp" size={15} />
                </button>
              ))}
            </div>
            <div className="prototype-demo-note"><Icon name="check" size={16} /><p>These previews use the original screenshots supplied with the project.</p></div>
          </div>
          <div className="prototype-preview-wrap" id="prototype-preview">
            <div className="prototype-preview-topline"><span>ORIGINAL APP SCREEN</span><span>{activePrototype.number} / {String(prototypes.length).padStart(2, '0')}</span></div>
            <div className="prototype-device-shell">
              <img
                className="prototype-screen-image"
                key={activePrototype.id}
                src={activePrototype.image}
                alt={activePrototype.alt}
              />
            </div>
            <div className="prototype-caption">
              <span><b>{activePrototype.title}</b><small>{activePrototype.detail}</small></span>
              <span className="prototype-caption-state"><i /> ORIGINAL SCREEN</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
