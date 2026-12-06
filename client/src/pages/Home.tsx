import { useState } from "react";
import { ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";

const styles = [
  "Hip-Hop",
  "Amapiano",
  "Afro & Gwara",
  "Traditional",
  "Contemporary",
  "Freestyle",
  "Dancehall",
  "Choreography",
];

const galleryFrames = ["On stage", "In rehearsal", "Behind the moves"];

function PhotoSlot({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={`photo-slot ${className}`}>
      <span className="slot-index">PHOTO SLOT</span>
      <span className="slot-copy">{label}</span>
      <span className="slot-note">Reserved for your photo</span>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="site-header" id="top">
        <a className="brand" href="#top" aria-label="Squad Material home" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">SM</span>
          <span className="brand-name">SQUAD <b>MATERIAL</b></span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav id="main-navigation" className={`main-navigation${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          <a href="#styles" onClick={closeMenu}>Styles</a>
          <a href="#duo" onClick={closeMenu}>The duo</a>
          <a href="#gallery" onClick={closeMenu}>Gallery</a>
          <a className="nav-cta" href="#book" onClick={closeMenu}>Book us <ArrowUpRight size={15} aria-hidden="true" /></a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> Bulawayo, Zimbabwe <span className="eyebrow-slash">/</span> Dance duo</p>
            <h1 id="hero-title">Two boys.<br /><span>Every</span> style.</h1>
            <p className="hero-intro">Energy, precision and pure rhythm. From street to traditional, we bring every dance style to your stage, your event, your crowd.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#book">Book a performance <ArrowUpRight size={17} aria-hidden="true" /></a>
              <a className="text-link" href="#gallery">Explore the gallery <ArrowDown size={16} aria-hidden="true" /></a>
            </div>
            <p className="hero-footnote">Weddings <span>·</span> Shows <span>·</span> Events <span>·</span> Private bookings</p>
          </div>

          <div className="hero-visual" aria-label="Space reserved for the hero performance photo">
            <div className="hero-frame-top"><span>SM / 001</span><span>IN MOTION</span></div>
            <PhotoSlot label="Hero performance photo" className="hero-photo" />
            <div className="hero-frame-bottom"><span>Squad Material</span><span>Bulawayo · ZW</span></div>
            <span className="hero-side-note" aria-hidden="true">RHYTHM / ENERGY / MOVEMENT</span>
          </div>
          <a className="scroll-cue" href="#styles" aria-label="Scroll to dance styles"><span /> Scroll to explore</a>
        </section>

        <div className="style-ribbon" aria-label="Dance styles">
          <div className="ribbon-track">
            {styles.map((style) => <span key={style}>{style}<b aria-hidden="true"> / </b></span>)}
          </div>
        </div>

        <section className="styles-section section-wrap" id="styles" aria-labelledby="styles-title">
          <div className="section-kicker"><span>01</span> The movement</div>
          <div className="styles-layout">
            <div className="section-heading">
              <p className="eyebrow">One duo. Many languages.</p>
              <h2 id="styles-title">All the<br /><span>rhythms.</span></h2>
              <p>Different sounds. Different footwork. The same full-force energy.</p>
            </div>
            <div className="styles-list">
              {styles.map((style, index) => (
                <div className="style-row" key={style}>
                  <span className="style-number">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{style}</h3>
                  <span className="style-arrow" aria-hidden="true">↗</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="duo-section" id="duo" aria-labelledby="duo-title">
          <div className="section-wrap duo-wrap">
            <div className="section-kicker"><span>02</span> The people behind the moves</div>
            <div className="duo-intro">
              <div>
                <p className="eyebrow">Meet the duo</p>
                <h2 id="duo-title">Two dancers.<br /><span>One heartbeat.</span></h2>
              </div>
              <p className="duo-description">Rooted in Bulawayo, Squad Material brings movement and energy to weddings, school events, music shows, brand activations and private parties.</p>
            </div>
            <div className="duo-profiles">
              <article className="profile">
                <PhotoSlot label="Dancer portrait" className="profile-photo" />
                <div className="profile-details"><span className="profile-tag">DANCER NAME / TO BE CONFIRMED</span><h3>Dancer One</h3><p>Lead · Hip-Hop &amp; Afro <span className="placeholder-tag">Placeholder bio</span></p></div>
              </article>
              <article className="profile">
                <PhotoSlot label="Dancer portrait" className="profile-photo profile-photo-alt" />
                <div className="profile-details"><span className="profile-tag">DANCER NAME / TO BE CONFIRMED</span><h3>Dancer Two</h3><p>Lead · Amapiano &amp; Contemporary <span className="placeholder-tag">Placeholder bio</span></p></div>
              </article>
            </div>
          </div>
        </section>

        <section className="gallery-section section-wrap" id="gallery" aria-labelledby="gallery-title">
          <div className="section-kicker"><span>03</span> The gallery</div>
          <div className="gallery-heading">
            <div><p className="eyebrow">A little more than a still frame</p><h2 id="gallery-title">Made to be<br /><span>seen.</span></h2></div>
            <p>Performance photos will bring this section to life. The frames are ready for the images you’ll share.</p>
          </div>
          <div className="gallery-frames">
            {galleryFrames.map((label, index) => <PhotoSlot key={label} label={label} className={`gallery-photo gallery-photo-${index + 1}`} />)}
          </div>
        </section>

        <section className="booking-section" id="book" aria-labelledby="book-title">
          <div className="booking-inner">
            <div className="section-kicker"><span>04</span> Bring the energy</div>
            <p className="eyebrow">Weddings · Corporate · Shows · Parties · Videos</p>
            <h2 id="book-title">Let’s make<br />your event <span>move.</span></h2>
            <p className="booking-copy">Tell us about your event and the kind of performance you have in mind.</p>
            <a className="button button-light" href="#booking-details">Find our booking contacts <ArrowUpRight size={17} aria-hidden="true" /></a>
            <div className="booking-details" id="booking-details">
              <div><span>WHATSAPP</span><p>+263 000 000 000 <em>Placeholder</em></p></div>
              <div><span>EMAIL</span><p>hello@example.com <em>Placeholder</em></p></div>
            </div>
            <p className="booking-note">Contact details are placeholders and will be updated when confirmed.</p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#top" aria-label="Squad Material — back to top">
          <span className="brand-mark" aria-hidden="true">SM</span>
          <span className="brand-name">SQUAD <b>MATERIAL</b></span>
        </a>
        <p>© {new Date().getFullYear()} Squad Material · Bulawayo, Zimbabwe</p>
        <p className="social-note">Social links to be added</p>
      </footer>
    </div>
  );
}
