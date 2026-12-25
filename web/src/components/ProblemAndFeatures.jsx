import { problems } from '../data/content.js';
import Icon from './Icon.jsx';

export function ProblemSection() {
  return (
    <section className="problem-section section-pad" id="about">
      <div className="page-wrap">
        <div className="section-heading problem-heading">
          <div>
            <div className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> THE REALITY ON OUR ROADS</div>
            <h2>One accident changes everything.<br /><span>Prevention can change the outcome.</span></h2>
          </div>
          <p>Sudden braking, hidden hazards, blind spots, and delayed help all make an ordinary journey more dangerous. TRIKALA brings these moments into focus—and imagines a better way to respond.</p>
        </div>
        <div className="problem-grid">
          {problems.map((problem) => (
            <article className="problem-card" key={problem.label}>
              <div className="card-icon"><Icon name={problem.icon} size={20} /></div>
              <span className="card-kicker">{problem.label}</span>
              <h3>{problem.title}</h3>
              <p>{problem.text}</p>
              <span className="card-arrow"><Icon name="arrowUp" size={17} /></span>
            </article>
          ))}
        </div>
        <div className="section-note"><span className="note-mark">!</span><p>Road safety should not depend on one person noticing danger at exactly the right moment.</p></div>
      </div>
    </section>
  );
}

export function PillarsSection() {
  return (
    <section className="pillars-section section-pad" id="approach">
      <div className="page-wrap">
        <div className="center-heading">
          <div className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> ONE PLATFORM. THREE LAYERS.</div>
          <h2>From awareness<br />to action.</h2>
          <p>One connected idea for what happens before, around, and after a road incident.</p>
        </div>
        <div className="pillar-grid">
          <article className="pillar-card pillar-prevent"><span className="pillar-index">01 / PREVENT</span><div className="pillar-symbol"><Icon name="radar" size={28} /></div><h3>See risk<br />before impact.</h3><p>Recognise a changing road situation early enough for awareness to make a difference.</p><a href="#simulator">Explore risk scenarios <Icon name="arrow" size={16} /></a></article>
          <article className="pillar-card pillar-protect"><span className="pillar-index">02 / PROTECT</span><div className="pillar-symbol"><Icon name="wifi" size={28} /></div><h3>Keep road users<br />in the loop.</h3><p>Imagine timely safety alerts that reach beyond what a driver can see in the moment.</p><a href="#live-traffic">View road activity <Icon name="arrow" size={16} /></a></article>
          <article className="pillar-card pillar-respond"><span className="pillar-index">03 / RESPOND</span><div className="pillar-symbol"><Icon name="heart" size={28} /></div><h3>Make the next<br />step count.</h3><p>Bring incident context and emergency coordination into one clear response journey.</p><a href="#how-it-works">See the response flow <Icon name="arrow" size={16} /></a></article>
        </div>
      </div>
    </section>
  );
}


export function TeamSection() {
  return (
    <section className="team-section section-pad" id="team">
      <div className="page-wrap team-layout">
        <div className="team-heading"><div className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> PEOPLE FIRST. ALWAYS.</div><h2>Built by innovators.<br /><span>Driven by safety.</span></h2></div>
        <div className="team-message"><span className="quote-mark">“</span><blockquote>We believe road safety should not depend only on a driver's reaction. By combining intelligent technology, connected vehicles and faster emergency coordination, we aim to make every journey safer.</blockquote><span className="team-attribution">THE TRIKALA TEAM <i /> A SHARED MISSION</span></div>
      </div>
    </section>
  );
}
