import { useState } from 'react';
import { scenarios } from '../data/content.js';
import Icon from './Icon.jsx';

export default function RoadSafetyShowcase({ activeScenario, onSelectScenario }) {
  const [paused, setPaused] = useState(false);
  const [replayCount, setReplayCount] = useState(0);
  const isCrash = activeScenario.id === 'crash';

  return (
    <section className="road-showcase section-pad" id="safety-preview">
      <div className="page-wrap">
        <div className="showcase-heading">
          <div>
            <div className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> ROAD SAFETY, IN MOTION</div>
            <h2>Protecting the people<br /><span>most at risk.</span></h2>
          </div>
          <p>Two-wheeler riders and pedestrians are among the most exposed people on the road. TRIKALA brings protective gear, rider-aware technology, visibility, safer crossings, and behaviour change into focus.</p>
        </div>

        <div className="road-death-stats" aria-label="Road death statistics from the project brief">
          <article><strong>46.2<span>%</span></strong><p>Two-wheeler occupants</p></article>
          <article><strong>20.6<span>%</span></strong><p>Pedestrians</p></article>
          <article><strong>66.1<span>%</span></strong><p>People aged 18–45</p></article>
          <p className="road-stats-note">In 2024, riders and pedestrians together accounted for 66.8% of road deaths.<br /><span>Figures supplied in the project brief.</span></p>
        </div>

        <div className="road-console">
          <div className="road-console-toolbar">
            <div className="scene-tabs" aria-label="Choose a road-safety scenario">
              {scenarios.map((scenario) => (
                <button
                  className={`scene-tab${activeScenario.id === scenario.id ? ' scene-tab-active' : ''}`}
                  type="button"
                  key={scenario.id}
                  aria-pressed={activeScenario.id === scenario.id}
                  onClick={() => { onSelectScenario(scenario); setPaused(false); }}
                >
                  <span>{scenario.number}</span>{scenario.title}
                </button>
              ))}
            </div>
            <div className="scene-toolbar-right"><span className="scene-sim-badge"><i /> SIMULATION</span><button className="scene-control" type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Resume animation' : 'Pause animation'}><span>{paused ? '▶' : 'Ⅱ'}</span>{paused ? 'Resume' : 'Pause'}</button></div>
          </div>

          <div className="scene-titlebar">
            <div><span className="scene-overline">CONNECTED ROAD / SCENARIO {activeScenario.number}</span><h3>{activeScenario.title}, seen differently.</h3><p>{activeScenario.description}</p></div>
            <span className="scene-network"><Icon name="wifi" size={15} /> ROAD NETWORK PREVIEW</span>
          </div>

          <div className={`road-scene-window${paused ? ' scene-is-paused' : ''}`} key={replayCount}>
            <img className="road-scene-photo" src="https://images.unsplash.com/photo-1757771491489-990afd989dfc?auto=format&fit=crop&w=1800&q=85" alt="Motorcyclist riding at night with approaching headlights illuminating the road" loading="lazy" />
            <div className="scene-photo-vignette" />
            <div className="photo-topline"><span><i /> NIGHT VISIBILITY / TWO-WHEELER SCENE</span><span>ILLUSTRATIVE DEMO</span></div>
            <div className={`photo-risk-ring photo-risk-${activeScenario.id}`} aria-hidden="true"><i /><i /><span>{activeScenario.event}</span></div>
            <div className="photo-alert-card"><span className="photo-alert-icon"><Icon name={isCrash ? 'crash' : 'eye'} size={17} /></span><div><small>{activeScenario.severity.toUpperCase()} / SIMULATED</small><b>{activeScenario.alert}</b><p>{activeScenario.detail}</p></div></div>
          </div>

          <div className="road-console-footer">
            <div className="scene-metrics"><span><small>RISK SIGNAL</small><b>{activeScenario.severity.toUpperCase()}</b></span><span><small>ALERT PATH</small><b>CONNECTED / PREVIEW</b></span><span><small>RESPONSE FLOW</small><b>{isCrash ? 'INCIDENT' : 'STANDBY'}</b></span></div>
            <div className="scene-footer-actions"><span className="scene-disclaimer">Illustrative simulation · No live data</span><button className="scene-replay" type="button" onClick={() => { setReplayCount(replayCount + 1); setPaused(false); }}><Icon name="radar" size={15} /> Replay scene</button></div>
          </div>
        </div>
        <p className="showcase-footnote"><Icon name="sparkle" size={14} /> The road photo is illustrative. Scenario alerts are simulated and do not use live vehicle sensors or send real alerts. <a href="https://unsplash.com/es/fotos/motociclista-en-una-calle-oscura-de-la-ciudad-por-la-noche-E2OEJ-HNRVc" target="_blank" rel="noreferrer">Photo: Felix Yu / Unsplash</a></p>
      </div>
    </section>
  );
}
