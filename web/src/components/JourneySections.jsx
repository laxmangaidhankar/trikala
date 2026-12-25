import { steps } from '../data/content.js';
import Icon from './Icon.jsx';


export function HowItWorksSection() {
  return (
    <section className="steps-section section-light section-pad" id="how-it-works">
      <div className="page-wrap">
        <div className="center-heading">
          <div className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> FROM SIGNAL TO SUPPORT</div>
          <h2>From detection<br />to protection in seconds.</h2>
          <p>A simple view of how a connected road-safety journey could work.</p>
        </div>
        <div className="steps-track">
          {steps.map(([number, title, description]) => (
            <article className="step-card" key={number}>
              <div className="step-number">{number}<span><Icon name="arrowUp" size={13} /></span></div>
              <h3>{title}</h3><p>{description}</p>
            </article>
          ))}
        </div>
        <div className="steps-caption"><span><i /> A CONCEPTUAL RESPONSE FLOW</span><span>Detection and notifications depend on available signals and integrations.</span></div>
      </div>
    </section>
  );
}
