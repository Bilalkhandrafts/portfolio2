import { Cat, NavigationCat, Star } from "./HeroDecorations";
import FlippingRole from "./FlippingRole";
import AnimatedLandscape from "./AnimatedLandscape";

/** Assembles the portfolio hero; presentation and animation live in hero-section.css. */
export default function HeroSection() {
  return (
    <main id="home" className="hero">
      {/* Navigation anchors stay within the hero until more sections are added. */}
      <nav aria-label="Main navigation" className="nav">
        <NavigationCat className="nav-cat" />
        <a href="#home" className="home-link">
          Home
        </a>
        <a href="#intro">About</a>
        <a href="#contact" className="contact-button">
          Contact me
        </a>
      </nav>
      <Star className="star-one" />
      <Star className="star-two lime" />
      <Star className="star-three lime" />
      <Star className="star-five" />
      {/* Main introduction and the rotating list of creative specialties. */}
      <section id="intro" className="intro">
        <div className="name-wrap">
          <Cat className="name-cat" />
          {/* Anchor the rotating star to the name so it stays above the final n. */}
          <Star className="star-four" />
          <h1>Bilal Khan</h1>
        </div>
        <p>
          <span className="intro-prefix">My name is Bilal and I am a</span>
          <FlippingRole />
        </p>
      </section>
      <AnimatedLandscape />
      {/* Temporary contact anchor: move this ID to the future contact section. */}
      <footer id="contact" className="hero-footer">
        <span>DESIGNING IDEAS. ENJOYING THE RIDE.</span>
        <span>
          AVAILABLE FOR CREATIVE ADVENTURES <i />
        </span>
      </footer>
    </main>
  );
}
