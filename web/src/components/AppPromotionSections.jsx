import appApk from '../../apk/Trikala.apk?url';
import Brand, { BrandLogo } from './Brand.jsx';
import FooterRoadArtwork from './FooterRoadArtwork.jsx';
import Icon from './Icon.jsx';


export function FinalCtaSection() {
  return (
    <section className="final-cta section-pad">
      <div className="page-wrap final-cta-inner">
        <div>
          <div className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> JOIN THE ROAD SAFETY REVOLUTION</div>
          <h2>The future of safer roads<br />starts <span>here.</span></h2>
          <p>Explore the project. Try a simulated road event. See how TRIKALA imagines a safer journey for everyone.</p>
          <div className="final-actions"><a className="button button-dark" href="#simulator">Try the interactive demo <Icon name="arrow" size={17} /></a><a className="text-link text-link-dark" href="#technology">Explore the project <Icon name="arrowUp" size={15} /></a></div>
        </div>
        <div className="final-emblem"><div className="emblem-orbit emblem-orbit-one" /><div className="emblem-orbit emblem-orbit-two" /><BrandLogo /><i className="emblem-dot" /></div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-wrap">
        <div className="footer-top-grid">
          <div className="footer-lead">
            <div className="footer-lead-title"><Brand footer /><span>Every journey, safer.</span></div>
            <p>An intelligent road-safety project focused on protecting two-wheeler riders and pedestrians through better awareness, safer crossings, and faster response.</p>
          </div>
          <div className="footer-column"><h2>EXPLORE TRIKALA</h2><a href="#about">About the project</a><a href="#safety-preview">Road-safety showcase</a><a href="#live-traffic">Live traffic preview</a><a href="#technology">Technology</a></div>
          <div className="footer-column"><h2>EXPERIENCE</h2><a href="#approach">Accident prevention</a><a href="#how-it-works">Emergency response</a><a href="#simulator">Interactive simulator</a><a href={appApk} download="Trikala.apk">Download Android APK</a></div>
          <div className="footer-column"><h2>THE PROJECT</h2><a href="#how-it-works">How it works</a><a href="#team">Our team</a><a href="#approach">Our vision</a><a href="https://github.com/laxmangaidhankar/trikala" target="_blank" rel="noreferrer">GitHub repository <Icon name="arrowUp" size={13} /></a></div>
        </div>
        <div className="footer-wordmark" aria-label="TRIKALA">TRIKALA<span>.</span></div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} TRIKALA · INTELLIGENT ROAD SAFETY.</span>
          <div className="footer-bottom-links"><a href="#technology">PROJECT DETAILS</a><a href="https://github.com/laxmangaidhankar/trikala" target="_blank" rel="noreferrer">GITHUB REPOSITORY <Icon name="arrowUp" size={12} /></a><a href="#home">BACK TO TOP ↑</a></div>
        </div>
      </div>
      <FooterRoadArtwork />
    </footer>
  );
}
